# Changed — Bundle Modifications Report (Part 020 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `20 / 123` (**349** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (2882 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1927. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20691-L20694` → after: `L20649-L20652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20649-L20652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20649-L20652) · [Before (L20691-L20694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20691-L20694)

```diff
-                     function hp(tt, rt, Bt) {
-                       return Bt.every((Bt => {
-                         let [kt, St] = Bt;
-                         return St <= tt || kt >= rt || tt <= kt && St <= rt
+                     function AE(ZZ, fZ, QZ) {
+                       return QZ.every((QZ => {
+                         let [aZ, sZ] = QZ;
+                         return sZ <= ZZ || aZ >= fZ || ZZ <= aZ && sZ <= fZ
```

#### 1928. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20698-L20699` → after: `L20656-L20657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20656-L20657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20656-L20657) · [Before (L20698-L20699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20698-L20699)

```diff
-                     function Op(tt, rt) {
-                       return /^[A-Z]/.test(rt) ? tt.charAt(0).toUpperCase() + tt.slice(1) : tt
+                     function WE(ZZ, fZ) {
+                       return /^[A-Z]/.test(fZ) ? ZZ.charAt(0).toUpperCase() + ZZ.slice(1) : ZZ
```

#### 1929. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20702-L20709` → after: `L20660-L20667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20660-L20667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20660-L20667) · [Before (L20702-L20709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20702-L20709)

```diff
-                     function jp(tt, rt) {
-                       let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-                       const kt = wp(tt);
-                       return (0, zN.d)(tt, Bt ? tp : EF, zN.n).flatMap((St => {
-                         const Nt = St.index + St[0].length;
-                         if (!kt.every((tt => {
-                             let [rt, Bt] = tt;
-                             return Bt <= St.index || rt >= Nt
+                     function SE(ZZ, fZ) {
+                       let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+                       const aZ = bE(ZZ);
+                       return (0, RG.h)(ZZ, QZ ? fE : ZE, RG.p).flatMap((sZ => {
+                         const GZ = sZ.index + sZ[0].length;
+                         if (!aZ.every((ZZ => {
+                             let [fZ, QZ] = ZZ;
+                             return QZ <= sZ.index || fZ >= GZ
```

#### 1930. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20711-L20714` → after: `L20669-L20672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20669-L20672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20669-L20672) · [Before (L20711-L20714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20711-L20714)

```diff
-                         const [gt, Lt] = (0, qN.Q)(tt, St.index), Yt = tt.slice(gt, Lt), Dt = /[,;:](?=\s)|[.!?](?!\d)/.exec(tt.slice(Nt, Lt)), dt = tt.slice(Math.max(gt, St.index - 60), null === Dt ? Lt : Nt + Dt.index), xt = Bt ? function(tt, rt, Bt) {
-                           return "100" === Bt ? fp(tt, rt) : [...tt.shares].flatMap((tt => {
-                             let [Bt, kt] = tt;
-                             return Math.round(Bt / 10) === Number(rt) ? kt : []
+                         const [pZ, yZ] = (0, TG.K)(ZZ, sZ.index), rZ = ZZ.slice(pZ, yZ), NZ = /[,;:](?=\s)|[.!?](?!\d)/.exec(ZZ.slice(GZ, yZ)), gZ = ZZ.slice(Math.max(pZ, sZ.index - 60), null === NZ ? yZ : GZ + NZ.index), IZ = QZ ? function(ZZ, fZ, QZ) {
+                           return "100" === QZ ? hE(ZZ, fZ) : [...ZZ.shares].flatMap((ZZ => {
+                             let [QZ, aZ] = ZZ;
+                             return Math.round(QZ / 10) === Number(fZ) ? aZ : []
```

#### 1931. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20716` → after: `L20674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20674) · [Before (L20716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20716)

```diff
-                         }(rt.facts, St[1], St[2]) : fp(rt.facts, St[1]);
+                         }(fZ.facts, sZ[1], sZ[2]) : hE(fZ.facts, sZ[1]);
```

#### 1932. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20718-L20723` → after: `L20676-L20681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20676-L20681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20676-L20681) · [Before (L20718-L20723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20718-L20723)

```diff
-                           start: St.index,
-                           end: Nt,
-                           facts: Qp(xt, Yt),
-                           sentence: Yt,
-                           before: tt.slice(gt, St.index),
-                           clause: dt
+                           start: sZ.index,
+                           end: GZ,
+                           facts: cE(IZ, rZ),
+                           sentence: rZ,
+                           before: ZZ.slice(pZ, sZ.index),
+                           clause: gZ
```

#### 1933. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20728-L20729` → after: `L20686-L20687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20686-L20687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20686-L20687) · [Before (L20728-L20729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20728-L20729)

```diff
-                     function Pp(tt, rt, Bt, kt) {
-                       var St, Nt, gt;
+                     function LE(ZZ, fZ, QZ, aZ) {
+                       var sZ, GZ, pZ;
```

#### 1934. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20731-L20748` → after: `L20689-L20706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20689-L20706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20689-L20706) · [Before (L20731-L20748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20731-L20748)

```diff
-                         start: Lt,
-                         end: Yt,
-                         facts: Dt,
-                         before: dt,
-                         clause: xt
-                       } = rt;
-                       const nt = Kp(Dt),
-                         Ut = tt.slice(Yt),
-                         Mt = "sessions" === nt ? (kt ? Sp : Bp).exec(Ut) : "players" !== nt || kt ? null : kp.exec(Ut),
-                         it = null === Mt && "sessions" === nt && /^(?:players|people|kids)$/i.test(null !== (St = null === (Nt = Lp.exec(dt)) || void 0 === Nt ? void 0 : Nt[1]) && void 0 !== St ? St : "");
-                       if (null === Mt && !it || null === nt) return [];
-                       const Wt = null !== Mt && void 0 !== Mt ? Mt : ["", kt ? " " : " of ", ""],
-                         ft = /\ball\b/i.test(Wt[2]) ? "all " : "",
-                         Kt = `${Wt[1]}${ft}${"sessions"===nt?Bt.sessionsWord:nt}`;
-                       if ("players" === nt) return [{
-                         start: Yt,
- ... (2 more removed lines; see GitHub link above)
+                         start: yZ,
+                         end: rZ,
+                         facts: NZ,
+                         before: gZ,
+                         clause: IZ
+                       } = fZ;
+                       const CZ = oE(NZ),
+                         KZ = ZZ.slice(rZ),
+                         vZ = "sessions" === CZ ? (aZ ? GE : aE).exec(KZ) : "players" !== CZ || aZ ? null : sE.exec(KZ),
+                         uZ = null === vZ && "sessions" === CZ && /^(?:players|people|kids)$/i.test(null !== (sZ = null === (GZ = rE.exec(gZ)) || void 0 === GZ ? void 0 : GZ[1]) && void 0 !== sZ ? sZ : "");
+                       if (null === vZ && !uZ || null === CZ) return [];
+                       const qZ = null !== vZ && void 0 !== vZ ? vZ : ["", aZ ? " " : " of ", ""],
+                         zZ = /\ball\b/i.test(qZ[2]) ? "all " : "",
+                         hZ = `${qZ[1]}${zZ}${"sessions"===CZ?QZ.sessionsWord:CZ}`;
+                       if ("players" === CZ) return [{
+                         start: rZ,
+ ... (2 more added lines; see GitHub link above)
```

#### 1935. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20751-L20755` → after: `L20709-L20713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20709-L20713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20709-L20713) · [Before (L20751-L20755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20751-L20755)

```diff
-                       const Zt = np.test(xt) || Bt.facts.stepNames.some((tt => ip(xt, tt))) || /^\s*\([^)]*\bplayers\b/i.test(Ut.slice(Wt[0].length)),
-                         Xt = Ut.slice(Wt[0].length),
-                         Qt = gp.find((tt => {
-                           let [rt] = tt;
-                           return rt.test(Xt)
+                       const oZ = KE.test(IZ) || QZ.facts.stepNames.some((ZZ => qE(IZ, ZZ))) || /^\s*\([^)]*\bplayers\b/i.test(KZ.slice(qZ[0].length)),
+                         nZ = KZ.slice(qZ[0].length),
+                         JZ = yE.find((ZZ => {
+                           let [fZ] = ZZ;
+                           return fZ.test(nZ)
```

#### 1936. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20757-L20766` → after: `L20715-L20724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20715-L20724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20715-L20724) · [Before (L20757-L20766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20757-L20766)

```diff
-                       if (Zt || void 0 === Qt && (it || /^\s+who\b/i.test(Xt))) return [];
-                       const wt = tt.slice(0, Lt),
-                         ht = null !== (gt = null === Qt || void 0 === Qt ? void 0 : Qt[2]) && void 0 !== gt ? gt : Yp.test(wt) ? "stayed" : Dp.test(wt) ? "left" : null;
-                       if (kt && null === ht) return [];
-                       const Ot = Dt.map((tt => "sessions" === tt.noun ? tt.side : null));
-                       if (!(null === ht || Ot.includes(ht) && Ot.every((tt => null === tt || tt === ht)))) return [];
-                       if (void 0 === Qt) return [{
-                         start: Yt,
-                         end: Yt + Wt[0].length,
-                         text: Kt,
+                       if (oZ || void 0 === JZ && (uZ || /^\s+who\b/i.test(nZ))) return [];
+                       const cZ = ZZ.slice(0, yZ),
+                         bZ = null !== (pZ = null === JZ || void 0 === JZ ? void 0 : JZ[2]) && void 0 !== pZ ? pZ : NE.test(cZ) ? "stayed" : gE.test(cZ) ? "left" : null;
+                       if (aZ && null === bZ) return [];
+                       const AZ = NZ.map((ZZ => "sessions" === ZZ.noun ? ZZ.side : null));
+                       if (!(null === bZ || AZ.includes(bZ) && AZ.every((ZZ => null === ZZ || ZZ === bZ)))) return [];
+                       if (void 0 === JZ) return [{
+                         start: rZ,
+                         end: rZ + qZ[0].length,
+                         text: hZ,
```

#### 1937. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20769` → after: `L20727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20727) · [Before (L20769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20769)

```diff
-                       const [jt, Pt] = Qt, ct = jt.exec(Xt);
+                       const [WZ, SZ] = JZ, LZ = WZ.exec(nZ);
```

#### 1938. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20771-L20773` → after: `L20729-L20731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20729-L20731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20729-L20731) · [Before (L20771-L20773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20771-L20773)

```diff
-                         start: Yt,
-                         end: Yt + Wt[0].length + ct[0].length,
-                         text: `${Kt}${ct[1]}${/\bwho\b/i.test(ct[0])?"that ":""}${Pt}`,
+                         start: rZ,
+                         end: rZ + qZ[0].length + LZ[0].length,
+                         text: `${hZ}${LZ[1]}${/\bwho\b/i.test(LZ[0])?"that ":""}${SZ}`,
```

#### 1939. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20778-L20781` → after: `L20736-L20739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20736-L20739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20736-L20739) · [Before (L20778-L20781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20778-L20781)

```diff
-                     function cp(tt) {
-                       var rt;
-                       const Bt = /^(\d[\d,]*)(\.\d+)?([kK])?$/.exec(tt);
-                       return null === Bt || void 0 !== Bt[2] && void 0 === Bt[3] ? null : Math.round(Number(`${Bt[1].replace(/,/g,"")}${null!==(rt=Bt[2])&&void 0!==rt?rt:""}`) * (void 0 === Bt[3] ? 1 : 1e3))
+                     function eE(ZZ) {
+                       var fZ;
+                       const QZ = /^(\d[\d,]*)(\.\d+)?([kK])?$/.exec(ZZ);
+                       return null === QZ || void 0 !== QZ[2] && void 0 === QZ[3] ? null : Math.round(Number(`${QZ[1].replace(/,/g,"")}${null!==(fZ=QZ[2])&&void 0!==fZ?fZ:""}`) * (void 0 === QZ[3] ? 1 : 1e3))
```

#### 1940. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20783-L20788` → after: `L20741-L20746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20741-L20746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20741-L20746) · [Before (L20783-L20788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20783-L20788)

```diff
-                     const bp = /\b(?:all[- ]time|ever|total|in total|since logging|altogether|so far)\b/i,
-                       mp = /\b(?:(?:this|a|per|past|last|that|each|every)\s+(?:week|7 days)|weekly)\b/i,
-                       yp = /\b(?:(?:this|per|past|last|each|every)\s+(?:day|month|\d+\s+days?)|today|yesterday|daily|monthly)\b/i,
-                       Fp = /^\s*(?:seconds?|secs?|s\b|minutes?|mins?|hours?|days?|blocks?|coins?|gold|hp|damage|times|x\b|y\b|z\b)/i,
-                       pp = /\b[xyz]\s*[:=]?\s*-?$/i,
-                       ap = /^\s+(?:of\s+(?:your|the|all|these|those|my)\s+)?(?:[A-Za-z_]+\s+)?(?:players?|people|kids|deaths?|kills?)\b/i;
+                     const ME = /\b(?:all[- ]time|ever|total|in total|since logging|altogether|so far)\b/i,
+                       XE = /\b(?:(?:this|a|per|past|last|that|each|every)\s+(?:week|7 days)|weekly)\b/i,
+                       dE = /\b(?:(?:this|per|past|last|each|every)\s+(?:day|month|\d+\s+days?)|today|yesterday|daily|monthly)\b/i,
+                       EE = /^\s*(?:seconds?|secs?|s\b|minutes?|mins?|hours?|days?|blocks?|coins?|gold|hp|damage|times|x\b|y\b|z\b)/i,
+                       tE = /\b[xyz]\s*[:=]?\s*-?$/i,
+                       iE = /^\s+(?:of\s+(?:your|the|all|these|those|my)\s+)?(?:[A-Za-z_]+\s+)?(?:players?|people|kids|deaths?|kills?)\b/i;
```

#### 1941. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20790-L20793` → after: `L20748-L20751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20748-L20751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20748-L20751) · [Before (L20790-L20793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20790-L20793)

```diff
-                     function sp(tt, rt, Bt) {
-                       var kt;
-                       const St = ap.exec(tt.slice(rt)),
-                         Nt = rt + (null !== (kt = null === St || void 0 === St ? void 0 : St[0].length) && void 0 !== kt ? kt : 0);
+                     function HE(ZZ, fZ, QZ) {
+                       var aZ;
+                       const sZ = iE.exec(ZZ.slice(fZ)),
+                         GZ = fZ + (null !== (aZ = null === sZ || void 0 === sZ ? void 0 : sZ[0].length) && void 0 !== aZ ? aZ : 0);
```

#### 1942. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20795-L20797` → after: `L20753-L20755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20753-L20755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20753-L20755) · [Before (L20795-L20797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20795-L20797)

```diff
-                         start: Nt,
-                         end: Nt,
-                         text: ")" === tt[Nt] ? `, ${Bt}` : ` (${Bt})`,
+                         start: GZ,
+                         end: GZ,
+                         text: ")" === ZZ[GZ] ? `, ${QZ}` : ` (${QZ})`,
```

#### 1943. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20801-L20802` → after: `L20759-L20760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20759-L20760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20759-L20760) · [Before (L20801-L20802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20801-L20802)

```diff
-                     const Cp = /(?:->|\u2192|=>|\bto|\bfrom|\bby|\babout|\baround|\broughly|\bnearly|\balmost|\bover|\bunder|~)[\s*_]*$/i,
-                       Vp = /^[\s*_]*(?:->|\u2192|=>|more\b|extra\b|fewer\b|additional\b|less\b)/i;
+                     const PE = /(?:->|\u2192|=>|\bto|\bfrom|\bby|\babout|\baround|\broughly|\bnearly|\balmost|\bover|\bunder|~)[\s*_]*$/i,
+                       UE = /^[\s*_]*(?:->|\u2192|=>|more\b|extra\b|fewer\b|additional\b|less\b)/i;
```

#### 1944. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20804-L20805` → after: `L20762-L20763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20762-L20763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20762-L20763) · [Before (L20804-L20805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20804-L20805)

```diff
-                     function Tp(tt, rt) {
-                       return rt ? String(tt) : tt.toLocaleString("en-US")
+                     function kE(ZZ, fZ) {
+                       return fZ ? String(ZZ) : ZZ.toLocaleString("en-US")
```

#### 1945. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20807` → after: `L20765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20765) · [Before (L20807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20807)

```diff
-                     const Jp = {
+                     const VE = {
```

#### 1946. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20817-L20821` → after: `L20775-L20779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20775-L20779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20775-L20779) · [Before (L20817-L20821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20817-L20821)

```diff
-                       Ap = /\b(return|returns|returned|returning|come back|comes back|came back|coming back)(?:\s+to\s+play)?\s+((?:about|around|nearly)\s+)?$/i,
-                       qp = /^(\s+)(?:returns|return visits|comebacks)(?=\s+(?:per|a|each|for each)\s+(?:player|person)\b)/i,
-                       zp = /^(\s+more\s+)(?:players|people)\s+(?:come back|return)\b/i;
-                     const lp = [function(tt, rt) {
-                       return DQ(tt, rt.goodStages).flatMap((Bt => {
+                       DE = /\b(return|returns|returned|returning|come back|comes back|came back|coming back)(?:\s+to\s+play)?\s+((?:about|around|nearly)\s+)?$/i,
+                       YE = /^(\s+)(?:returns|return visits|comebacks)(?=\s+(?:per|a|each|for each)\s+(?:player|person)\b)/i,
+                       OE = /^(\s+more\s+)(?:players|people)\s+(?:come back|return)\b/i;
+                     const FE = [function(ZZ, fZ) {
+                       return gJ(ZZ, fZ.goodStages).flatMap((QZ => {
```

#### 1947. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20823-L20831` → after: `L20781-L20789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20781-L20789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20781-L20789) · [Before (L20823-L20831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20823-L20831)

```diff
-                           start: kt,
-                           end: St
-                         } = Bt;
-                         const Nt = tt.slice(kt, St),
-                           gt = /^(?:many|a\s+lot\s+of|lots\s+of)\b/i.exec(Nt);
-                         if (null !== gt) return [{
-                           start: kt,
-                           end: kt + gt[0].length,
-                           text: Op("some", Nt),
+                           start: aZ,
+                           end: sZ
+                         } = QZ;
+                         const GZ = ZZ.slice(aZ, sZ),
+                           pZ = /^(?:many|a\s+lot\s+of|lots\s+of)\b/i.exec(GZ);
+                         if (null !== pZ) return [{
+                           start: aZ,
+                           end: aZ + pZ[0].length,
+                           text: WE("some", GZ),
```

#### 1948. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20834-L20842` → after: `L20792-L20800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20792-L20800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20792-L20800) · [Before (L20834-L20842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20834-L20842)

```diff
-                         const Lt = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(Nt);
-                         if (null === Lt) return [];
-                         const Yt = Lt[2],
-                           Dt = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(tt.slice(St));
-                         if (null !== Dt && "sessions" === Kp(fp(rt.facts, Dt[1])) && function(tt, rt, Bt, kt, St) {
-                             const Nt = tt.slice(Bt),
-                               gt = gp.find((tt => {
-                                 let [rt] = tt;
-                                 return rt.test(Nt)
+                         const yZ = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(GZ);
+                         if (null === yZ) return [];
+                         const rZ = yZ[2],
+                           NZ = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(ZZ.slice(sZ));
+                         if (null !== NZ && "sessions" === oE(hE(fZ.facts, NZ[1])) && function(ZZ, fZ, QZ, aZ, sZ) {
+                             const GZ = ZZ.slice(QZ),
+                               pZ = yE.find((ZZ => {
+                                 let [fZ] = ZZ;
+                                 return fZ.test(GZ)
```

#### 1949. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20844-L20855` → after: `L20802-L20813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20802-L20813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20802-L20813) · [Before (L20844-L20855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20844-L20855)

```diff
-                               Lt = /[,;:](?=\s)|[.!?](?!\d)/.exec(Nt),
-                               Yt = Nt.slice(0, null === Lt ? Nt.length : Lt.index),
-                               Dt = np.test(Yt) || St.facts.stepNames.some((tt => ip(Yt, tt))),
-                               dt = fp(St.facts, kt).map((tt => "sessions" === tt.noun ? tt.side : null));
-                             if (void 0 === gt || Dt || !dt.every((tt => null === tt || tt === gt[2]))) return !1;
-                             const xt = `${tt.slice(0,rt)}${kt}% of players${tt.slice(Bt)}`,
-                               nt = jp(xt, St).find((tt => tt.start === rt));
-                             return void 0 !== nt && Pp(xt, nt, St, !1).length > 0
-                           }(tt, kt, St + Dt[0].length, Dt[1], rt)) return [{
-                           start: kt,
-                           end: St + Dt[0].length,
-                           text: `${Dt[1]}% of players`,
+                               yZ = /[,;:](?=\s)|[.!?](?!\d)/.exec(GZ),
+                               rZ = GZ.slice(0, null === yZ ? GZ.length : yZ.index),
+                               NZ = KE.test(rZ) || sZ.facts.stepNames.some((ZZ => qE(rZ, ZZ))),
+                               gZ = hE(sZ.facts, aZ).map((ZZ => "sessions" === ZZ.noun ? ZZ.side : null));
+                             if (void 0 === pZ || NZ || !gZ.every((ZZ => null === ZZ || ZZ === pZ[2]))) return !1;
+                             const IZ = `${ZZ.slice(0,fZ)}${aZ}% of players${ZZ.slice(QZ)}`,
+                               CZ = SE(IZ, sZ).find((ZZ => ZZ.start === fZ));
+                             return void 0 !== CZ && LE(IZ, CZ, sZ, !1).length > 0
+                           }(ZZ, aZ, sZ + NZ[0].length, NZ[1], fZ)) return [{
+                           start: aZ,
+                           end: sZ + NZ[0].length,
+                           text: `${NZ[1]}% of players`,
```

#### 1950. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20858-L20862` → after: `L20816-L20820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20816-L20820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20816-L20820) · [Before (L20858-L20862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20858-L20862)

```diff
-                         const dt = (0, zN.d)(function(tt, rt) {
-                             return tt.slice(...(0, qN.Q)(tt, rt))
-                           }(tt, kt), EF, zN.n).map((tt => Number(tt[1]))),
-                           xt = null === Dt ? Math.max(...dt) : Number(Dt[1]),
-                           nt = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(Yt);
+                         const gZ = (0, RG.h)(function(ZZ, fZ) {
+                             return ZZ.slice(...(0, TG.K)(ZZ, fZ))
+                           }(ZZ, aZ), ZE, RG.p).map((ZZ => Number(ZZ[1]))),
+                           IZ = null === NZ ? Math.max(...gZ) : Number(NZ[1]),
+                           CZ = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(rZ);
```

#### 1951. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20864-L20866` → after: `L20822-L20824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20822-L20824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20822-L20824) · [Before (L20864-L20866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20864-L20866)

```diff
-                           start: kt,
-                           end: St,
-                           text: Op((xt >= 45 ? "nearly half of" : xt >= 30 ? nt ? "many of" : "many" : nt ? "some of" : "some") + Yt, Nt),
+                           start: aZ,
+                           end: sZ,
+                           text: WE((IZ >= 45 ? "nearly half of" : IZ >= 30 ? CZ ? "many of" : "many" : CZ ? "some of" : "some") + rZ, GZ),
```

#### 1952. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20870-L20877` → after: `L20828-L20835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20828-L20835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20828-L20835) · [Before (L20870-L20877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20870-L20877)

```diff
-                     }, function(tt, rt) {
-                       const Bt = [...rt.facts.shares].flatMap((tt => {
-                         let [rt, Bt] = tt;
-                         return Bt.flatMap((tt => {
-                           if ("players" !== tt.noun || null === tt.step) return [];
-                           const Bt = [tt.step.from, tt.step.to].flatMap((tt => {
-                             const rt = null === tt || void 0 === tt ? void 0 : tt.split(": ")[1];
-                             return null === tt ? [] : void 0 !== rt && /^[a-z_]{4,}$/i.test(rt) ? [tt, rt] : [tt]
+                     }, function(ZZ, fZ) {
+                       const QZ = [...fZ.facts.shares].flatMap((ZZ => {
+                         let [fZ, QZ] = ZZ;
+                         return QZ.flatMap((ZZ => {
+                           if ("players" !== ZZ.noun || null === ZZ.step) return [];
+                           const QZ = [ZZ.step.from, ZZ.step.to].flatMap((ZZ => {
+                             const fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.split(": ")[1];
+                             return null === ZZ ? [] : void 0 !== fZ && /^[a-z_]{4,}$/i.test(fZ) ? [ZZ, fZ] : [ZZ]
```

#### 1953. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20880-L20881` → after: `L20838-L20839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20838-L20839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20838-L20839) · [Before (L20880-L20881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20880-L20881)

```diff
-                             value: rt,
-                             names: Bt
+                             value: fZ,
+                             names: QZ
```

#### 1954. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20883-L20884` → after: `L20841-L20842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20841-L20842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20841-L20842) · [Before (L20883-L20884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20883-L20884)

```diff
-                             value: 100 - rt,
-                             names: Bt
+                             value: 100 - fZ,
+                             names: QZ
```

#### 1955. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20888-L20889` → after: `L20846-L20847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20846-L20847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20846-L20847) · [Before (L20888-L20889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20888-L20889)

```diff
-                       return Wy(tt, rt.facts.timeMarks, Bt, ip).map((tt => ({
-                         ...tt,
+                       return uX(ZZ, fZ.facts.timeMarks, QZ, qE).map((ZZ => ({
+                         ...ZZ,
```

#### 1956. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20892-L20896` → after: `L20850-L20854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20850-L20854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20850-L20854) · [Before (L20892-L20896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20892-L20896)

```diff
-                     }, function(tt, rt) {
-                       return [...jp(tt, rt).flatMap((Bt => Pp(tt, Bt, rt, !1))), ...jp(tt, rt, !0).flatMap((Bt => Pp(tt, Bt, rt, !0)))]
-                     }, function(tt, rt) {
-                       return jp(tt, rt).flatMap((Bt => {
-                         var kt;
+                     }, function(ZZ, fZ) {
+                       return [...SE(ZZ, fZ).flatMap((QZ => LE(ZZ, QZ, fZ, !1))), ...SE(ZZ, fZ, !0).flatMap((QZ => LE(ZZ, QZ, fZ, !0)))]
+                     }, function(ZZ, fZ) {
+                       return SE(ZZ, fZ).flatMap((QZ => {
+                         var aZ;
```

#### 1957. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20898-L20911` → after: `L20856-L20869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20856-L20869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20856-L20869) · [Before (L20898-L20911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20898-L20911)

```diff
-                           start: St,
-                           end: Nt,
-                           facts: gt
-                         } = Bt;
-                         const Lt = Xp(gt);
-                         if (null === Lt || !Lt.isLost || null === Lt.to) return [];
-                         const Yt = `\`?(?:${[Lt.from,Lt.to].flatMap((tt=>null===tt?[]:[Up(tt)])).join("|")})\`?`,
-                           Dt = null === (kt = /(\d+)$/.exec(Lt.to)) || void 0 === kt ? void 0 : kt[1],
-                           dt = new RegExp(`^((?:\\s+of\\s+${rp}(?:players|people)(?:\\s+(?:who|that)\\s+reach(?:ed)?\\s+${Yt})?)?)\\s+(?:(?:then|just|still)\\s+)?(?:quit|quits|leave|leaves|left|stop playing|stops playing|stopped playing|stop|stops|stopped|drop off|drops off|dropp … [truncated]
-                         if (null === dt || !dp.test(tt.slice(Nt + dt[0].length))) return [];
-                         return "" === dt[1] && /^\s+(?:drop|drops)\b/i.test(dt[0]) && /\b(?:a|the|this|that|its|your)\s+$/i.test(tt.slice(0, St)) ? [] : [{
-                           start: Nt,
-                           end: Nt + dt[0].length,
-                           text: `${dt[1]} didn't reach ${Wp(Lt.to,rt.markdown)}`,
+                           start: sZ,
+                           end: GZ,
+                           facts: pZ
+                         } = QZ;
+                         const yZ = JE(pZ);
+                         if (null === yZ || !yZ.isLost || null === yZ.to) return [];
+                         const rZ = `\`?(?:${[yZ.from,yZ.to].flatMap((ZZ=>null===ZZ?[]:[vE(ZZ)])).join("|")})\`?`,
+                           NZ = null === (aZ = /(\d+)$/.exec(yZ.to)) || void 0 === aZ ? void 0 : aZ[1],
+                           gZ = new RegExp(`^((?:\\s+of\\s+${QE}(?:players|people)(?:\\s+(?:who|that)\\s+reach(?:ed)?\\s+${rZ})?)?)\\s+(?:(?:then|just|still)\\s+)?(?:quit|quits|leave|leaves|left|stop playing|stops playing|stopped playing|stop|stops|stopped|drop off|drops off|dropp … [truncated]
+                         if (null === gZ || !IE.test(ZZ.slice(GZ + gZ[0].length))) return [];
+                         return "" === gZ[1] && /^\s+(?:drop|drops)\b/i.test(gZ[0]) && /\b(?:a|the|this|that|its|your)\s+$/i.test(ZZ.slice(0, sZ)) ? [] : [{
+                           start: GZ,
+                           end: GZ + gZ[0].length,
+                           text: `${gZ[1]} didn't reach ${zE(yZ.to,fZ.markdown)}`,
```

#### 1958. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20915-L20917` → after: `L20873-L20875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20873-L20875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20873-L20875) · [Before (L20915-L20917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20915-L20917)

```diff
-                     }, function(tt, rt) {
-                       return jp(tt, rt).flatMap((Bt => {
-                         var kt, St;
+                     }, function(ZZ, fZ) {
+                       return SE(ZZ, fZ).flatMap((QZ => {
+                         var aZ, sZ;
```

#### 1959. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20919-L20933` → after: `L20877-L20891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20877-L20891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20877-L20891) · [Before (L20919-L20933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20919-L20933)

```diff
-                           end: Nt,
-                           facts: gt,
-                           sentence: Lt
-                         } = Bt;
-                         const Yt = Xp(gt),
-                           Dt = new RegExp(`^(\\s+of\\s+)${rp}(players|people)\\b(?!['\u2019])(?!\\s+(?:who|that|at|from|on|in|of|reaching)\\b)`, "i").exec(tt.slice(Nt));
-                         if (null === Yt || null === Yt.from || null === Yt.to || null === Dt) return [];
-                         const dt = Zp(Yt.to),
-                           xt = rt.facts.stepNames.some((tt => Zp(tt) !== dt && ip(Lt, tt))),
-                           nt = null === (kt = /(\d+)$/.exec(Yt.from)) || void 0 === kt ? void 0 : kt[1],
-                           Ut = void 0 !== nt && new RegExp(`\\b(?:after|from|between|past|beyond|once)\\b(?:[^.!?]{0,24}[^.!?\\d])?${nt}(?![\\d%])`, "i").test(Lt);
-                         if (!ip(Lt, Yt.to) || xt || Ut || xp.test(Lt)) return [];
-                         const Mt = Mp(Lt, Yt.to, "i")[0][0],
-                           it = /^[^:`]*$/.test(Yt.from) ? Yt.from : null === (St = /^(.+?):\s*(\d+)$/.exec(Yt.from)) || void 0 === St ? void 0 : St.slice(1).join(" "),
-                           Wt = void 0 === it || /[:`]/.test(Mt) ? Wp(Yt.from, rt.markdown) : it;
+                           end: GZ,
+                           facts: pZ,
+                           sentence: yZ
+                         } = QZ;
+                         const rZ = JE(pZ),
+                           NZ = new RegExp(`^(\\s+of\\s+)${QE}(players|people)\\b(?!['\u2019])(?!\\s+(?:who|that|at|from|on|in|of|reaching)\\b)`, "i").exec(ZZ.slice(GZ));
+                         if (null === rZ || null === rZ.from || null === rZ.to || null === NZ) return [];
+                         const gZ = nE(rZ.to),
+                           IZ = fZ.facts.stepNames.some((ZZ => nE(ZZ) !== gZ && qE(yZ, ZZ))),
+                           CZ = null === (aZ = /(\d+)$/.exec(rZ.from)) || void 0 === aZ ? void 0 : aZ[1],
+                           KZ = void 0 !== CZ && new RegExp(`\\b(?:after|from|between|past|beyond|once)\\b(?:[^.!?]{0,24}[^.!?\\d])?${CZ}(?![\\d%])`, "i").test(yZ);
+                         if (!qE(yZ, rZ.to) || IZ || KZ || CE.test(yZ)) return [];
+                         const vZ = uE(yZ, rZ.to, "i")[0][0],
+                           uZ = /^[^:`]*$/.test(rZ.from) ? rZ.from : null === (sZ = /^(.+?):\s*(\d+)$/.exec(rZ.from)) || void 0 === sZ ? void 0 : sZ.slice(1).join(" "),
+                           qZ = void 0 === uZ || /[:`]/.test(vZ) ? zE(rZ.from, fZ.markdown) : uZ;
```

#### 1960. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20935-L20937` → after: `L20893-L20895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20893-L20895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20893-L20895) · [Before (L20935-L20937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20935-L20937)

```diff
-                           start: Nt,
-                           end: Nt + Dt[0].length,
-                           text: `${Dt[1]}players who reached ${Wt}`,
+                           start: GZ,
+                           end: GZ + NZ[0].length,
+                           text: `${NZ[1]}players who reached ${qZ}`,
```

#### 1961. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20941` → after: `L20899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20899) · [Before (L20941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20941)

```diff
-                     }, function(tt, rt) {
+                     }, function(ZZ, fZ) {
```

#### 1962. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20943-L20947` → after: `L20901-L20905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20901-L20905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20901-L20905) · [Before (L20943-L20947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20943-L20947)

```diff
-                         periods: Bt,
-                         wholeCounts: kt
-                       } = rt.facts, St = wp(tt);
-                       return [...uf(tt, Bt.allTimeCounts, kt, St).map((tt => ({
-                         ...tt,
+                         periods: QZ,
+                         wholeCounts: aZ
+                       } = fZ.facts, sZ = bE(ZZ);
+                       return [...iz(ZZ, QZ.allTimeCounts, aZ, sZ).map((ZZ => ({
+                         ...ZZ,
```

#### 1963. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20949-L20950` → after: `L20907-L20908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20907-L20908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20907-L20908) · [Before (L20949-L20950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20949-L20950)

```diff
-                       }))), ...qf(tt, kt, St).map((tt => ({
-                         ...tt,
+                       }))), ...Uz(ZZ, aZ, sZ).map((ZZ => ({
+                         ...ZZ,
```

#### 1964. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20953-L20955` → after: `L20911-L20913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20911-L20913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20911-L20913) · [Before (L20953-L20955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20953-L20955)

```diff
-                     }, function(tt, rt) {
-                       return nF(tt, rt.facts.eventTimes, wp(tt)).map((tt => ({
-                         ...tt,
+                     }, function(ZZ, fZ) {
+                       return Cd(ZZ, fZ.facts.eventTimes, bE(ZZ)).map((ZZ => ({
+                         ...ZZ,
```

#### 1965. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20958` → after: `L20916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20916) · [Before (L20958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20958)

```diff
-                     }, function(tt, rt) {
+                     }, function(ZZ, fZ) {
```

#### 1966. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20960-L20981` → after: `L20918-L20939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20918-L20939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20918-L20939) · [Before (L20960-L20981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20960-L20981)

```diff
-                         checked: Bt,
-                         facts: kt
-                       } = rt;
-                       if (null === Bt) return [];
-                       const St = wp(tt);
-                       return bi(tt, Bt).flatMap((rt => {
-                         var Bt;
-                         const Nt = rt.index + rt.raw.length;
-                         if (rt.isChecked || !hp(rt.index, Nt, St)) return [];
-                         if (Cp.test(tt.slice(Math.max(0, rt.index - 20), rt.index)) || Vp.test(tt.slice(Nt)) || Ly(tt, rt.index, Nt)) return [];
-                         const gt = rt.raw.endsWith("%"),
-                           Lt = gt ? Number(rt.raw.slice(0, -1)) : cp(rt.raw);
-                         if (null === Lt || !gt && (Lt < 1e3 || /k$/i.test(rt.raw))) return [];
-                         const Yt = (gt ? [...kt.shares.keys()] : [...kt.periods.counts]).filter((tt => gt ? Math.abs(tt - Lt) <= 2 : Math.abs(tt - Lt) <= .03 * tt)),
-                           Dt = gt && [...kt.shares.keys()].some((tt => Math.abs(100 - tt - Lt) < .5));
-                         if (1 !== Yt.length || Dt) return [];
- ... (6 more removed lines; see GitHub link above)
+                         checked: QZ,
+                         facts: aZ
+                       } = fZ;
+                       if (null === QZ) return [];
+                       const sZ = bE(ZZ);
+                       return Lu(ZZ, QZ).flatMap((fZ => {
+                         var QZ;
+                         const GZ = fZ.index + fZ.raw.length;
+                         if (fZ.isChecked || !AE(fZ.index, GZ, sZ)) return [];
+                         if (PE.test(ZZ.slice(Math.max(0, fZ.index - 20), fZ.index)) || UE.test(ZZ.slice(GZ)) || pX(ZZ, fZ.index, GZ)) return [];
+                         const pZ = fZ.raw.endsWith("%"),
+                           yZ = pZ ? Number(fZ.raw.slice(0, -1)) : eE(fZ.raw);
+                         if (null === yZ || !pZ && (yZ < 1e3 || /k$/i.test(fZ.raw))) return [];
+                         const rZ = (pZ ? [...aZ.shares.keys()] : [...aZ.periods.counts]).filter((ZZ => pZ ? Math.abs(ZZ - yZ) <= 2 : Math.abs(ZZ - yZ) <= .03 * ZZ)),
+                           NZ = pZ && [...aZ.shares.keys()].some((ZZ => Math.abs(100 - ZZ - yZ) < .5));
+                         if (1 !== rZ.length || NZ) return [];
+ ... (6 more added lines; see GitHub link above)
```

#### 1967. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20985` → after: `L20943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20943) · [Before (L20985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20985)

```diff
-                     }, function(tt, rt) {
+                     }, function(ZZ, fZ) {
```

#### 1968. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20987-L20998` → after: `L20945-L20956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20945-L20956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20945-L20956) · [Before (L20987-L20998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L20987-L20998)

```diff
-                         allTimeCounts: Bt,
-                         weeklyCounts: kt
-                       } = rt.facts.periods;
-                       if (0 === Bt.size) return [];
-                       const St = wp(tt),
-                         Nt = bi(tt, new Set).flatMap((tt => {
-                           const rt = cp(tt.raw),
-                             Bt = tt.index + tt.raw.length;
-                           return null !== rt && hp(tt.index, Bt, St) ? [{
-                             ...tt,
-                             value: rt,
-                             end: Bt
+                         allTimeCounts: QZ,
+                         weeklyCounts: aZ
+                       } = fZ.facts.periods;
+                       if (0 === QZ.size) return [];
+                       const sZ = bE(ZZ),
+                         GZ = Lu(ZZ, new Set).flatMap((ZZ => {
+                           const fZ = eE(ZZ.raw),
+                             QZ = ZZ.index + ZZ.raw.length;
+                           return null !== fZ && AE(ZZ.index, QZ, sZ) ? [{
+                             ...ZZ,
+                             value: fZ,
+                             end: QZ
```

#### 1969. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21001-L21009` → after: `L20959-L20967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20959-L20967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20959-L20967) · [Before (L21001-L21009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21001-L21009)

```diff
-                         gt = [],
-                         Lt = new Set;
-                       for (const Yt of Nt) {
-                         const [rt, St] = (0, qN.Q)(tt, Yt.index), Dt = tt.slice(rt, St), dt = rt + Math.max(0, ...[...tt.slice(rt, Yt.index).matchAll(/[,;:]\s/g)].map((tt => tt.index + 2))), xt = /[,;:]\s/.exec(tt.slice(Yt.end, St)), nt = tt.slice(dt, null === xt ? St : Yt.end +  … [truncated]
-                         if (Bt.has(Yt.value) && !Ut && !Mt && !/^\s*\(?\s*all[- ]time/i.test(tt.slice(Yt.end)) && (gt.push(sp(tt, Yt.end, "all time")), !Lt.has(rt) && !mp.test(Dt))) {
-                           Lt.add(rt);
-                           for (const Bt of Nt) {
-                             const Nt = Bt.value >= 100 && !Fp.test(tt.slice(Bt.end));
-                             Bt.index >= rt && Bt.end <= St && kt.has(Bt.value) && Nt && gt.push(sp(tt, Bt.end, "this week"))
+                         pZ = [],
+                         yZ = new Set;
+                       for (const rZ of GZ) {
+                         const [fZ, sZ] = (0, TG.K)(ZZ, rZ.index), NZ = ZZ.slice(fZ, sZ), gZ = fZ + Math.max(0, ...[...ZZ.slice(fZ, rZ.index).matchAll(/[,;:]\s/g)].map((ZZ => ZZ.index + 2))), IZ = /[,;:]\s/.exec(ZZ.slice(rZ.end, sZ)), CZ = ZZ.slice(gZ, null === IZ ? sZ : rZ.end +  … [truncated]
+                         if (QZ.has(rZ.value) && !KZ && !vZ && !/^\s*\(?\s*all[- ]time/i.test(ZZ.slice(rZ.end)) && (pZ.push(HE(ZZ, rZ.end, "all time")), !yZ.has(fZ) && !XE.test(NZ))) {
+                           yZ.add(fZ);
+                           for (const QZ of GZ) {
+                             const GZ = QZ.value >= 100 && !EE.test(ZZ.slice(QZ.end));
+                             QZ.index >= fZ && QZ.end <= sZ && aZ.has(QZ.value) && GZ && pZ.push(HE(ZZ, QZ.end, "this week"))
```

#### 1970. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21013-L21014` → after: `L20971-L20972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20971-L20972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20971-L20972) · [Before (L21013-L21014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21013-L21014)

```diff
-                       return gt
-                     }, function(tt, rt) {
+                       return pZ
+                     }, function(ZZ, fZ) {
```

#### 1971. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21016-L21032` → after: `L20974-L20990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20974-L20990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20974-L20990) · [Before (L21016-L21032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21016-L21032)

```diff
-                         playsPerPlayer: Bt,
-                         playsPerPlayerShares: kt
-                       } = rt.facts.periods;
-                       if (0 === Bt.size) return [];
-                       const St = wp(tt);
-                       return (0, zN.d)(tt, /(\d+(?:\.\d+)?)(%?)/g, zN.n).flatMap((rt => {
-                         var Nt, gt, Lt;
-                         const Yt = Number(rt[1]),
-                           Dt = rt.index + rt[0].length;
-                         if (!hp(rt.index, Dt, St)) return [];
-                         const dt = tt.slice(Dt);
-                         if ("%" === rt[2]) {
-                           const tt = kt.has(Yt) ? zp.exec(dt) : null;
-                           return null === tt ? [] : [{
-                             start: Dt,
-                             end: Dt + tt[0].length,
- ... (1 more removed lines; see GitHub link above)
+                         playsPerPlayer: QZ,
+                         playsPerPlayerShares: aZ
+                       } = fZ.facts.periods;
+                       if (0 === QZ.size) return [];
+                       const sZ = bE(ZZ);
+                       return (0, RG.h)(ZZ, /(\d+(?:\.\d+)?)(%?)/g, RG.p).flatMap((fZ => {
+                         var GZ, pZ, yZ;
+                         const rZ = Number(fZ[1]),
+                           NZ = fZ.index + fZ[0].length;
+                         if (!AE(fZ.index, NZ, sZ)) return [];
+                         const gZ = ZZ.slice(NZ);
+                         if ("%" === fZ[2]) {
+                           const ZZ = aZ.has(rZ) ? OE.exec(gZ) : null;
+                           return null === ZZ ? [] : [{
+                             start: NZ,
+                             end: NZ + ZZ[0].length,
+ ... (1 more added lines; see GitHub link above)
```

#### 1972. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21036-L21042` → after: `L20994-L21000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R20994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L20994-L21000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L20994-L21000) · [Before (L21036-L21042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21036-L21042)

```diff
-                         const xt = 10 ** (null !== (Nt = null === (gt = rt[1].split(".")[1]) || void 0 === gt ? void 0 : gt.length) && void 0 !== Nt ? Nt : 0);
-                         if (![...Bt].some((tt => Math.round(tt * xt) === Math.round(Yt * xt)))) return [];
-                         const nt = qp.exec(dt);
-                         if (null !== nt) return [{
-                           start: Dt,
-                           end: Dt + nt[0].length,
-                           text: `${nt[1]}plays`,
+                         const IZ = 10 ** (null !== (GZ = null === (pZ = fZ[1].split(".")[1]) || void 0 === pZ ? void 0 : pZ.length) && void 0 !== GZ ? GZ : 0);
+                         if (![...QZ].some((ZZ => Math.round(ZZ * IZ) === Math.round(rZ * IZ)))) return [];
+                         const CZ = YE.exec(gZ);
+                         if (null !== CZ) return [{
+                           start: NZ,
+                           end: NZ + CZ[0].length,
+                           text: `${CZ[1]}plays`,
```

#### 1973. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21045-L21047` → after: `L21003-L21005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21003-L21005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21003-L21005) · [Before (L21045-L21047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21045-L21047)

```diff
-                         const Ut = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(dt) ? Ap.exec(tt.slice(0, rt.index)) : null;
-                         if (null === Ut) return [];
-                         const Mt = Jp[Ut[1].toLowerCase().replace(/\s+/g, " ")];
+                         const KZ = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(gZ) ? DE.exec(ZZ.slice(0, fZ.index)) : null;
+                         if (null === KZ) return [];
+                         const vZ = VE[KZ[1].toLowerCase().replace(/\s+/g, " ")];
```

#### 1974. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21049-L21051` → after: `L21007-L21009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21007-L21009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21007-L21009) · [Before (L21049-L21051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21049-L21051)

```diff
-                           start: rt.index - Ut[0].length,
-                           end: rt.index,
-                           text: `${Op(Mt,Ut[1])} ${null!==(Lt=Ut[2])&&void 0!==Lt?Lt:""}`,
+                           start: fZ.index - KZ[0].length,
+                           end: fZ.index,
+                           text: `${WE(vZ,KZ[1])} ${null!==(yZ=KZ[2])&&void 0!==yZ?yZ:""}`,
```

#### 1975. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21057-L21060` → after: `L21015-L21018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21015-L21018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21015-L21018) · [Before (L21057-L21060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21057-L21060)

```diff
-                     function op(tt, rt) {
-                       const Bt = tt.split("\n");
-                       let kt = !1;
-                       return Bt.map(((tt, St) => DY.test(tt) ? (kt = !kt && dY(Bt, St, Bt.length), tt) : kt ? tt : rt(tt))).join("\n")
+                     function TE(ZZ, fZ) {
+                       const QZ = ZZ.split("\n");
+                       let aZ = !1;
+                       return QZ.map(((ZZ, sZ) => vr.test(ZZ) ? (aZ = !aZ && ur(QZ, sZ, QZ.length), ZZ) : aZ ? ZZ : fZ(ZZ))).join("\n")
```

#### 1976. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21063-L21068` → after: `L21021-L21026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21021-L21026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21021-L21026) · [Before (L21063-L21068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21063-L21068)

```diff
-                     function ep(tt, rt, Bt) {
-                       const kt = [],
-                         St = {
-                           facts: rt,
-                           goodStages: Bt,
-                           markdown: tt,
+                     function RE(ZZ, fZ, QZ) {
+                       const aZ = [],
+                         sZ = {
+                           facts: fZ,
+                           goodStages: QZ,
+                           markdown: ZZ,
```

#### 1977. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21072-L21083` → after: `L21030-L21041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21030-L21041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21030-L21041) · [Before (L21072-L21083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21072-L21083)

```diff
-                         Nt = op(tt, (tt => lp.reduce(((tt, rt) => function(tt, rt, Bt) {
-                           const kt = wp(tt);
-                           let St = "",
-                             Nt = 0;
-                           for (const gt of [...rt].sort(((tt, rt) => tt.start - rt.start))) {
-                             if (gt.start < Nt || !hp(gt.start, gt.end, kt)) continue;
-                             const rt = tt.slice(gt.start, gt.end);
-                             rt !== gt.text && (Bt.push({
-                               kind: gt.kind,
-                               from: rt.trim(),
-                               to: gt.text.trim()
-                             }), St += tt.slice(Nt, gt.start) + gt.text, Nt = gt.end)
+                         GZ = TE(ZZ, (ZZ => FE.reduce(((ZZ, fZ) => function(ZZ, fZ, QZ) {
+                           const aZ = bE(ZZ);
+                           let sZ = "",
+                             GZ = 0;
+                           for (const pZ of [...fZ].sort(((ZZ, fZ) => ZZ.start - fZ.start))) {
+                             if (pZ.start < GZ || !AE(pZ.start, pZ.end, aZ)) continue;
+                             const fZ = ZZ.slice(pZ.start, pZ.end);
+                             fZ !== pZ.text && (QZ.push({
+                               kind: pZ.kind,
+                               from: fZ.trim(),
+                               to: pZ.text.trim()
+                             }), sZ += ZZ.slice(GZ, pZ.start) + pZ.text, GZ = pZ.end)
```

#### 1978. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21085-L21086` → after: `L21043-L21044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21043-L21044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21043-L21044) · [Before (L21085-L21086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21085-L21086)

```diff
-                           return St + tt.slice(Nt)
-                         }(tt, rt(tt, St), kt)), tt)));
+                           return sZ + ZZ.slice(GZ)
+                         }(ZZ, fZ(ZZ, sZ), aZ)), ZZ)));
```

#### 1979. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21088-L21104` → after: `L21046-L21062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21046-L21062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21046-L21062) · [Before (L21088-L21104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21088-L21104)

```diff
-                         markdown: Nt,
-                         repairs: kt
-                       }
-                     }
-                     const Hp = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
-                       vp = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
- 
-                     function Ip(tt, rt) {
-                       const Bt = [];
-                       return op(tt, (tt => {
-                         const kt = tt.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
-                         for (const St of bi(kt, rt)) {
-                           const tt = kt.slice(St.index + St.raw.length, St.index + St.raw.length + 40),
-                             rt = St.raw.endsWith("%") && !vp.test(tt);
-                           Bt.push({
-                             isChecked: St.isChecked,
- ... (1 more removed lines; see GitHub link above)
+                         markdown: GZ,
+                         repairs: aZ
+                       }
+                     }
+                     const mE = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
+                       lE = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
+ 
+                     function xE(ZZ, fZ) {
+                       const QZ = [];
+                       return TE(ZZ, (ZZ => {
+                         const aZ = ZZ.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
+                         for (const sZ of Lu(aZ, fZ)) {
+                           const ZZ = aZ.slice(sZ.index + sZ.raw.length, sZ.index + sZ.raw.length + 40),
+                             fZ = sZ.raw.endsWith("%") && !lE.test(ZZ);
+                           QZ.push({
+                             isChecked: sZ.isChecked,
+ ... (1 more added lines; see GitHub link above)
```

#### 1980. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21107-L21133` → after: `L21065-L21091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21065-L21091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21065-L21091) · [Before (L21107-L21133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21107-L21133)

```diff
-                         return tt
-                       })), Bt
-                     }
-                     const Gp = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
-                       Rp = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
- 
-                     function Ep(tt) {
-                       const rt = Gp.exec(tt);
-                       if (null === rt) return null;
-                       const Bt = tt.slice(rt[0].length);
-                       return `${rt[1]}${Bt.charAt(0).toUpperCase()}${Bt.slice(1)}`
-                     }
- 
-                     function ta(tt) {
-                       let rt = 0;
-                       const Bt = [],
- ... (11 more removed lines; see GitHub link above)
+                         return ZZ
+                       })), QZ
+                     }
+                     const wE = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
+                       jE = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
+ 
+                     function BE(ZZ) {
+                       const fZ = wE.exec(ZZ);
+                       if (null === fZ) return null;
+                       const QZ = ZZ.slice(fZ[0].length);
+                       return `${fZ[1]}${QZ.charAt(0).toUpperCase()}${QZ.slice(1)}`
+                     }
+ 
+                     function Zt(ZZ) {
+                       let fZ = 0;
+                       const QZ = [],
+ ... (11 more added lines; see GitHub link above)
```

#### 1981. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21136-L21142` → after: `L21094-L21100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21094-L21100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21094-L21100) · [Before (L21136-L21142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21136-L21142)

```diff
-                             }(tt.markdown),
-                             St = [];
-                           for (let Nt = 0; Nt < kt.length; Nt++) {
-                             const gt = kt[Nt],
-                               Lt = gt.isCode ? null : Ep(gt.text);
-                             if (null === Lt) St.push(gt.text);
-                             else if ("tryNext" === tt.key) St.push(Lt), rt++;
+                             }(ZZ.markdown),
+                             sZ = [];
+                           for (let GZ = 0; GZ < aZ.length; GZ++) {
+                             const pZ = aZ[GZ],
+                               yZ = pZ.isCode ? null : BE(pZ.text);
+                             if (null === yZ) sZ.push(pZ.text);
+                             else if ("tryNext" === ZZ.key) sZ.push(yZ), fZ++;
```

#### 1982. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21144-L21146` → after: `L21102-L21104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21102-L21104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21102-L21104) · [Before (L21144-L21146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21144-L21146)

```diff
-                               const tt = [Lt.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
-                               for (; Nt + 1 < kt.length && "" !== kt[Nt + 1].text.trim() && !Rp.test(kt[Nt + 1].text);) Nt++, tt.push(kt[Nt].text.trim());
-                               Bt.push(`- ${tt.join(" ")}`), rt++
+                               const ZZ = [yZ.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
+                               for (; GZ + 1 < aZ.length && "" !== aZ[GZ + 1].text.trim() && !jE.test(aZ[GZ + 1].text);) GZ++, ZZ.push(aZ[GZ].text.trim());
+                               QZ.push(`- ${ZZ.join(" ")}`), fZ++
```

#### 1983. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21150-L21151` → after: `L21108-L21109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21108-L21109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21108-L21109) · [Before (L21150-L21151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21150-L21151)

```diff
-                             ...tt,
-                             markdown: St.join("\n").trim()
+                             ...ZZ,
+                             markdown: sZ.join("\n").trim()
```

#### 1984. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21154-L21157` → after: `L21112-L21115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21112-L21115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21112-L21115) · [Before (L21154-L21157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21154-L21157)

```diff
-                       if (0 === Bt.length) return {
-                         layout: 0 === rt ? tt : {
-                           ...tt,
-                           sections: kt
+                       if (0 === QZ.length) return {
+                         layout: 0 === fZ ? ZZ : {
+                           ...ZZ,
+                           sections: aZ
```

#### 1985. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21160` → after: `L21118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21118) · [Before (L21160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21160)

```diff
-                         unlabelled: rt
+                         unlabelled: fZ
```

#### 1986. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21162-L21168` → after: `L21120-L21126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21120-L21126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21120-L21126) · [Before (L21162-L21168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21162-L21168)

```diff
-                       const St = kt.findIndex((tt => "tryNext" === tt.key));
-                       if (-1 !== St) {
-                         const tt = kt[St],
-                           rt = /^\s*[-*+]\s/.test(tt.markdown) || "" === tt.markdown ? "\n" : "\n\n";
-                         kt[St] = {
-                           ...tt,
-                           markdown: `${Bt.join("\n")}${rt}${tt.markdown}`.trim()
+                       const sZ = aZ.findIndex((ZZ => "tryNext" === ZZ.key));
+                       if (-1 !== sZ) {
+                         const ZZ = aZ[sZ],
+                           fZ = /^\s*[-*+]\s/.test(ZZ.markdown) || "" === ZZ.markdown ? "\n" : "\n\n";
+                         aZ[sZ] = {
+                           ...ZZ,
+                           markdown: `${QZ.join("\n")}${fZ}${ZZ.markdown}`.trim()
```

#### 1987. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21171-L21172` → after: `L21129-L21130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21129-L21130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21129-L21130) · [Before (L21171-L21172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21171-L21172)

```diff
-                         const tt = kt.findIndex((tt => "fixFirst" === tt.key));
-                         kt.splice(tt + 1, 0, {
+                         const ZZ = aZ.findIndex((ZZ => "fixFirst" === ZZ.key));
+                         aZ.splice(ZZ + 1, 0, {
```

#### 1988. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21174-L21175` → after: `L21132-L21133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21132-L21133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21132-L21133) · [Before (L21174-L21175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21174-L21175)

```diff
-                           heading: SY("tryNext", !1),
-                           markdown: Bt.join("\n")
+                           heading: Nr("tryNext", !1),
+                           markdown: QZ.join("\n")
```

#### 1989. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21180-L21181` → after: `L21138-L21139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21138-L21139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21138-L21139) · [Before (L21180-L21181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21180-L21181)

```diff
-                           ...tt,
-                           sections: kt.filter((tt => "" !== tt.markdown))
+                           ...ZZ,
+                           sections: aZ.filter((ZZ => "" !== ZZ.markdown))
```

#### 1990. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21183-L21184` → after: `L21141-L21142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21141-L21142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21141-L21142) · [Before (L21183-L21184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21183-L21184)

```diff
-                         moved: Bt.length,
-                         unlabelled: rt
+                         moved: QZ.length,
+                         unlabelled: fZ
```

#### 1991. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21187-L21188` → after: `L21145-L21146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21145-L21146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21145-L21146) · [Before (L21187-L21188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21187-L21188)

```diff
-                     const ra = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
-                       Ba = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
+                     const ft = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
+                       Qt = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
```

#### 1992. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21222` → after: `L21180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21180) · [Before (L21222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21222)

```diff
-                               if (!Bt.startsWith(`${rt}: `)) continue;
+                               if (!QZ.startsWith(`${fZ}: `)) continue;
```

#### 1993. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21231` → after: `L21189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21189) · [Before (L21231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21231)

```diff
-                           }(null !== (St = null !== (Nt = gt[1]) && void 0 !== Nt ? Nt : gt[2]) && void 0 !== St ? St : gt[3], rt) : null;
+                           }(null !== (sZ = null !== (GZ = pZ[1]) && void 0 !== GZ ? GZ : pZ[2]) && void 0 !== sZ ? sZ : pZ[3], fZ) : null;
```

#### 1994. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21236` → after: `L21194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21194) · [Before (L21236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21236)

```diff
-                                 return tt.isLiteralType && (kt === rt || kt.startsWith(`${rt}: `))
+                                 return ZZ.isLiteralType && (aZ === fZ || aZ.startsWith(`${fZ}: `))
```

#### 1995. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21239-L21240` → after: `L21197-L21198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21197-L21198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21197-L21198) · [Before (L21239-L21240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21239-L21240)

```diff
-                             const Nt = (0, zN.d)(rt, ga, (0, zN.l)("\\w$")).map((tt => tt[1]));
-                             return Nt.length > 0 && !Nt.some((tt => St.some((rt => new RegExp(`(?:^|[^\\w$])${(0,qN.f)(tt)}(?![\\w$])`).test(rt.where)))))
+                             const GZ = (0, RG.h)(fZ, yt, (0, RG.k)("\\w$")).map((ZZ => ZZ[1]));
+                             return GZ.length > 0 && !GZ.some((ZZ => sZ.some((fZ => new RegExp(`(?:^|[^\\w$])${(0,TG.d)(ZZ)}(?![\\w$])`).test(fZ.where)))))
```

#### 1996. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21246-L21247` → after: `L21204-L21205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21204-L21205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21204-L21205) · [Before (L21246-L21247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21246-L21247)

```diff
-                         const tt = (null !== (Lt = null !== (Yt = null !== (Dt = gt[1]) && void 0 !== Dt ? Dt : gt[2]) && void 0 !== Yt ? Yt : gt[3]) && void 0 !== Lt ? Lt : gt[4]).trim(),
-                           Bt = (null !== (dt = rt.calls) && void 0 !== dt ? dt : []).find((rt => {
+                         const ZZ = (null !== (yZ = null !== (rZ = null !== (NZ = pZ[1]) && void 0 !== NZ ? NZ : pZ[2]) && void 0 !== rZ ? rZ : pZ[3]) && void 0 !== yZ ? yZ : pZ[4]).trim(),
+                           QZ = (null !== (gZ = fZ.calls) && void 0 !== gZ ? gZ : []).find((fZ => {
```

#### 1997. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21249` → after: `L21207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21207) · [Before (L21249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21249)

```diff
-                             return "giveItem" === rt.name && "onPlayerJoin" === rt.where.split(" > ")[0] && xa(null !== (Bt = rt.strings[0]) && void 0 !== Bt ? Bt : "") === xa(tt)
+                             return "giveItem" === fZ.name && "onPlayerJoin" === fZ.where.split(" > ")[0] && Ct(null !== (QZ = fZ.strings[0]) && void 0 !== QZ ? QZ : "") === Ct(ZZ)
```

#### 1998. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21283` → after: `L21241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21241) · [Before (L21283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21283)

```diff
-                             const rt = kt.indexOf(`\`${tt}\``);
+                             const fZ = aZ.indexOf(`\`${ZZ}\``);
```

#### 1999. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21286` → after: `L21244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21244) · [Before (L21286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21286)

```diff
-                           const rt = (0, zN.d)(kt, new RegExp(`${(0,qN.i)(tt)}(?![\\w$])`), zN.m)[0];
+                           const fZ = (0, RG.h)(aZ, new RegExp(`${(0,TG.e)(ZZ)}(?![\\w$])`), RG.o)[0];
```

#### 2000. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21333` → after: `L21291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21291) · [Before (L21333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21333)

```diff
-                               value: (0, QD.u)(gt)
+                               value: (0, SN.A)(pZ)
```

#### 2001. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21336` → after: `L21294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21294) · [Before (L21336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21336)

```diff
-                             const rt = (0, QD.B)(Nt, St);
+                             const fZ = (0, SN.C)(GZ, sZ);
```

#### 2002. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21345` → after: `L21303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21303) · [Before (L21345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21345)

```diff
-                         return (null !== (rt = tt.messages) && void 0 !== rt ? rt : []).some((tt => {
+                         return (null !== (fZ = ZZ.messages) && void 0 !== fZ ? fZ : []).some((ZZ => {
```

#### 2003. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21375-L21376` → after: `L21333-L21334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21333-L21334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21333-L21334) · [Before (L21375-L21376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21375-L21376)

```diff
-                       pa = new RegExp(String.raw`\b(${Fa})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
-                       aa = new RegExp(String.raw`\b(${Fa})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
+                       tt = new RegExp(String.raw`\b(${Et})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
+                       it = new RegExp(String.raw`\b(${Et})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
```

#### 2004. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21385-L21386` → after: `L21343-L21344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21343-L21344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21343-L21344) · [Before (L21385-L21386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21385-L21386)

```diff
-                       const Bt = (0, qN.i)(rt.toLowerCase());
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Bt}(?![\\p{L}\\p{N}])`, "u").test(function(tt) {
+                       const QZ = (0, TG.e)(fZ.toLowerCase());
+                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${QZ}(?![\\p{L}\\p{N}])`, "u").test(function(ZZ) {
```

#### 2005. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21394` → after: `L21352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21352) · [Before (L21394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21394)

```diff
-                       for (let St = rt.start + 1; St < rt.end; St++) DY.test(tt[St]) ? kt = !kt : kt && Bt.push(St);
+                       for (let sZ = fZ.start + 1; sZ < fZ.end; sZ++) vr.test(ZZ[sZ]) ? aZ = !aZ : aZ && QZ.push(sZ);
```

#### 2006. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21405` → after: `L21363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21363) · [Before (L21405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21405)

```diff
-                             return void 0 === Lt || Ta(Bt, `${St} Potion`) ? tt : `api.applyEffect(${rt}, ${kt}${Lt}${kt}, ${Oa}, { inbuiltLevel: ${Nt&&Pa.has(gt)?2:1} })`
+                             return void 0 === yZ || kt(QZ, `${sZ} Potion`) ? ZZ : `api.applyEffect(${fZ}, ${aZ}${yZ}${aZ}, ${Wt}, { inbuiltLevel: ${GZ&&Lt.has(pZ)?2:1} })`
```

#### 2007. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21415` → after: `L21373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21373) · [Before (L21415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21415)

```diff
-                         for (let kt = rt.start + 1; kt < rt.end; kt++) Bt.has(kt) || DY.test(tt[kt]) || (tt[kt] = tt[kt].replace(ba, ((tt, rt, Bt, kt) => void 0 === rt ? kt : `${rt[0]}${Bt}${kt}`)))
+                         for (let aZ = fZ.start + 1; aZ < fZ.end; aZ++) QZ.has(aZ) || vr.test(ZZ[aZ]) || (ZZ[aZ] = ZZ[aZ].replace(Mt, ((ZZ, fZ, QZ, aZ) => void 0 === fZ ? aZ : `${fZ[0]}${QZ}${aZ}`)))
```

#### 2008. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21438` → after: `L21396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21396) · [Before (L21438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21438)

```diff
-                             Yt = null !== gt && void 0 !== gt ? gt : Lt;
+                             rZ = null !== pZ && void 0 !== pZ ? pZ : yZ;
```

#### 2009. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21442-L21444` → after: `L21400-L21402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21400-L21402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21400-L21402) · [Before (L21442-L21444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21442-L21444)

```diff
-                           if (!(null !== gt ? !Ta(kt, Dt.replace(/^the\s+/i, "")) : !Ca.test(xt) && !Ta(kt, xt) && !Ta(`${Bt.from}\n${Bt.to}`, xt))) return tt;
-                           const nt = `${Nt.slice(0,Yt.index)}${Yt[1]}${St}${Nt.slice(Yt.index+Yt[0].length)}`;
-                           return nt.includes(rt) ? tt : (dt.set(Nt, nt), `${rt}${nt}${rt}`)
+                           if (!(null !== pZ ? !kt(aZ, NZ.replace(/^the\s+/i, "")) : !Pt.test(IZ) && !kt(aZ, IZ) && !kt(`${QZ.from}\n${QZ.to}`, IZ))) return ZZ;
+                           const CZ = `${GZ.slice(0,rZ.index)}${rZ[1]}${sZ}${GZ.slice(rZ.index+rZ[0].length)}`;
+                           return CZ.includes(fZ) ? ZZ : (gZ.set(GZ, CZ), `${fZ}${CZ}${fZ}`)
```

#### 2010. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21455` → after: `L21413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21413) · [Before (L21455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21455)

```diff
-                           for (const [rt, Bt] of dt) tt[nt] = tt[nt].split(`"${rt}"`).join(`"${Bt}"`);
+                           for (const [fZ, QZ] of gZ) ZZ[CZ] = ZZ[CZ].split(`"${fZ}"`).join(`"${QZ}"`);
```

#### 2011. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21463` → after: `L21421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21421) · [Before (L21463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21463)

```diff
-                         const Bt = `${(0,qN.i)(tt)}(?![\\w$])`,
+                         const QZ = `${(0,TG.e)(ZZ)}(?![\\w$])`,
```

#### 2012. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21465-L21466` → after: `L21423-L21424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21423-L21424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21423-L21424) · [Before (L21465-L21466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21465-L21466)

```diff
-                         return [new RegExp(`\\bsetTimeout\\s*\\(${kt}${Bt}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${kt}${Bt}`), new RegExp(`(?:^|[^\\w$.])${Bt}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
-                       }(tt.name, tt.usedIn)) && ((0, qN.z)(tt.name).some((tt => qa.has(tt))) || za.test(tt.usedIn))
+                         return [new RegExp(`\\bsetTimeout\\s*\\(${aZ}${QZ}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${aZ}${QZ}`), new RegExp(`(?:^|[^\\w$.])${QZ}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
+                       }(ZZ.name, ZZ.usedIn)) && ((0, TG.w)(ZZ.name).some((ZZ => Ot.has(ZZ))) || Ft.test(ZZ.usedIn))
```

#### 2013. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21474` → after: `L21432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21432) · [Before (L21474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21474)

```diff
-                       const St = Math.min((0, qN.U)(tt, rt), Bt);
+                       const sZ = Math.min((0, TG.N)(ZZ, fZ), QZ);
```

#### 2014. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21478` → after: `L21436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21436) · [Before (L21478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21478)

```diff
-                         Yt = (0, qN.U)(Lt, 0),
+                         rZ = (0, TG.N)(yZ, 0),
```

#### 2015. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21481` → after: `L21439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21439) · [Before (L21481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21481)

```diff
-                           return (0, qN.z)(tt.name).filter((tt => qa.has(tt) || "cooldown" === tt || "delay" === tt))
+                           return (0, TG.w)(ZZ.name).filter((ZZ => Ot.has(ZZ) || "cooldown" === ZZ || "delay" === ZZ))
```

#### 2016. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21483-L21484` → after: `L21441-L21442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21441-L21442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21441-L21442) · [Before (L21483-L21484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21483-L21484)

```diff
-                         xt = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(Dt) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(Dt) && dt.some((tt => new RegExp(`\\b${tt}`, "i").test(Dt)));
-                       return "" !== Lt.trim() && xt && (Nt = `${Nt} ${Dt}`, gt = St + Yt), {
+                         IZ = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(NZ) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(NZ) && gZ.some((ZZ => new RegExp(`\\b${ZZ}`, "i").test(NZ)));
+                       return "" !== yZ.trim() && IZ && (GZ = `${GZ} ${NZ}`, pZ = sZ + rZ), {
```

#### 2017. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21495` → after: `L21453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21453) · [Before (L21495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21495)

```diff
-                         const gt = null !== (St = null === (Nt = Bt[kt + 1]) || void 0 === Nt ? void 0 : Nt.start) && void 0 !== St ? St : tt.length,
+                         const pZ = null !== (sZ = null === (GZ = QZ[aZ + 1]) || void 0 === GZ ? void 0 : GZ.start) && void 0 !== sZ ? sZ : ZZ.length,
```

#### 2018. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21519-L21520` → after: `L21477-L21478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21477-L21478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21477-L21478) · [Before (L21519-L21520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21519-L21520)

```diff
-                       const rt = `\`${tt.event}\``;
-                       return tt.clusterShare >= 90 ? `where your ${rt} events happen` : tt.clusterShare >= 50 ? `where most of your ${rt} events happen` : `where the most ${rt} events happen`
+                       const fZ = `\`${ZZ.event}\``;
+                       return ZZ.clusterShare >= 90 ? `where your ${fZ} events happen` : ZZ.clusterShare >= 50 ? `where most of your ${fZ} events happen` : `where the most ${fZ} events happen`
```

#### 2019. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21529-L21530` → after: `L21487-L21488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21487-L21488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21487-L21488) · [Before (L21529-L21530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21529-L21530)

```diff
-                       const gt = (null !== (kt = null === (St = tt.match(/`/g)) || void 0 === St ? void 0 : St.length) && void 0 !== kt ? kt : 0) % 2 === 1,
-                         Lt = !rs.test(tt) || /\/\/|\/\*/.test(tt) || gt ? null : null !== (Nt = (0, zN.d)(tt, ts, (0, zN.l)("\\w."))[0]) && void 0 !== Nt ? Nt : null;
+                       const pZ = (null !== (aZ = null === (sZ = ZZ.match(/`/g)) || void 0 === sZ ? void 0 : sZ.length) && void 0 !== aZ ? aZ : 0) % 2 === 1,
+                         yZ = !Qi.test(ZZ) || /\/\/|\/\*/.test(ZZ) || pZ ? null : null !== (GZ = (0, RG.h)(ZZ, fi, (0, RG.k)("\\w."))[0]) && void 0 !== GZ ? GZ : null;
```

#### 2020. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21538` → after: `L21496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21496) · [Before (L21538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21538)

```diff
-                           return 1 !== kt.length ? null : `your ${"spawn"===kt[0].place?"spawn point":"lobby"} from ${kt[0].from}`
+                           return 1 !== aZ.length ? null : `your ${"spawn"===aZ[0].place?"spawn point":"lobby"} from ${aZ[0].from}`
```

#### 2021. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21540` → after: `L21498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21498) · [Before (L21540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21540)

```diff
-                       return null === Dt ? tt : (Bt.add(Yt), `${tt.trimEnd()} // ${Dt}`)
+                       return null === NZ ? ZZ : (QZ.add(rZ), `${ZZ.trimEnd()} // ${NZ}`)
```

#### 2022. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21544-L21545` → after: `L21502-L21503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21502-L21503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21502-L21503) · [Before (L21544-L21545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21544-L21545)

```diff
-                       const [Bt, kt] = tt.event.split(": "), St = (0, qN.E)(Bt).every((tt => "death" === IW(tt))) ? void 0 === kt || "" === kt ? "deaths" : "fall" === IW(kt) ? "falls" : `${kt} deaths` : `\`${tt.event}\` events`;
-                       return rt || "" === tt.category ? St : `${St} in ${tt.category}`
+                       const [QZ, aZ] = ZZ.event.split(": "), sZ = (0, TG.B)(QZ).every((ZZ => "death" === mq(ZZ))) ? void 0 === aZ || "" === aZ ? "deaths" : "fall" === mq(aZ) ? "falls" : `${aZ} deaths` : `\`${ZZ.event}\` events`;
+                       return fZ || "" === ZZ.category ? sZ : `${sZ} in ${ZZ.category}`
```

#### 2023. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21572` → after: `L21530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21530) · [Before (L21572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21572)

```diff
-                         const gt = tt.markdown.split("\n").map((tt => DY.test(tt) ? (Bt = !Bt, tt) : Bt ? Ys(tt, rt, kt) : /^\s*#/.test(tt) ? tt : function(tt, rt, Bt) {
+                         const pZ = ZZ.markdown.split("\n").map((ZZ => vr.test(ZZ) ? (QZ = !QZ, ZZ) : QZ ? gi(ZZ, fZ, aZ) : /^\s*#/.test(ZZ) ? ZZ : function(ZZ, fZ, QZ) {
```

#### 2024. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21584` → after: `L21542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21542) · [Before (L21584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21584)

```diff
-                                   Lt = !/[\w$]/.test(null !== (Bt = tt[Nt]) && void 0 !== Bt ? Bt : "") && !(/^[\w$]/.test(rt) && /[\w$]/.test(null !== (kt = tt[St - 1]) && void 0 !== kt ? kt : "")),
+                                   yZ = !/[\w$]/.test(null !== (QZ = ZZ[GZ]) && void 0 !== QZ ? QZ : "") && !(/^[\w$]/.test(fZ) && /[\w$]/.test(null !== (aZ = ZZ[sZ - 1]) && void 0 !== aZ ? aZ : "")),
```

#### 2025. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21599` → after: `L21557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21557) · [Before (L21599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21599)

```diff
-                               text: ` (${Yt.note})`
+                               text: ` (${rZ.note})`
```

#### 2026. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21619` → after: `L21577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21577) · [Before (L21619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21619)

```diff
-                                 text: ` (the spot with the most ${Ds(xt,Bt.isOneCategory)})`
+                                 text: ` (the spot with the most ${Ii(IZ,QZ.isOneCategory)})`
```

#### 2027. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21631` → after: `L21589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21589) · [Before (L21631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21631)

```diff
-                         return Nt ||= gt !== tt.markdown, gt === tt.markdown ? tt : {
+                         return GZ ||= pZ !== ZZ.markdown, pZ === ZZ.markdown ? ZZ : {
```

#### 2028. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21645-L21646` → after: `L21603-L21604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21603-L21604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21603-L21604) · [Before (L21645-L21646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21645-L21646)

```diff
-                       Ws = new RegExp(String.raw`^\s*,?\s*${is}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
-                       fs = new RegExp(String.raw`\b${is}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
+                       oi = new RegExp(String.raw`^\s*,?\s*${zi}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
+                       ni = new RegExp(String.raw`\b${zi}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
```

#### 2029. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21649-L21650` → after: `L21607-L21608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21607-L21608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21607-L21608) · [Before (L21649-L21650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21649-L21650)

```diff
-                       Xs = new RegExp(String.raw`${Zs}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
-                       Qs = new RegExp(String.raw`${Zs}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
+                       bi = new RegExp(String.raw`${ci}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
+                       Ai = new RegExp(String.raw`${ci}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
```

#### 2030. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21655-L21656` → after: `L21613-L21614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21613-L21614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21613-L21614) · [Before (L21655-L21656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21655-L21656)

```diff
-                         [new RegExp(String.raw`(${hs})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
-                         [new RegExp(String.raw`(${hs}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
+                         [new RegExp(String.raw`(${Si})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
+                         [new RegExp(String.raw`(${Si}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
```

#### 2031. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21673` → after: `L21631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21631) · [Before (L21673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21673)

```diff
-                       if (1 !== new Set(St.map((tt => `${tt.category}\n${cs(tt.event)}`))).size) return null;
+                       if (1 !== new Set(sZ.map((ZZ => `${ZZ.category}\n${Mi(ZZ.event)}`))).size) return null;
```

#### 2032. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21675` → after: `L21633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21633) · [Before (L21675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21675)

```diff
-                         gt = (0, qN.E)(Nt).map(IW).includes(kt),
+                         pZ = (0, TG.B)(GZ).map(mq).includes(aZ),
```

#### 2033. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21688-L21689` → after: `L21646-L21647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21646-L21647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21646-L21647) · [Before (L21688-L21689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21688-L21689)

```diff
-                               Bt = `${tt.x},${tt.z}`,
-                               dt = null !== (Nt = kt.get(Bt)) && void 0 !== Nt ? Nt : {
+                               QZ = `${ZZ.x},${ZZ.z}`,
+                               gZ = null !== (GZ = aZ.get(QZ)) && void 0 !== GZ ? GZ : {
```

#### 2034. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21695` → after: `L21653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21653) · [Before (L21695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21695)

```diff
-                                 y: null !== (gt = tt.y) && void 0 !== gt ? gt : 0,
+                                 y: null !== (pZ = ZZ.y) && void 0 !== pZ ? pZ : 0,
```

#### 2035. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21699` → after: `L21657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21657) · [Before (L21699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21699)

```diff
-                             if (dt.count += rt, dt.sumX += (null !== (Lt = tt.centreX) && void 0 !== Lt ? Lt : tt.x + St) * rt, dt.sumZ += (null !== (Yt = tt.centreZ) && void 0 !== Yt ? Yt : tt.z + St) * rt, rt > dt.yCount) dt.y = null !== (Dt = tt.y) && void 0 !== Dt ? Dt : 0, d … [truncated]
+                             if (gZ.count += fZ, gZ.sumX += (null !== (yZ = ZZ.centreX) && void 0 !== yZ ? yZ : ZZ.x + sZ) * fZ, gZ.sumZ += (null !== (rZ = ZZ.centreZ) && void 0 !== rZ ? rZ : ZZ.z + sZ) * fZ, fZ > gZ.yCount) gZ.y = null !== (NZ = ZZ.y) && void 0 !== NZ ? NZ : 0, g … [truncated]
```

#### 2036. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21739` → after: `L21697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21697) · [Before (L21739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21739)

```diff
-                         return rt ? xf(tt) : `x ${Math.round(tt.centreX)}, z ${Math.round(tt.centreZ)}`
+                         return fZ ? Nz(ZZ) : `x ${Math.round(ZZ.centreX)}, z ${Math.round(ZZ.centreZ)}`
```

#### 2037. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21744` → after: `L21702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21702) · [Before (L21744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21744)

```diff
-                         return rt === Bt ? `${rt}` : `${rt} to ${Bt}`
+                         return fZ === QZ ? `${fZ}` : `${fZ} to ${QZ}`
```

#### 2038. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21746` → after: `L21704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21704) · [Before (L21746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21746)

```diff
-                       return `x ${kt(Bt.map((tt=>Math.round(tt.centreX))))}, z ${kt(Bt.map((tt=>Math.round(tt.centreZ))))}`
+                       return `x ${aZ(QZ.map((ZZ=>Math.round(ZZ.centreX))))}, z ${aZ(QZ.map((ZZ=>Math.round(ZZ.centreZ))))}`
```

#### 2039. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21755` → after: `L21713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21713) · [Before (L21755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21755)

```diff
-                       }, Nt = rt.reduce(((tt, rt) => St(rt) < St(tt) ? rt : tt));
+                       }, GZ = fZ.reduce(((ZZ, fZ) => sZ(fZ) < sZ(ZZ) ? fZ : ZZ));
```

#### 2040. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21767` → after: `L21725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21725) · [Before (L21767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21767)

```diff
-                           for (const kt of rt) null !== kt.event && kt.words.includes(tt) && Bt.set(`${kt.category}\n${cs(kt.event)}`, tt)
+                           for (const aZ of fZ) null !== aZ.event && aZ.words.includes(ZZ) && QZ.set(`${aZ.category}\n${Mi(aZ.event)}`, ZZ)
```

#### 2041. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21771` → after: `L21729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21729) · [Before (L21771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21771)

```diff
-                     const as = /^\s*,?\s*\(?\s*where\s+([^.;!?()\n]*)/i;
+                     const Hi = /^\s*,?\s*\(?\s*where\s+([^.;!?()\n]*)/i;
```

#### 2042. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21807` → after: `L21765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21765) · [Before (L21807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21807)

```diff
-                         const dt = 0 === rt.length ? Yt : function(tt, rt, Bt, kt) {
+                         const gZ = 0 === fZ.length ? rZ : function(ZZ, fZ, QZ, aZ) {
```

#### 2043. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21847` → after: `L21805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21805) · [Before (L21847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21847)

```diff
-                                       Lt = tt.slice(0, Zt) + ht.slice(null !== (Ut = null === gt || void 0 === gt ? void 0 : gt[0].length) && void 0 !== Ut ? Ut : 0);
+                                       yZ = ZZ.slice(0, oZ) + bZ.slice(null !== (KZ = null === pZ || void 0 === pZ ? void 0 : pZ[0].length) && void 0 !== KZ ? KZ : 0);
```

#### 2044. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21852` → after: `L21810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21810) · [Before (L21852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21852)

```diff
-                                         Yt = null === gt || Bt ? "" : St ? null !== (Mt = gt[1]) && void 0 !== Mt ? Mt : "" : `${null!==(it=gt[1])&&void 0!==it?it:""}, where ${rt.clusterShare}% of \`${rt.event}\` events happen`;
+                                         rZ = null === pZ || QZ ? "" : sZ ? null !== (vZ = pZ[1]) && void 0 !== vZ ? vZ : "" : `${null!==(uZ=pZ[1])&&void 0!==uZ?uZ:""}, where ${fZ.clusterShare}% of \`${fZ.event}\` events happen`;
```

#### 2045. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21864-L21865` → after: `L21822-L21823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21822-L21823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21822-L21823) · [Before (L21864-L21865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21864-L21865)

```diff
-                                     jt = null !== (Lt = null === Ot || void 0 === Ot ? void 0 : Ot[1]) && void 0 !== Lt ? Lt : null === (Yt = fs.exec(wt)) || void 0 === Yt ? void 0 : Yt[1],
-                                     Pt = null !== (Dt = null === (dt = as.exec(ht.slice(null !== (xt = null === Ot || void 0 === Ot ? void 0 : Ot[0].length) && void 0 !== xt ? xt : 0))) || void 0 === dt ? void 0 : dt[1]) && void 0 !== Dt ? Dt : "",
+                                     WZ = null !== (yZ = null === AZ || void 0 === AZ ? void 0 : AZ[1]) && void 0 !== yZ ? yZ : null === (rZ = ni.exec(cZ)) || void 0 === rZ ? void 0 : rZ[1],
+                                     SZ = null !== (NZ = null === (gZ = Hi.exec(bZ.slice(null !== (IZ = null === AZ || void 0 === AZ ? void 0 : AZ[0].length) && void 0 !== IZ ? IZ : 0))) || void 0 === gZ ? void 0 : gZ[1]) && void 0 !== NZ ? NZ : "",
```

#### 2046. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21870` → after: `L21828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21828) · [Before (L21870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21870)

```diff
-                                       return Cs(tt, Zt, Xt + (null !== (rt = null === Ot || void 0 === Ot ? void 0 : Ot[0].length) && void 0 !== rt ? rt : 0), ct, kt)
+                                       return Ui(ZZ, oZ, nZ + (null !== (fZ = null === AZ || void 0 === AZ ? void 0 : AZ[0].length) && void 0 !== fZ ? fZ : 0), LZ, aZ)
```

#### 2047. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21904` → after: `L21862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21862) · [Before (L21904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21904)

```diff
-                                     to: ` at ${ys(gt,!1)}`,
+                                     to: ` at ${Ei(pZ,!1)}`,
```

#### 2048. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21980` → after: `L21938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21938) · [Before (L21980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21980)

```diff
-                             return null === rt ? null : "-" === tt.text ? -rt : rt
+                             return null === fZ ? null : "-" === ZZ.text ? -fZ : fZ
```

#### 2049. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L21996` → after: `L21954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21954) · [Before (L21996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L21996)

```diff
-                             tt = rt ? tt / Nt : tt * Nt
+                             ZZ = fZ ? ZZ / GZ : ZZ * GZ
```

#### 2050. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22007` → after: `L21965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21965) · [Before (L22007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22007)

```diff
-                             tt = rt ? tt - St : tt + St
+                             ZZ = fZ ? ZZ - sZ : ZZ + sZ
```

#### 2051. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22012` → after: `L21970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21970) · [Before (L22012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22012)

```diff
-                       return null !== Lt && Bt === rt.length && Number.isFinite(Lt) ? Lt : null
+                       return null !== yZ && QZ === fZ.length && Number.isFinite(yZ) ? yZ : null
```

#### 2052. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22018` → after: `L21976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21976) · [Before (L22018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22018)

```diff
-                     const As = `\\b(${LD})\\b`,
+                     const Yi = `\\b(${CN})\\b`,
```

#### 2053. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22020-L22021` → after: `L21978-L21979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21978-L21979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21978-L21979) · [Before (L22020-L22021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22020-L22021)

```diff
-                       zs = new RegExp(`${As}${`((?:(?!\\b(?:${LD})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${qs}\\s+to\\s+|${qs}\\s*(?:\u2192|->)\\s*)${qs}`, "gi"),
-                       ls = new RegExp(`${As}[*_]*\\s+${qs}\\s+to\\s+${qs}`, "gi"),
+                       Fi = new RegExp(`${Yi}${`((?:(?!\\b(?:${CN})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${Oi}\\s+to\\s+|${Oi}\\s*(?:\u2192|->)\\s*)${Oi}`, "gi"),
+                       Ti = new RegExp(`${Yi}[*_]*\\s+${Oi}\\s+to\\s+${Oi}`, "gi"),
```

#### 2054. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22038` → after: `L21996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21996) · [Before (L22038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22038)

```diff
-                         if ((null !== (rt = tt.slice(0, Yt).match(/`/g)) && void 0 !== rt ? rt : []).length % 2 === 1) return Lt;
+                         if ((null !== (fZ = ZZ.slice(0, rZ).match(/`/g)) && void 0 !== fZ ? fZ : []).length % 2 === 1) return yZ;
```

#### 2055. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22040` → after: `L21998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R21998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L21998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L21998) · [Before (L22040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22040)

```diff
-                         return null === dt || dt === Lt ? Lt : (kt++, dt)
+                         return null === gZ || gZ === yZ ? yZ : (aZ++, gZ)
```

#### 2056. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22061` → after: `L22019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22019) · [Before (L22061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22061)

```diff
-                         for (const kt of null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.constants) && void 0 !== Bt ? Bt : []) {
+                         for (const aZ of null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.constants) && void 0 !== QZ ? QZ : []) {
```

#### 2057. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22074` → after: `L22032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22032) · [Before (L22074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22074)

```diff
-                             const [Bt, kt, St, Nt, gt, Lt] = tt, Yt = null !== Nt && void 0 !== Nt ? Nt : gt;
+                             const [QZ, aZ, sZ, GZ, pZ, yZ] = ZZ, rZ = null !== GZ && void 0 !== GZ ? GZ : pZ;
```

#### 2058. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22086` → after: `L22044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22044) · [Before (L22086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22086)

```diff
-                               Dt = es.test(Yt) ? null !== (kt = Bt.get(Yt)) && void 0 !== kt ? kt : null : Ts(gt),
+                               NZ = mi.test(rZ) ? null !== (aZ = QZ.get(rZ)) && void 0 !== aZ ? aZ : null : Vi(pZ),
```

#### 2059. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22093` → after: `L22051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22051) · [Before (L22093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22093)

```diff
-                         markdown: 0 === St ? tt : Nt.join("\n"),
+                         markdown: 0 === sZ ? ZZ : GZ.join("\n"),
```

#### 2060. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22109` → after: `L22067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22067) · [Before (L22109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22109)

```diff
-                         return BC(tt) && (null !== (rt = tt.match(/\p{L}/gu)) && void 0 !== rt ? rt : []).length >= 4
+                         return aH(ZZ) && (null !== (fZ = ZZ.match(/\p{L}/gu)) && void 0 !== fZ ? fZ : []).length >= 4
```

#### 2061. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22115` → after: `L22073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22073) · [Before (L22115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22115)

```diff
-                           return tt.length < tC ? null : `${tt.replace(/\.+$/,"")}\u2026`
+                           return ZZ.length < fH ? null : `${ZZ.replace(/\.+$/,"")}\u2026`
```

#### 2062. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22120` → after: `L22078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22078) · [Before (L22120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22120)

```diff
-                         return `${(St>Rs/2?kt.slice(0,St):kt).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                         return `${(sZ>Bi/2?aZ.slice(0,sZ):aZ).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2063. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22123` → after: `L22081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22081) · [Before (L22123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22123)

```diff
-                         words: `"${rt}"`,
+                         words: `"${fZ}"`,
```

#### 2064. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22141` → after: `L22099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22099) · [Before (L22141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22141)

```diff
-                           return null !== (rt = tt.messages) && void 0 !== rt ? rt : tt.playerText.map((tt => ({
+                           return null !== (fZ = ZZ.messages) && void 0 !== fZ ? fZ : ZZ.playerText.map((ZZ => ({
```

#### 2065. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22165` → after: `L22123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22123) · [Before (L22165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22165)

```diff
-                       const St = SC(null !== (rt = tt.messages) && void 0 !== rt ? rt : [], (tt => {
+                       const sZ = GH(null !== (fZ = ZZ.messages) && void 0 !== fZ ? fZ : [], (ZZ => {
```

#### 2066. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22169` → after: `L22127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22127) · [Before (L22169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22169)

```diff
-                         return "onPlayerJoin" === (0, ax.h)(rt)
+                         return "onPlayerJoin" === (0, PI.d)(fZ)
```

#### 2067. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22176` → after: `L22134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22134) · [Before (L22176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22176)

```diff
-                       const Bt = SC(null !== (rt = tt.messages) && void 0 !== rt ? rt : [], (tt => {
+                       const QZ = GH(null !== (fZ = ZZ.messages) && void 0 !== fZ ? fZ : [], (ZZ => {
```

#### 2068. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22181` → after: `L22139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22139) · [Before (L22181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22181)

```diff
-                         return "onPlayerJoin" !== (0, ax.h)(Bt) && /\b(?:you win|won(?!['\u2019]t)|wins|winner|victory|you finished|beat|escaped|survived)\b/i.test(rt)
+                         return "onPlayerJoin" !== (0, PI.d)(QZ) && /\b(?:you win|won(?!['\u2019]t)|wins|winner|victory|you finished|beat|escaped|survived)\b/i.test(fZ)
```

#### 2069. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22189` → after: `L22147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22147) · [Before (L22189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22189)

```diff
-                       const Bt = SC(null !== (rt = tt.messages) && void 0 !== rt ? rt : [], (tt => {
+                       const QZ = GH(null !== (fZ = ZZ.messages) && void 0 !== fZ ? fZ : [], (ZZ => {
```

#### 2070. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22194` → after: `L22152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22152) · [Before (L22194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22194)

```diff
-                         return LC.test((0, ax.h)(Bt)) || /\b(?:got you|you died|eliminated)\b/i.test(rt)
+                         return rH.test((0, PI.d)(QZ)) || /\b(?:got you|you died|eliminated)\b/i.test(fZ)
```

#### 2071. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22206` → after: `L22164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22164) · [Before (L22206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22206)

```diff
-                             values: (null !== (rt = tt[2]) && void 0 !== rt ? rt : "").split(/,\s*/).filter((tt => "" !== tt.trim()))
+                             values: (null !== (fZ = ZZ[2]) && void 0 !== fZ ? fZ : "").split(/,\s*/).filter((ZZ => "" !== ZZ.trim()))
```

#### 2072. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22210` → after: `L22168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22168) · [Before (L22210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22210)

```diff
-                       return Bt.length > 0 ? Bt : tt.events
+                       return QZ.length > 0 ? QZ : ZZ.events
```

#### 2073. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22229` → after: `L22187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22187) · [Before (L22229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22229)

```diff
-                           return 0 === Bt.length ? null : Bt.length < tt.length ? `${Bt.join(", ")}, \u2026` : Bt.join(", ")
+                           return 0 === QZ.length ? null : QZ.length < ZZ.length ? `${QZ.join(", ")}, \u2026` : QZ.join(", ")
```

#### 2074. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22232` → after: `L22190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22190) · [Before (L22232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22232)

```diff
-                         words: `(${kt})`,
+                         words: `(${aZ})`,
```

#### 2075. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22259` → after: `L22217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22217) · [Before (L22259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22259)

```diff
-                         words: `${kt.replace(/(^|\s)([a-z])/g,((tt,rt,Bt)=>rt+Bt.toUpperCase()))}${/\bboss$/.test(kt)?"":" boss"}`,
+                         words: `${aZ.replace(/(^|\s)([a-z])/g,((ZZ,fZ,QZ)=>fZ+QZ.toUpperCase()))}${/\bboss$/.test(aZ)?"":" boss"}`,
```

#### 2076. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22268` → after: `L22226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22226) · [Before (L22268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22268)

```diff
-                       fC = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${WC}?|(?:ROUND|MATCH|GAME)${WC}|TIME_?LIMIT${WC}?)$`),
+                       hH = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${zH}?|(?:ROUND|MATCH|GAME)${zH}|TIME_?LIMIT${zH}?)$`),
```

#### 2077. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22277` → after: `L22235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22235) · [Before (L22277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22277)

```diff
-                         Nt = /MS\b|MILLI/.test(St) || /\*\s*1000\b/.test(rt) ? kt / 1e3 : /SEC/.test(St) ? kt : /MIN/.test(St) ? 60 * kt : null;
+                         GZ = /MS\b|MILLI/.test(sZ) || /\*\s*1000\b/.test(fZ) ? aZ / 1e3 : /SEC/.test(sZ) ? aZ : /MIN/.test(sZ) ? 60 * aZ : null;
```

#### 2078. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22279` → after: `L22237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22237) · [Before (L22279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22279)

```diff
-                       if (Nt < 60) return `${Nt} second${1===Nt?"":"s"}`;
+                       if (GZ < 60) return `${GZ} second${1===GZ?"":"s"}`;
```

#### 2079. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22281` → after: `L22239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22239) · [Before (L22281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22281)

```diff
-                       return Number.isInteger(2 * gt) ? `${gt} minute${1===gt?"":"s"}` : null
+                       return Number.isInteger(2 * pZ) ? `${pZ} minute${1===pZ?"":"s"}` : null
```

#### 2080. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22299` → after: `L22257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22257) · [Before (L22299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22299)

```diff
-                         words: `\`${kt} = ${St}\``,
+                         words: `\`${aZ} = ${sZ}\``,
```

#### 2081. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22343-L22344` → after: `L22301-L22302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22301-L22302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22301-L22302) · [Before (L22343-L22344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22343-L22344)

```diff
-                           nt = `${xt?"Your":"your"} ${Dt} ${Bt.words}`
-                         } else if ("boss" === rt) nt = `${Yt} ${Dt}${Bt.words}`;
+                           CZ = `${IZ?"Your":"your"} ${NZ} ${QZ.words}`
+                         } else if ("boss" === fZ) CZ = `${rZ} ${NZ}${QZ.words}`;
```

#### 2082. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22347` → after: `L22305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22305) · [Before (L22347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22347)

```diff
-                           const rt = null !== (St = Bt.length) && void 0 !== St ? St : null,
+                           const fZ = null !== (sZ = QZ.length) && void 0 !== sZ ? sZ : null,
```

#### 2083. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22349-L22352` → after: `L22307-L22310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22307-L22310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22307-L22310) · [Before (L22349-L22352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22349-L22352)

```diff
-                             Nt = null !== kt && (0, zN.d)(tt, new RegExp(`${kt.replace(".","\\.")}(?![\\d.])`), (0, zN.l)("\\d.")).length > 0;
-                           nt = `${Yt} ${Dt} (${null===rt||Nt?Bt.words:`${Bt.words.slice(0,-1)} // ${rt}\``})`
-                         } else nt = `${xt?"Your":"your"} ${Dt} (${Bt.words})`;
-                         return `${tt.slice(0,gt)}${nt}${tt.slice(Lt)}`
+                             GZ = null !== aZ && (0, RG.h)(ZZ, new RegExp(`${aZ.replace(".","\\.")}(?![\\d.])`), (0, RG.k)("\\d.")).length > 0;
+                           CZ = `${rZ} ${NZ} (${null===fZ||GZ?QZ.words:`${QZ.words.slice(0,-1)} // ${fZ}\``})`
+                         } else CZ = `${IZ?"Your":"your"} ${NZ} (${QZ.words})`;
+                         return `${ZZ.slice(0,pZ)}${CZ}${ZZ.slice(yZ)}`
```

#### 2084. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22424` → after: `L22382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22382) · [Before (L22424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22424)

```diff
-                       return tt.length > bC ? `${(0,qN.n)(tt,bC-1).trimEnd()}\u2026` : tt
+                       return ZZ.length > MH ? `${(0,TG.i)(ZZ,MH-1).trimEnd()}\u2026` : ZZ
```

#### 2085. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22429-L22430` → after: `L22387-L22388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22387-L22388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22387-L22388) · [Before (L22429-L22430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22429-L22430)

```diff
-                       const Nt = null !== (Bt = tt.messages) && void 0 !== Bt ? Bt : [],
-                         gt = Nt.find((tt => "onPlayerJoin" === (0, ax.h)(tt.where))),
+                       const GZ = null !== (QZ = ZZ.messages) && void 0 !== QZ ? QZ : [],
+                         pZ = GZ.find((ZZ => "onPlayerJoin" === (0, PI.d)(ZZ.where))),
```

#### 2086. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22433` → after: `L22391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22391) · [Before (L22433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22433)

```diff
-                           return void 0 === tt ? null : null !== (rt = null === (Bt = /\bapi\.(\w+)/.exec(tt)) || void 0 === Bt ? void 0 : Bt[1]) && void 0 !== rt ? rt : null
+                           return void 0 === ZZ ? null : null !== (fZ = null === (QZ = /\bapi\.(\w+)/.exec(ZZ)) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : null
```

#### 2087. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22435` → after: `L22393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22393) · [Before (L22435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22435)

```diff
-                       return null !== (kt = null !== (St = Lt.find((tt => /\bwelcome\b/i.test(tt.text)))) && void 0 !== St ? St : Lt[0]) && void 0 !== kt ? kt : null
+                       return null !== (aZ = null !== (sZ = yZ.find((ZZ => /\bwelcome\b/i.test(ZZ.text)))) && void 0 !== sZ ? sZ : yZ[0]) && void 0 !== aZ ? aZ : null
```

#### 2088. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22463` → after: `L22421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22421) · [Before (L22463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22463)

```diff
-                           Lt = null === gt ? rt : rt.slice(gt[0].length);
+                           yZ = null === pZ ? fZ : fZ.slice(pZ[0].length);
```

#### 2089. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22465` → after: `L22423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22423) · [Before (L22465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22465)

```diff
-                           AC.test(Lt) || !kt.isAddStep(Lt) ? Nt.push(rt) : St || (Nt.push(`${gt[1]}${kt.change}`), St = !0);
+                           YH.test(yZ) || !aZ.isAddStep(yZ) ? GZ.push(fZ) : sZ || (GZ.push(`${pZ[1]}${aZ.change}`), sZ = !0);
```

#### 2090. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22468` → after: `L22426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22426) · [Before (L22468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22468)

```diff
-                         const Yt = (0, zN.r)(Lt, /\s+(?=[A-Z`"])/g, (0, zN.p)(".!?")).flatMap((tt => !kt.isAddSentence(tt) || AC.test(tt) ? [tt] : St ? [] : (St = !0, [kt.change])));
+                         const rZ = (0, RG.t)(yZ, /\s+(?=[A-Z`"])/g, (0, RG.q)(".!?")).flatMap((ZZ => !aZ.isAddSentence(ZZ) || YH.test(ZZ) ? [ZZ] : sZ ? [] : (sZ = !0, [aZ.change])));
```

#### 2091. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22480` → after: `L22438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22438) · [Before (L22480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22480)

```diff
-                       Nt[Dt] = `${NW.exec(Nt[Dt])[1]}replace the line \`${kt.replacedLine}\``;
+                       GZ[NZ] = `${aq.exec(GZ[NZ])[1]}replace the line \`${aZ.replacedLine}\``;
```

#### 2092. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22490-L22491` → after: `L22448-L22449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22448-L22449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22448-L22449) · [Before (L22490-L22491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22490-L22491)

```diff
-                           const Lt = (null !== (Bt = dt.get(St)) && void 0 !== Bt ? Bt : 0) + 1;
-                           return dt.set(St, Lt), `${kt[1]}${Lt}${kt[3]}${tt.slice(kt[0].length)}`
+                           const yZ = (null !== (QZ = gZ.get(sZ)) && void 0 !== QZ ? QZ : 0) + 1;
+                           return gZ.set(sZ, yZ), `${aZ[1]}${yZ}${aZ[3]}${ZZ.slice(aZ[0].length)}`
```

#### 2093. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22515-L22517` → after: `L22473-L22475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22473-L22475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22473-L22475) · [Before (L22515-L22517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22515-L22517)

```diff
-                       IC = new RegExp(`^,?\\s*(?:that|which)\\s+(${vC})(?:s|es)?\\b\\s*`, "i"),
-                       GC = new RegExp(`^,?\\s*(${vC.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
-                       RC = new RegExp(`^,?\\s*to\\s+(${vC})\\b\\s*`, "i");
+                       wH = new RegExp(`^,?\\s*(?:that|which)\\s+(${xH})(?:s|es)?\\b\\s*`, "i"),
+                       jH = new RegExp(`^,?\\s*(${xH.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
+                       BH = new RegExp(`^,?\\s*to\\s+(${xH})\\b\\s*`, "i");
```

#### 2094. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22531` → after: `L22489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22489) · [Before (L22531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22531)

```diff
-                           St = null !== (Bt = HC[kt]) && void 0 !== Bt ? Bt : HC[`${kt}e`];
+                           sZ = null !== (QZ = lH[aZ]) && void 0 !== QZ ? QZ : lH[`${aZ}e`];
```

#### 2095. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22564` → after: `L22522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22522) · [Before (L22564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22564)

```diff
-                         Lt = null !== (rt = null === (Bt = mC.exec(gt)) || void 0 === Bt ? void 0 : Bt[0]) && void 0 !== rt ? rt : "",
+                         yZ = null !== (fZ = null === (QZ = XH.exec(pZ)) || void 0 === QZ ? void 0 : QZ[0]) && void 0 !== fZ ? fZ : "",
```

#### 2096. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22566` → after: `L22524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22524) · [Before (L22566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22566)

```diff
-                         Dt = null !== (kt = null === (St = yC.exec(Yt)) || void 0 === St ? void 0 : St[0]) && void 0 !== kt ? kt : "";
+                         NZ = null !== (aZ = null === (sZ = dH.exec(rZ)) || void 0 === sZ ? void 0 : sZ[0]) && void 0 !== aZ ? aZ : "";
```

#### 2097. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22568` → after: `L22526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22526) · [Before (L22568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22568)

```diff
-                         head: `${Nt[0]}${Lt}`,
+                         head: `${GZ[0]}${yZ}`,
```

#### 2098. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22579` → after: `L22537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22537) · [Before (L22579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22579)

```diff
-                       if (null === Nt || oC.test(null !== (Bt = Nt[1]) && void 0 !== Bt ? Bt : "")) return null;
+                       if (null === GZ || RH.test(null !== (QZ = GZ[1]) && void 0 !== QZ ? QZ : "")) return null;
```

#### 2099. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22583` → after: `L22541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22541) · [Before (L22583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22583)

```diff
-                       gt = gt.slice(null !== (kt = null === Lt || void 0 === Lt ? void 0 : Lt[0].length) && void 0 !== kt ? kt : 0);
+                       pZ = pZ.slice(null !== (aZ = null === yZ || void 0 === yZ ? void 0 : yZ[0].length) && void 0 !== aZ ? aZ : 0);
```

#### 2100. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22586-L22589` → after: `L22544-L22547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22544-L22547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22544-L22547) · [Before (L22586-L22589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22586-L22589)

```diff
-                       if (null === Yt) return /\bwelcome\b/i.test(null !== (Dt = Nt[1]) && void 0 !== Dt ? Dt : "") ? "drop" : null;
-                       const dt = "onPlayerJoin" === (0, ax.h)(rt.where) ? St.joinStep : "",
-                         xt = `change your welcome message ("${aC(rt.text)}") so it also ${Yt.verb} ${Yt.after}`;
-                       return `${St.head}${dt}${""===dt&&/^[A-Z]/.test(St.text)?`C${xt.slice(1)}`:xt}`
+                       if (null === rZ) return /\bwelcome\b/i.test(null !== (NZ = GZ[1]) && void 0 !== NZ ? NZ : "") ? "drop" : null;
+                       const gZ = "onPlayerJoin" === (0, PI.d)(fZ.where) ? sZ.joinStep : "",
+                         IZ = `change your welcome message ("${iH(fZ.text)}") so it also ${rZ.verb} ${rZ.after}`;
+                       return `${sZ.head}${gZ}${""===gZ&&/^[A-Z]/.test(sZ.text)?`C${IZ.slice(1)}`:IZ}`
```

#### 2101. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22606` → after: `L22564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22564) · [Before (L22606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22606)

```diff
-                       const Yt = (null !== (kt = null !== (St = null !== (Nt = Lt[1]) && void 0 !== Nt ? Nt : Lt[2]) && void 0 !== St ? St : Lt[3]) && void 0 !== kt ? kt : Lt[4]).trim(),
+                       const rZ = (null !== (aZ = null !== (sZ = null !== (GZ = yZ[1]) && void 0 !== GZ ? GZ : yZ[2]) && void 0 !== sZ ? sZ : yZ[3]) && void 0 !== aZ ? aZ : yZ[4]).trim(),
```

#### 2102. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22617` → after: `L22575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22575) · [Before (L22617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22617)

```diff
-                       return null === xt ? "drop" : `${gt.head}Your shop already has "${Yt}": make it ${gV[xt[1].toLowerCase()]}${dt.slice(xt[0].length)}`
+                       return null === IZ ? "drop" : `${pZ.head}Your shop already has "${rZ}": make it ${yP[IZ[1].toLowerCase()]}${gZ.slice(IZ[0].length)}`
```

#### 2103. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22628-L22629` → after: `L22586-L22587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22586-L22587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22586-L22587) · [Before (L22628-L22629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22628-L22629)

```diff
-                       const Yt = FC(null !== (Bt = null !== (kt = null !== (St = Lt[1]) && void 0 !== St ? St : Lt[2]) && void 0 !== kt ? kt : Lt[3]) && void 0 !== Bt ? Bt : Lt[4]),
-                         Dt = (null !== (Nt = rt.calls) && void 0 !== Nt ? Nt : []).flatMap((tt => {
+                       const rZ = EH(null !== (QZ = null !== (aZ = null !== (sZ = yZ[1]) && void 0 !== sZ ? sZ : yZ[2]) && void 0 !== aZ ? aZ : yZ[3]) && void 0 !== QZ ? QZ : yZ[4]),
+                         NZ = (null !== (GZ = fZ.calls) && void 0 !== GZ ? GZ : []).flatMap((ZZ => {
```

#### 2104. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22631` → after: `L22589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22589) · [Before (L22631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22631)

```diff
-                           return "giveItem" === tt.name && FC(null !== (rt = tt.strings[0]) && void 0 !== rt ? rt : "") === Yt ? [(0, ax.h)(tt.where)] : []
+                           return "giveItem" === ZZ.name && EH(null !== (fZ = ZZ.strings[0]) && void 0 !== fZ ? fZ : "") === rZ ? [(0, PI.d)(ZZ.where)] : []
```

#### 2105. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22638` → after: `L22596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22596) · [Before (L22638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22638)

```diff
-                       return Dt.length > 0 && (0 === dt.size ? !xt : [...dt].every((tt => Dt.includes(tt))))
+                       return NZ.length > 0 && (0 === gZ.size ? !IZ : [...gZ].every((ZZ => NZ.includes(ZZ))))
```

#### 2106. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22647` → after: `L22605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22605) · [Before (L22647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22647)

```diff
-                       const Lt = (null !== (Bt = rt.calls) && void 0 !== Bt ? Bt : []).filter((tt => tt.strings.some((tt => /leaderboard/i.test(tt)))));
+                       const yZ = (null !== (QZ = fZ.calls) && void 0 !== QZ ? QZ : []).filter((ZZ => ZZ.strings.some((ZZ => /leaderboard/i.test(ZZ)))));
```

#### 2107. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22651-L22652` → after: `L22609-L22610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22609-L22610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22609-L22610) · [Before (L22651-L22652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22651-L22652)

```diff
-                         return /\bkills?\s*:/i.test(null !== (rt = tt.line) && void 0 !== rt ? rt : "")
-                       })) || (null !== (Yt = rt.messages) && void 0 !== Yt ? Yt : []).some((tt => {
+                         return /\bkills?\s*:/i.test(null !== (fZ = ZZ.line) && void 0 !== fZ ? fZ : "")
+                       })) || (null !== (rZ = fZ.messages) && void 0 !== rZ ? rZ : []).some((ZZ => {
```

#### 2108. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22661` → after: `L22619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22619) · [Before (L22661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22661)

```diff
-                         return (null !== (rt = tt.line) && void 0 !== rt ? rt : "").toLowerCase().includes(Dt)
+                         return (null !== (fZ = ZZ.line) && void 0 !== fZ ? fZ : "").toLowerCase().includes(NZ)
```

#### 2109. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22668` → after: `L22626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22626) · [Before (L22668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22668)

```diff
-                       if (null === rt || void 0 === rt || tt.length > qN.t) return {
+                       if (null === fZ || void 0 === fZ || ZZ.length > TG.p) return {
```

#### 2110. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22687-L22688` → after: `L22645-L22646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22645-L22646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22645-L22646) · [Before (L22687-L22688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22687-L22688)

```diff
-                           const dt = (0, ZQ.u)(Lt[0], Yt[0].length),
-                             xt = null === dt ? null : (0, ZQ.o)(Lt[0], Yt[0].length),
+                           const gZ = (0, nJ.t)(yZ[0], rZ[0].length),
+                             IZ = null === gZ ? null : (0, nJ.m)(yZ[0], rZ[0].length),
```

#### 2111. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22690` → after: `L22648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22648) · [Before (L22690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22690)

```diff
-                             Ut = null !== dt && /^\s*;?\s*(?:\/\/.*)?$/.test(nt) ? (0, ZQ.d)(dt[Dt], new Map) : null,
+                             KZ = null !== gZ && /^\s*;?\s*(?:\/\/.*)?$/.test(CZ) ? (0, nJ.e)(gZ[NZ], new Map) : null,
```

#### 2112. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22694` → after: `L22652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22652) · [Before (L22694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22694)

```diff
-                           if ((0, ZQ.b)(Mt, it.text)) return null;
+                           if ((0, nJ.c)(vZ, uZ.text)) return null;
```

#### 2113. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22698` → after: `L22656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22656) · [Before (L22698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22698)

```diff
-                             Zt = TC.test(`${Wt}\n${ft}`) || "" !== Kt && Kt === JC(it.text),
+                             oZ = kH.test(`${qZ}\n${zZ}`) || "" !== hZ && hZ === DH(uZ.text),
```

#### 2114. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22701-L22702` → after: `L22659-L22660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22659-L22660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22659-L22660) · [Before (L22701-L22702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22701-L22702)

```diff
-                           const Qt = Zt ? Mt.trim() : /[.!?]$/.test(it.text.trim()) ? `${it.text.trim()} ${Xt}` : `${it.text.trim()}. ${Xt}`,
-                             wt = "onPlayerJoin" === (0, ax.h)(it.where),
+                           const JZ = oZ ? vZ.trim() : /[.!?]$/.test(uZ.text.trim()) ? `${uZ.text.trim()} ${nZ}` : `${uZ.text.trim()}. ${nZ}`,
+                             cZ = "onPlayerJoin" === (0, PI.d)(uZ.where),
```

#### 2115. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22705-L22706` → after: `L22663-L22664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22663-L22664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22663-L22664) · [Before (L22705-L22706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22705-L22706)

```diff
-                             jt = `${it.line.slice(0,ht.start)}${(0,qN.W)(Qt,ht.quote)}${it.line.slice(ht.end)}`,
-                             Pt = `Change your welcome message ("${aC(it.text)}") to "${Qt}".`,
+                             WZ = `${uZ.line.slice(0,bZ.start)}${(0,TG.Q)(JZ,bZ.quote)}${uZ.line.slice(bZ.end)}`,
+                             SZ = `Change your welcome message ("${iH(uZ.text)}") to "${JZ}".`,
```

#### 2116. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22714` → after: `L22672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22672) · [Before (L22714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22714)

```diff
-                             newCode: [`${Ot}${jt}`],
+                             newCode: [`${AZ}${WZ}`],
```

#### 2117. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22737` → after: `L22695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22695) · [Before (L22737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22737)

```diff
-                         if (DY.test(tt) && (nt = !nt), !nt && /^##\s/.test(tt) && (dt = Kt, xt = /track|measure/i.test(tt)), null !== Lt && Kt === Lt.start) Dt.set(dt, (null !== (it = Dt.get(dt)) && void 0 !== it ? it : 0) + 1);
+                         if (vr.test(ZZ) && (CZ = !CZ), !CZ && /^##\s/.test(ZZ) && (gZ = hZ, IZ = /track|measure/i.test(ZZ)), null !== yZ && hZ === yZ.start) NZ.set(gZ, (null !== (uZ = NZ.get(gZ)) && void 0 !== uZ ? uZ : 0) + 1);
```

#### 2118. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22743` → after: `L22701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22701) · [Before (L22743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22743)

```diff
-                         if (Dt.set(dt, (null !== (Ut = Dt.get(dt)) && void 0 !== Ut ? Ut : 0) + 1), null !== Lt && Kt > Lt.start && Kt < Lt.end && /^\s*\d+[.)]/.test(tt)) {
+                         if (NZ.set(gZ, (null !== (KZ = NZ.get(gZ)) && void 0 !== KZ ? KZ : 0) + 1), null !== yZ && hZ > yZ.start && hZ < yZ.end && /^\s*\d+[.)]/.test(ZZ)) {
```

#### 2119. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22750-L22751` → after: `L22708-L22709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22708-L22709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22708-L22709) · [Before (L22750-L22751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22750-L22751)

```diff
-                           Zt = null !== (Mt = null !== Nt && void 0 !== Nt ? Nt : Wt) && void 0 !== Mt ? Mt : null === ft ? null : "drop",
-                           Xt = null !== Nt ? "drop" === Nt ? "welcomeDropped" : "welcomeIdea" : null !== Wt ? "drop" === Wt ? "shopDropped" : "shopItem" : null !== ft && void 0 !== ft ? ft : "givenDropped";
+                           oZ = null !== (vZ = null !== GZ && void 0 !== GZ ? GZ : qZ) && void 0 !== vZ ? vZ : null === zZ ? null : "drop",
+                           nZ = null !== GZ ? "drop" === GZ ? "welcomeDropped" : "welcomeIdea" : null !== qZ ? "drop" === qZ ? "shopDropped" : "shopItem" : null !== zZ && void 0 !== zZ ? zZ : "givenDropped";
```

#### 2120. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22763` → after: `L22721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22721) · [Before (L22763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22763)

```diff
-                         if ("drop" === Kt.to) Wt.set(Kt.section, (null !== (ft = Wt.get(Kt.section)) && void 0 !== ft ? ft : 0) + 1)
+                         if ("drop" === hZ.to) qZ.set(hZ.section, (null !== (zZ = qZ.get(hZ.section)) && void 0 !== zZ ? zZ : 0) + 1)
```

#### 2121. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22815-L22816` → after: `L22773-L22774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22773-L22774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22773-L22774) · [Before (L22815-L22816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22815-L22816)

```diff
-                       const Bt = (0, qN.i)(rt);
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Bt}(?![\\p{L}\\p{N}])`, "iu").test(tt)
+                       const QZ = (0, TG.e)(fZ);
+                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${QZ}(?![\\p{L}\\p{N}])`, "iu").test(ZZ)
```

#### 2122. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22829-L22830` → after: `L22787-L22788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22787-L22788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22787-L22788) · [Before (L22829-L22830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22829-L22830)

```diff
-                           for (const [gt] of(0, zN.d)(tt, /\/[a-z][\w-]*/gi, (0, zN.l)("\\w/"))) kt.push(gt);
-                         const St = (null !== (Bt = rt.calls) && void 0 !== Bt ? Bt : []).flatMap((tt => /^createShopItem/.test(tt.name) && void 0 !== tt.strings[0] ? [tt.strings[0]] : [])),
+                           for (const [pZ] of(0, RG.h)(ZZ, /\/[a-z][\w-]*/gi, (0, RG.k)("\\w/"))) aZ.push(pZ);
+                         const sZ = (null !== (QZ = fZ.calls) && void 0 !== QZ ? QZ : []).flatMap((ZZ => /^createShopItem/.test(ZZ.name) && void 0 !== ZZ.strings[0] ? [ZZ.strings[0]] : [])),
```

#### 2123. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22844` → after: `L22802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22802) · [Before (L22844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22844)

```diff
-                       return tt.length > KV ? `${tt.slice(0,KV-1).trimEnd()}\u2026` : tt
+                       return ZZ.length > oP ? `${ZZ.slice(0,oP-1).trimEnd()}\u2026` : ZZ
```

#### 2124. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22848` → after: `L22806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22806) · [Before (L22848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22848)

```diff
-                       return /[.!?]$/.test(tt.trim()) ? tt.trim() : `${tt.trim()}.`
+                       return /[.!?]$/.test(ZZ.trim()) ? ZZ.trim() : `${ZZ.trim()}.`
```

#### 2125. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22861-L22863` → after: `L22819-L22821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22819-L22821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22819-L22821) · [Before (L22861-L22863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22861-L22863)

```diff
-                             gt = Nt[1][0] === Nt[1][0].toUpperCase() ? `${kt[0].toUpperCase()}${kt.slice(1)}` : kt,
-                             Lt = `${null!==(Bt=Nt[2])&&void 0!==Bt?Bt:""}${Nt[3]}`;
-                           return `${tt.slice(0,Nt.index)}${gt} "${rt}" to your ${Lt}${tt.slice(Nt.index+Nt[0].length)}`
+                             pZ = GZ[1][0] === GZ[1][0].toUpperCase() ? `${aZ[0].toUpperCase()}${aZ.slice(1)}` : aZ,
+                             yZ = `${null!==(QZ=GZ[2])&&void 0!==QZ?QZ:""}${GZ[3]}`;
+                           return `${ZZ.slice(0,GZ.index)}${pZ} "${fZ}" to your ${yZ}${ZZ.slice(GZ.index+GZ[0].length)}`
```

#### 2126. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22882-L22883` → after: `L22840-L22841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22840-L22841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22840-L22841) · [Before (L22882-L22883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22882-L22883)

```diff
-                       const dt = (0, ZQ.u)(Lt[0], Yt[0].length),
-                         xt = null === dt ? null : (0, ZQ.o)(Lt[0], Yt[0].length),
+                       const gZ = (0, nJ.t)(yZ[0], rZ[0].length),
+                         IZ = null === gZ ? null : (0, nJ.m)(yZ[0], rZ[0].length),
```

#### 2127. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22885` → after: `L22843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22843) · [Before (L22885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22885)

```diff
-                         Ut = null !== dt && /^\s*;?\s*(?:\/\/.*)?$/.test(nt) ? (0, ZQ.d)(dt[Dt], new Map) : null,
+                         KZ = null !== gZ && /^\s*;?\s*(?:\/\/.*)?$/.test(CZ) ? (0, nJ.e)(gZ[NZ], new Map) : null,
```

#### 2128. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22890` → after: `L22848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22848) · [Before (L22890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22890)

```diff
-                         const Lt = (null !== (kt = rt.messages) && void 0 !== kt ? kt : []).filter((tt => void 0 !== tt.line && null !== PV(tt.line, tt.text) && !tt.text.includes("\u2026"))),
+                         const yZ = (null !== (aZ = fZ.messages) && void 0 !== aZ ? aZ : []).filter((ZZ => void 0 !== ZZ.line && null !== LP(ZZ.line, ZZ.text) && !ZZ.text.includes("\u2026"))),
```

#### 2129. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22895` → after: `L22853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22853) · [Before (L22895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22895)

```diff
-                           return null !== (Dt = Lt.find((rt => rt.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === tt))) && void 0 !== Dt ? Dt : null
+                           return null !== (NZ = yZ.find((fZ => fZ.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === ZZ))) && void 0 !== NZ ? NZ : null
```

#### 2130. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22899` → after: `L22857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22857) · [Before (L22899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22899)

```diff
-                         const xt = Lt.filter((tt => (0, ax.h)(tt.where) === dt && new RegExp(`\\bapi\\.${Bt}\\s*\\(`).test(tt.line))),
+                         const IZ = yZ.filter((ZZ => (0, PI.d)(ZZ.where) === gZ && new RegExp(`\\bapi\\.${QZ}\\s*\\(`).test(ZZ.line))),
```

#### 2131. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22907` → after: `L22865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22865) · [Before (L22907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22907)

```diff
-                       if (0 === Zt.length || !XV.test(`${ft}\n${Kt}`)) return null;
+                       if (0 === oZ.length || !JP.test(`${zZ}\n${hZ}`)) return null;
```

#### 2132. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22909` → after: `L22867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22867) · [Before (L22909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22909)

```diff
-                       if ("" === Xt || (0, ZQ.b)(Xt, Wt.text)) return null;
+                       if ("" === nZ || (0, nJ.c)(nZ, qZ.text)) return null;
```

#### 2133. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22912` → after: `L22870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22870) · [Before (L22912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22912)

```diff
-                           if (null === Bt) return `${yV(tt)} ${yV(rt)}`;
+                           if (null === QZ) return `${dP(ZZ)} ${dP(fZ)}`;
```

#### 2134. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22914` → after: `L22872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22872) · [Before (L22914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22914)

```diff
-                           return "" === kt ? `${Bt[1]} ${yV(rt)}` : `${Bt[1]} ${yV(rt)} ${kt}`
+                           return "" === aZ ? `${QZ[1]} ${dP(fZ)}` : `${QZ[1]} ${dP(fZ)} ${aZ}`
```

#### 2135. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22918-L22919` → after: `L22876-L22877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22876-L22877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22876-L22877) · [Before (L22918-L22919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22918-L22919)

```diff
-                         Ot = `${Wt.line.slice(0,wt.start)}${(0,qN.W)(Qt,wt.quote)}${Wt.line.slice(wt.end)}`,
-                         jt = `Change your ${/\bwelcome\b/i.test(Wt.text)?`welcome message ("${mV(Wt.text)}")`:`"${mV(Wt.text)}" message in ${(0,ax.h)(Wt.where)}`} so it also says "${Xt}".`,
+                         AZ = `${qZ.line.slice(0,cZ.start)}${(0,TG.Q)(JZ,cZ.quote)}${qZ.line.slice(cZ.end)}`,
+                         WZ = `Change your ${/\bwelcome\b/i.test(qZ.text)?`welcome message ("${XP(qZ.text)}")`:`"${XP(qZ.text)}" message in ${(0,PI.d)(qZ.where)}`} so it also says "${nZ}".`,
```

#### 2136. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22928` → after: `L22886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22886) · [Before (L22928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22928)

```diff
-                         newCode: [`${ht}${Ot}`],
+                         newCode: [`${bZ}${AZ}`],
```

#### 2137. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22936` → after: `L22894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22894) · [Before (L22936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22936)

```diff
-                         null !== rt && null !== kt && (tt[bt] = `${rt[0]}${kt[1]}${jt}`)
+                         null !== fZ && null !== aZ && (ZZ[eZ] = `${fZ[0]}${aZ[1]}${WZ}`)
```

#### 2138. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22954` → after: `L22912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22912) · [Before (L22954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22954)

```diff
-                       const [, St, Nt, gt, Lt, Yt] = kt, Dt = (null !== (Bt = rt.messages) && void 0 !== Bt ? Bt : []).find((tt => jV(tt.text) === jV(Lt)));
+                       const [, sZ, GZ, pZ, yZ, rZ] = aZ, NZ = (null !== (QZ = fZ.messages) && void 0 !== QZ ? QZ : []).find((ZZ => SP(ZZ.text) === SP(yZ)));
```

#### 2139. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22957` → after: `L22915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22915) · [Before (L22957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22957)

```diff
-                       if (0 === dt.length || (0, ZQ.b)(gt, Dt.text)) return null;
+                       if (0 === gZ.length || (0, nJ.c)(pZ, NZ.text)) return null;
```

#### 2140. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22959` → after: `L22917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22917) · [Before (L22959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22959)

```diff
-                         to: `${St}${Nt}hange your "${Lt}" message in ${(0,ax.h)(Dt.where)} so it also says "${gt}"${Yt}`,
+                         to: `${sZ}${GZ}hange your "${yZ}" message in ${(0,PI.d)(NZ.where)} so it also says "${pZ}"${rZ}`,
```

#### 2141. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22965` → after: `L22923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22923) · [Before (L22965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22965)

```diff
-                       TV = new RegExp(`\\b(?:the|your)\\s+(${[...CV,...VV].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
+                       kP = new RegExp(`\\b(?:the|your)\\s+(${[...PP,...UP].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
```

#### 2142. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22994` → after: `L22952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L22952) · [Before (L22994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L22994)

```diff
-                       const kt = null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.messageOrders) && void 0 !== Bt ? Bt : [];
+                       const aZ = null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.messageOrders) && void 0 !== QZ ? QZ : [];
```

#### 2143. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23062` → after: `L23020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23020) · [Before (L23062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23062)

```diff
-                       return `(?:\\b${tt}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${tt}s?\\b)`
+                       return `(?:\\b${ZZ}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${ZZ}s?\\b)`
```

#### 2144. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23084` → after: `L23042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23042) · [Before (L23084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23084)

```diff
-                         for (const rt of (0, zN.d)(tt[St], Bt, kt)) {
+                         for (const fZ of (0, RG.h)(ZZ[sZ], QZ, aZ)) {
```

#### 2145. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23100` → after: `L23058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23058) · [Before (L23100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23100)

```diff
-                       return "final" === tt ? "final\\s+wave" : (0, qN.i)(tt)
+                       return "final" === ZZ ? "final\\s+wave" : (0, TG.e)(ZZ)
```

#### 2146. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23107-L23110` → after: `L23065-L23068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23065-L23068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23065-L23068) · [Before (L23107-L23110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23107-L23110)

```diff
-                         gt = `[\\w'\u2019-]+${Nt}`,
-                         Lt = `(?:['\u2019]s)?${Nt}(?:${gt}){0,${IV}}?`,
-                         Yt = new RegExp(`(?:^|[^\\w-])${kt}(?![\\w-])${Lt}${St}|${St}${Lt}(?:${gt})?${kt}(?![\\w-])`, "i");
-                       return (0, qN.p)(tt).some((tt => Yt.test(tt)))
+                         pZ = `[\\w'\u2019-]+${GZ}`,
+                         yZ = `(?:['\u2019]s)?${GZ}(?:${pZ}){0,${wP}}?`,
+                         rZ = new RegExp(`(?:^|[^\\w-])${aZ}(?![\\w-])${yZ}${sZ}|${sZ}${yZ}(?:${pZ})?${aZ}(?![\\w-])`, "i");
+                       return (0, TG.m)(ZZ).some((ZZ => rZ.test(ZZ)))
```

#### 2147. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23114-L23115` → after: `L23072-L23073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23072-L23073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23072-L23073) · [Before (L23114-L23115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23114-L23115)

```diff
-                       const Bt = new RegExp(`\\b(${rt})\\s+\\d+`, "i").exec(tt);
-                       return null === Bt ? rt : Bt[1]
+                       const QZ = new RegExp(`\\b(${fZ})\\s+\\d+`, "i").exec(ZZ);
+                       return null === QZ ? fZ : QZ[1]
```

#### 2148. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23120` → after: `L23078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23078) · [Before (L23120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23120)

```diff
-                       return (null !== (rt = null === tt || void 0 === tt ? void 0 : tt.ordinals) && void 0 !== rt ? rt : []).filter((tt => /^[a-z]{3,20}$/.test(tt.thing)))
+                       return (null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.ordinals) && void 0 !== fZ ? fZ : []).filter((ZZ => /^[a-z]{3,20}$/.test(ZZ.thing)))
```

#### 2149. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23138` → after: `L23096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23096) · [Before (L23138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23138)

```diff
-                         const rt = `${Yt.unit}\n${Yt.n}`;
+                         const fZ = `${rZ.unit}\n${rZ.n}`;
```

#### 2150. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23141-L23143` → after: `L23099-L23101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23099-L23101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23099-L23101) · [Before (L23141-L23143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23141-L23143)

```diff
-                           Dt = new RegExp(`(?:^|[^\\w-])${HV}\\s+(?:the|your)\\s+${eV}$`, "i"),
-                           dt = new RegExp(`${kt}(?![\\w-])`, "gi"),
-                           xt = "final" === Yt.thing ? ` (${kT(tt,Yt.unit)} ${Yt.n})` : ` ${"round"===Yt.unit?"in":"on"} ${kT(tt,Yt.unit)} ${Yt.n}`,
+                           NZ = new RegExp(`(?:^|[^\\w-])${lP}\\s+(?:the|your)\\s+${mP}$`, "i"),
+                           gZ = new RegExp(`${aZ}(?![\\w-])`, "gi"),
+                           IZ = "final" === rZ.thing ? ` (${sU(ZZ,rZ.unit)} ${rZ.n})` : ` ${"round"===rZ.unit?"in":"on"} ${sU(ZZ,rZ.unit)} ${rZ.n}`,
```

#### 2151. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23145-L23146` → after: `L23103-L23104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23103-L23104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23103-L23104) · [Before (L23145-L23146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23145-L23146)

```diff
-                           Ut = new RegExp(`(?:^|[^\\d.,])${Yt.n}(?!\\d|[.,]\\d)`),
-                           Mt = tT(St, Nt, dt, (0, zN.l)("\\w-"));
+                           KZ = new RegExp(`(?:^|[^\\d.,])${rZ.n}(?!\\d|[.,]\\d)`),
+                           vZ = fU(sZ, GZ, gZ, (0, RG.k)("\\w-"));
```

#### 2152. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23153` → after: `L23111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23111) · [Before (L23153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23153)

```diff
-                         Bt.has(it) || !Dt.test(Kt.slice(0, Wt)) || /^(?:['\u2019]s\b|-)/.test(Kt.slice(Zt)) || Ut.test(Kt.slice(Xt, Qt)) || nt.test(Kt.slice(Zt, Qt)) || !vV.test(Kt.slice(Zt)) || (St[it] = `${Kt.slice(0,Zt)}${xt}${Kt.slice(Zt)}`, gt.push({
+                         QZ.has(uZ) || !NZ.test(hZ.slice(0, qZ)) || /^(?:['\u2019]s\b|-)/.test(hZ.slice(oZ)) || KZ.test(hZ.slice(nZ, JZ)) || CZ.test(hZ.slice(oZ, JZ)) || !xP.test(hZ.slice(oZ)) || (sZ[uZ] = `${hZ.slice(0,oZ)}${IZ}${hZ.slice(oZ)}`, pZ.push({
```

#### 2153. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23155` → after: `L23113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23113) · [Before (L23155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23155)

```diff
-                           text: `${Kt.slice(Wt,Zt)}${xt}`
+                           text: `${hZ.slice(qZ,oZ)}${IZ}`
```

#### 2154. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23159` → after: `L23117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23117) · [Before (L23159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23159)

```diff
-                         markdown: 0 === gt.length ? tt : St.join("\n"),
+                         markdown: 0 === pZ.length ? ZZ : sZ.join("\n"),
```

#### 2155. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23198` → after: `L23156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23156) · [Before (L23198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23198)

```diff
-                         sections: tt.sections.map(((tt, rt) => dt[rt + 1] === tt.markdown ? tt : {
+                         sections: ZZ.sections.map(((ZZ, fZ) => gZ[fZ + 1] === ZZ.markdown ? ZZ : {
```

#### 2156. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23208` → after: `L23166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23166) · [Before (L23208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23208)

```diff
-                         St = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.ordinals) && void 0 !== Bt ? Bt : [],
+                         sZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.ordinals) && void 0 !== QZ ? QZ : [],
```

#### 2157. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23214` → after: `L23172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23172) · [Before (L23214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23214)

```diff
-                           return `${rt}\n${Bt}`
+                           return `${fZ}\n${QZ}`
```

#### 2158. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23228` → after: `L23186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23186) · [Before (L23228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23228)

```diff
-                         })).filter((tt => "final" !== tt)), dt = Dt.includes("boss") ? "boss" : null !== (gt = Dt[0]) && void 0 !== gt ? gt : null;
+                         })).filter((ZZ => "final" !== ZZ)), gZ = NZ.includes("boss") ? "boss" : null !== (pZ = NZ[0]) && void 0 !== pZ ? pZ : null;
```

#### 2159. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23237` → after: `L23195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23195) · [Before (L23237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23237)

```diff
-                           const Bt = Yt ? `${rt("your last")} ${tt}, ${rt("with the")} ${dt}` : `${rt("your")} ${dt} ${tt}`;
+                           const QZ = rZ ? `${fZ("your last")} ${ZZ}, ${fZ("with the")} ${gZ}` : `${fZ("your")} ${gZ} ${ZZ}`;
```

#### 2160. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23243-L23244` → after: `L23201-L23202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23201-L23202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23201-L23202) · [Before (L23243-L23244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23243-L23244)

```diff
-                           paren: `${rt("your last")} ${tt}`,
-                           inline: `${rt("your last")} ${tt}`
+                           paren: `${fZ("your last")} ${ZZ}`,
+                           inline: `${fZ("your last")} ${ZZ}`
```

#### 2161. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23252-L23253` → after: `L23210-L23211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23210-L23211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23210-L23211) · [Before (L23252-L23253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23252-L23253)

```diff
-                       return 0 === rt.size ? [...tt] : tt.map((tt => "string" !== typeof tt ? tt : tt.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((tt, kt, St, Nt) => {
-                         const gt = `${kt.toLowerCase()}\n${St}`,
+                       return 0 === fZ.size ? [...ZZ] : ZZ.map((ZZ => "string" !== typeof ZZ ? ZZ : ZZ.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((ZZ, aZ, sZ, GZ) => {
+                         const pZ = `${aZ.toLowerCase()}\n${sZ}`,
```

#### 2162. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23255` → after: `L23213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23213) · [Before (L23255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23255)

```diff
-                         return void 0 === Lt || Bt.has(gt) || null !== Nt && void 0 !== Nt && Nt.includes("\u2192") ? tt : (Bt.add(gt), void 0 === Nt ? `${kt} ${St} (${Lt.paren})` : `${kt} ${St}, ${Lt.inline}${Nt}`)
+                         return void 0 === yZ || QZ.has(pZ) || null !== GZ && void 0 !== GZ && GZ.includes("\u2192") ? ZZ : (QZ.add(pZ), void 0 === GZ ? `${aZ} ${sZ} (${yZ.paren})` : `${aZ} ${sZ}, ${yZ.inline}${GZ}`)
```

#### 2163. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23290` → after: `L23248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23248) · [Before (L23290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23290)

```diff
-                         keep: (0, zN.h)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
+                         keep: (0, RG.j)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
```

#### 2164. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23350-L23351` → after: `L23308-L23309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23308-L23309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23308-L23309) · [Before (L23350-L23351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23350-L23351)

```diff
-                       const Bt = (0, qN.i)(rt);
-                       return new RegExp(`\\b(?:from|is|currently|now)\\s+${Bt}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${Bt}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(tt.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+                       const QZ = (0, TG.e)(fZ);
+                       return new RegExp(`\\b(?:from|is|currently|now)\\s+${QZ}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${QZ}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(ZZ.replace(/(\d),(?=\d{3}\b)/g, "$1"))
```

#### 2165. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23356` → after: `L23314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23314) · [Before (L23356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23356)

```diff
-                       return new RegExp(`(?:^|\\W)${(0,qN.i)(rt)}(?![\\w])`).test(tt)
+                       return new RegExp(`(?:^|\\W)${(0,TG.e)(fZ)}(?![\\w])`).test(ZZ)
```

#### 2166. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23392` → after: `L23350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23350) · [Before (L23392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23392)

```diff
-                         } = Dt[0], nt = dt.split(".").pop(), Ut = /(?:ms|millis?)$/i.test(nt) || /\*\s*1000$/.test(xt) ? ZC(/ms$/i.test(nt) ? nt : `${nt}_MS`, xt.trim()) : null, Mt = null === Ut ? null : /^[\d.]+/.exec(Ut)[0];
+                         } = NZ[0], CZ = gZ.split(".").pop(), KZ = /(?:ms|millis?)$/i.test(CZ) || /\*\s*1000$/.test(IZ) ? nH(/ms$/i.test(CZ) ? CZ : `${CZ}_MS`, IZ.trim()) : null, vZ = null === KZ ? null : /^[\d.]+/.exec(KZ)[0];
```

#### 2167. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23403` → after: `L23361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23361) · [Before (L23403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23403)

```diff
-                             return `${tt} (\`${dt}${Nt?"":` = ${xt.trim()}${null===Ut?"":` // ${Ut}`}`}\`)`
+                             return `${ZZ} (\`${gZ}${GZ?"":` = ${IZ.trim()}${null===KZ?"":` // ${KZ}`}`}\`)`
```

#### 2168. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23414` → after: `L23372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23372) · [Before (L23414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23414)

```diff
-                         const kt = null !== (Bt = tt.calls) && void 0 !== Bt ? Bt : null;
+                         const aZ = null !== (QZ = ZZ.calls) && void 0 !== QZ ? QZ : null;
```

#### 2169. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23486` → after: `L23444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23444) · [Before (L23486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23486)

```diff
-                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${tt}\\b(?!\\s*-)`, "i"),
+                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${ZZ}\\b(?!\\s*-)`, "i"),
```

#### 2170. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23496` → after: `L23454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23454) · [Before (L23496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23496)

```diff
-                             return [/^[A-Z]/.test(kt) ? `${Dt[0].toUpperCase()}${Dt.slice(1)}` : Dt, ...St, Nt].join(" ")
+                             return [/^[A-Z]/.test(aZ) ? `${NZ[0].toUpperCase()}${NZ.slice(1)}` : NZ, ...sZ, GZ].join(" ")
```

#### 2171. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23518` → after: `L23476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23476) · [Before (L23518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23518)

```diff
-                           return [`\`${rt}\``, `${rt}:`, `"${rt}"`, `${rt} event`]
+                           return [`\`${fZ}\``, `${fZ}:`, `"${fZ}"`, `${fZ} event`]
```

#### 2172. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23526` → after: `L23484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23484) · [Before (L23526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23526)

```diff
-                         rewrite: tt => `${tt} (logged as \`${gt}\`)`
+                         rewrite: ZZ => `${ZZ} (logged as \`${pZ}\`)`
```

#### 2173. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23534` → after: `L23492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23492) · [Before (L23534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23534)

```diff
-                         rewrite: tt => `${tt} (logged as \`${Lt}\`)`
+                         rewrite: ZZ => `${ZZ} (logged as \`${yZ}\`)`
```

#### 2174. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23554` → after: `L23512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23512) · [Before (L23554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23554)

```diff
-                             return rt.includes(kt) ? `${Bt} (logged as \`${tt}: ${kt}\`)` : null
+                             return fZ.includes(aZ) ? `${QZ} (logged as \`${ZZ}: ${aZ}\`)` : null
```

#### 2175. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23563` → after: `L23521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23521) · [Before (L23563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23563)

```diff
-                       for (const kt of (0, zN.d)(tt, new RegExp(rt.phrase.source, "gi"), rt.keep)) {
+                       for (const aZ of (0, RG.h)(ZZ, new RegExp(fZ.phrase.source, "gi"), fZ.keep)) {
```

#### 2176. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23572` → after: `L23530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23530) · [Before (L23572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23572)

```diff
-                         if (null !== Lt && Lt !== kt[0]) return `${tt.slice(0,St)}${Lt}${tt.slice(Nt)}`
+                         if (null !== yZ && yZ !== aZ[0]) return `${ZZ.slice(0,sZ)}${yZ}${ZZ.slice(GZ)}`
```

#### 2177. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23623-L23627` → after: `L23581-L23585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23581-L23585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23581-L23585) · [Before (L23623-L23627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23623-L23627)

```diff
-                       cT = new RegExp(String.raw`(${PT})\s*,\s*(${PT})\s*,\s*(${PT})(?![\w.])`, "g"),
-                       bT = (0, zN.l)("\\w."),
-                       mT = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${PT}|x)(\s*,\s*)(${PT}|y)(\s*,\s*)(${PT}|z)(\s*\]?\s*\))`, "g"),
-                       yT = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${PT}|x)(\s*,\s*)(${PT}|y)(\s*,\s*)(${PT}|z)(\s*\]?\s*,)`, "g"),
-                       FT = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${PT})\s*,\s*(${PT})\s*,\s*(${PT})\s*\]`),
+                       eU = new RegExp(String.raw`(${LU})\s*,\s*(${LU})\s*,\s*(${LU})(?![\w.])`, "g"),
+                       MU = (0, RG.k)("\\w."),
+                       XU = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${LU}|x)(\s*,\s*)(${LU}|y)(\s*,\s*)(${LU}|z)(\s*\]?\s*\))`, "g"),
+                       dU = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${LU}|x)(\s*,\s*)(${LU}|y)(\s*,\s*)(${LU}|z)(\s*\]?\s*,)`, "g"),
+                       EU = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${LU})\s*,\s*(${LU})\s*,\s*(${LU})\s*\]`),
```

#### 2178. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23659` → after: `L23617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23617) · [Before (L23659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23659)

```diff
-                             const Nt = null !== (St = Bt.get(tt)) && void 0 !== St ? St : new Map;
+                             const GZ = null !== (sZ = QZ.get(ZZ)) && void 0 !== sZ ? sZ : new Map;
```

#### 2179. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23674` → after: `L23632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23632) · [Before (L23674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23674)

```diff
-                           for (const Nt of [...tt.callbacks, ...null !== (Bt = tt.functions) && void 0 !== Bt ? Bt : []]) {
+                           for (const GZ of [...ZZ.callbacks, ...null !== (QZ = ZZ.functions) && void 0 !== QZ ? QZ : []]) {
```

#### 2180. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23697` → after: `L23655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23655) · [Before (L23697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23697)

```diff
-                             of [...null !== (kt = tt.messages) && void 0 !== kt ? kt : [], ...null !== (St = tt.calls) && void 0 !== St ? St : []]) {
+                             of [...null !== (aZ = ZZ.messages) && void 0 !== aZ ? aZ : [], ...null !== (sZ = ZZ.calls) && void 0 !== sZ ? sZ : []]) {
```

#### 2181. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23706` → after: `L23664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23664) · [Before (L23706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23706)

```diff
-                             text: `${Nt.name} = ${Nt.value}`,
+                             text: `${GZ.name} = ${GZ.value}`,
```

#### 2182. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23716` → after: `L23674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23674) · [Before (L23716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23716)

```diff
-                         for (const kt of (0, zN.d)(St, cT, bT)) rt.add(zT([kt[1], kt[2], kt[3]]));
+                         for (const aZ of (0, RG.h)(sZ, eU, MU)) fZ.add(FU([aZ[1], aZ[2], aZ[3]]));
```

#### 2183. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23722` → after: `L23680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23680) · [Before (L23722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23722)

```diff
-                             test: `${null!==gt&&void 0!==gt?gt:""} ${St.slice(0,tt.index)}`,
+                             test: `${null!==pZ&&void 0!==pZ?pZ:""} ${sZ.slice(0,ZZ.index)}`,
```

#### 2184. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23726` → after: `L23684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23684) · [Before (L23726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23726)

```diff
-                             test: `${null!==gt&&void 0!==gt?gt:""} ${Bt[1]}`,
+                             test: `${null!==pZ&&void 0!==pZ?pZ:""} ${QZ[1]}`,
```

#### 2185. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23732` → after: `L23690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23690) · [Before (L23732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23732)

```diff
-                         kt(Dt ? qT(Yt.test, !1) : null !== dt && void 0 !== dt ? dt : qT(Nt, !1), Yt.position, Nt)
+                         aZ(NZ ? OU(rZ.test, !1) : null !== gZ && void 0 !== gZ ? gZ : OU(GZ, !1), rZ.position, GZ)
```

#### 2186. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23750-L23752` → after: `L23708-L23710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23708-L23710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23708-L23710) · [Before (L23750-L23752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23750-L23752)

```diff
-                             if (null === tt || "" === tt[1] || !new RegExp(`^${PT}$`).test(gt)) continue;
-                             const Lt = null !== (kt = rt.get(tt[1])) && void 0 !== kt ? kt : {};
-                             Lt[tt[2].toLowerCase()] = gt, rt.set(tt[1], Lt), Bt.set(tt[1], [...null !== (St = Bt.get(tt[1])) && void 0 !== St ? St : [], Nt])
+                             if (null === ZZ || "" === ZZ[1] || !new RegExp(`^${LU}$`).test(pZ)) continue;
+                             const yZ = null !== (aZ = fZ.get(ZZ[1])) && void 0 !== aZ ? aZ : {};
+                             yZ[ZZ[2].toLowerCase()] = pZ, fZ.set(ZZ[1], yZ), QZ.set(ZZ[1], [...null !== (sZ = QZ.get(ZZ[1])) && void 0 !== sZ ? sZ : [], GZ])
```

#### 2187. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23785-L23787` → after: `L23743-L23745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23743-L23745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23743-L23745) · [Before (L23785-L23787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23785-L23787)

```diff
-                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${tt}\b|\{[^}]*\b${tt}\b|${tt}\b)|\(([^()]*\b)?${tt}\b[^()]*\)\s*=>`).test(rt)) return !0;
-                       const Yt = new Set(null !== (St = Bt.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== St ? St : []),
-                         Dt = [...null !== (Nt = kt.messages) && void 0 !== Nt ? Nt : [], ...null !== (gt = kt.calls) && void 0 !== gt ? gt : []].flatMap((tt => {
+                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${ZZ}\b|\{[^}]*\b${ZZ}\b|${ZZ}\b)|\(([^()]*\b)?${ZZ}\b[^()]*\)\s*=>`).test(fZ)) return !0;
+                       const rZ = new Set(null !== (sZ = QZ.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== sZ ? sZ : []),
+                         NZ = [...null !== (GZ = aZ.messages) && void 0 !== GZ ? GZ : [], ...null !== (pZ = aZ.calls) && void 0 !== pZ ? pZ : []].flatMap((ZZ => {
```

#### 2188. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23794` → after: `L23752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23752) · [Before (L23794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23794)

```diff
-                       return [...kt.callbacks, ...null !== (Lt = kt.functions) && void 0 !== Lt ? Lt : []].some((rt => {
+                       return [...aZ.callbacks, ...null !== (yZ = aZ.functions) && void 0 !== yZ ? yZ : []].some((fZ => {
```

#### 2189. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23796` → after: `L23754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23754) · [Before (L23796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23796)

```diff
-                         return (Yt.has(rt.name) || Dt.includes(rt.name)) && ((null !== (Bt = rt.params) && void 0 !== Bt ? Bt : []).includes(tt) || (null !== (kt = null === (St = rt.body) || void 0 === St ? void 0 : St.locals) && void 0 !== kt ? kt : []).includes(tt))
+                         return (rZ.has(fZ.name) || NZ.includes(fZ.name)) && ((null !== (QZ = fZ.params) && void 0 !== QZ ? QZ : []).includes(ZZ) || (null !== (aZ = null === (sZ = fZ.body) || void 0 === sZ ? void 0 : sZ.locals) && void 0 !== aZ ? aZ : []).includes(ZZ))
```

#### 2190. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23824` → after: `L23782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23782) · [Before (L23824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23824)

```diff
-                         const Bt = [...tt.matchAll(new RegExp(String.raw`\b${is}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((tt => {
+                         const QZ = [...ZZ.matchAll(new RegExp(String.raw`\b${zi}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((ZZ => {
```

#### 2191. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23852` → after: `L23810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23810) · [Before (L23852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23852)

```diff
-                       for (const ft of null !== (Mt = null === St || void 0 === St ? void 0 : St.codeLines) && void 0 !== Mt ? Mt : []) {
+                       for (const zZ of null !== (vZ = null === sZ || void 0 === sZ ? void 0 : sZ.codeLines) && void 0 !== vZ ? vZ : []) {
```

#### 2192. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23854` → after: `L23812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23812) · [Before (L23854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23854)

```diff
-                         for (const tt of (0, zN.d)(ft, cT, bT)) Lt.add(zT([tt[1], tt[2], tt[3]]))
+                         for (const ZZ of (0, RG.h)(zZ, eU, MU)) yZ.add(FU([ZZ[1], ZZ[2], ZZ[3]]))
```

#### 2193. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23873-L23876` → after: `L23831-L23834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23831-L23834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23831-L23834) · [Before (L23873-L23876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23873-L23876)

```diff
-                       const St = new RegExp(String.raw`\bthe\s+(?:${kt.join("|")})\b`, "gi");
-                       return tt.replace(rt ? AT : JT, (tt => tt.replace(St, (tt => {
-                         const rt = `the ${Bt}`;
-                         return tt === tt.toUpperCase() ? rt.toUpperCase() : /^The/.test(tt) ? `T${rt.slice(1)}` : rt
+                       const sZ = new RegExp(String.raw`\bthe\s+(?:${aZ.join("|")})\b`, "gi");
+                       return ZZ.replace(fZ ? YU : DU, (ZZ => ZZ.replace(sZ, (ZZ => {
+                         const fZ = `the ${QZ}`;
+                         return ZZ === ZZ.toUpperCase() ? fZ.toUpperCase() : /^The/.test(ZZ) ? `T${fZ.slice(1)}` : fZ
```

#### 2194. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23910` → after: `L23868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23868) · [Before (L23910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23910)

```diff
-                         it = vT(nt.code, null !== (St = nt.where) && void 0 !== St ? St : "", Ut, rt, Bt, kt, Nt);
+                         uZ = xU(CZ.code, null !== (sZ = CZ.where) && void 0 !== sZ ? sZ : "", KZ, fZ, QZ, aZ, GZ);
```

#### 2195. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23916` → after: `L23874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23874) · [Before (L23916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23916)

```diff
-                           return `${arguments.length<=1?void 0:arguments[1]}${null!==(rt=arguments.length<=2?void 0:arguments[2])&&void 0!==rt?rt:""}${Bt}${arguments.length<=4?void 0:arguments[4]}${kt}${arguments.length<=6?void 0:arguments[6]}${St}${arguments.length<=8?void 0:arg … [truncated]
+                           return `${arguments.length<=1?void 0:arguments[1]}${null!==(fZ=arguments.length<=2?void 0:arguments[2])&&void 0!==fZ?fZ:""}${QZ}${arguments.length<=4?void 0:arguments[4]}${aZ}${arguments.length<=6?void 0:arguments[6]}${sZ}${arguments.length<=8?void 0:arg … [truncated]
```

#### 2196. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23937` → after: `L23895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23895) · [Before (L23937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23937)

```diff
-                         const tt = [...rt.playerText, ...(null !== (ft = rt.messages) && void 0 !== ft ? ft : []).map((tt => {
+                         const ZZ = [...fZ.playerText, ...(null !== (zZ = fZ.messages) && void 0 !== zZ ? zZ : []).map((ZZ => {
```

#### 2197. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23942-L23943` → after: `L23900-L23901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23900-L23901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23900-L23901) · [Before (L23942-L23943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23942-L23943)

```diff
-                           })), null !== (Kt = null === Bt || void 0 === Bt ? void 0 : Bt.gameText) && void 0 !== Kt ? Kt : ""].join("\n"),
-                           kt = ["exit", "finish line", "finish"].filter((rt => !new RegExp(`\\b${rt.split(" ")[0]}`, "i").test(tt)));
+                           })), null !== (hZ = null === QZ || void 0 === QZ ? void 0 : QZ.gameText) && void 0 !== hZ ? hZ : ""].join("\n"),
+                           aZ = ["exit", "finish line", "finish"].filter((fZ => !new RegExp(`\\b${fZ.split(" ")[0]}`, "i").test(ZZ)));
```

#### 2198. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23953` → after: `L23911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23911) · [Before (L23953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23953)

```diff
-                       return 0 === Mt.length ? gt : {
+                       return 0 === vZ.length ? pZ : {
```

#### 2199. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23958` → after: `L23916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23916) · [Before (L23958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23958)

```diff
-                     const RT = (0, zN.l)("\\w");
+                     const BU = (0, RG.k)("\\w");
```

#### 2200. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23974-L23978` → after: `L23932-L23936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23932-L23936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23932-L23936) · [Before (L23974-L23978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23974-L23978)

```diff
-                         Lt = null !== gt && gt.length >= 3 && !/^-?\d+$/.test(gt) ? gt : null,
-                         Yt = [...new Set([tt, St, ...null === Lt ? [] : [Lt, Lt.replace(/_/g, " ")]])].sort(((tt, rt) => rt.length - tt.length)).map(qN.i),
-                         Dt = null !== (rt = null === (Bt = /(?:^|\s|:)(-?\d+)$/.exec(tt)) || void 0 === Bt ? void 0 : Bt[1]) && void 0 !== rt ? rt : null,
-                         dt = null === Dt ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,qN.i)(Dt)}(?![\\w]|\\.\\d)`,
-                         xt = `(${Yt.join("|")})(?![\\w])${dt}`,
+                         yZ = null !== pZ && pZ.length >= 3 && !/^-?\d+$/.test(pZ) ? pZ : null,
+                         rZ = [...new Set([ZZ, sZ, ...null === yZ ? [] : [yZ, yZ.replace(/_/g, " ")]])].sort(((ZZ, fZ) => fZ.length - ZZ.length)).map(TG.e),
+                         NZ = null !== (fZ = null === (QZ = /(?:^|\s|:)(-?\d+)$/.exec(ZZ)) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : null,
+                         gZ = null === NZ ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,TG.e)(NZ)}(?![\\w]|\\.\\d)`,
+                         IZ = `(${rZ.join("|")})(?![\\w])${gZ}`,
```

#### 2201. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23983-L23985` → after: `L23941-L23943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23941-L23943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23941-L23943) · [Before (L23983-L23985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L23983-L23985)

```diff
-                           parts: (0, qN.E)(tt),
-                           atStart: new RegExp(`^(?:${xt})`, "i"),
-                           anywhere: new RegExp(`(?:${xt})`, "gi")
+                           parts: (0, TG.B)(ZZ),
+                           atStart: new RegExp(`^(?:${IZ})`, "i"),
+                           anywhere: new RegExp(`(?:${IZ})`, "gi")
```

#### 2202. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24018` → after: `L23976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23976) · [Before (L24018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24018)

```diff
-                       for (const Bt of (0, zN.d)(tt, rt.anywhere, RT)) {
+                       for (const QZ of (0, RG.h)(ZZ, fZ.anywhere, BU)) {
```

#### 2203. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24039` → after: `L23997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L23997) · [Before (L24039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24039)

```diff
-                       return [tt, ...rt.flowSteps].some((rt => rt.from === tt.from && (0, qN.E)(rt.to).some((tt => ru.test(tt)))))
+                       return [ZZ, ...fZ.flowSteps].some((fZ => fZ.from === ZZ.from && (0, TG.B)(fZ.to).some((ZZ => Qk.test(ZZ)))))
```

#### 2204. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24048` → after: `L24006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24006) · [Before (L24048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24048)

```diff
-                       for (const Bt of (0, zN.d)(tt, du, (0, zN.l)("\\w.,"))) {
+                       for (const QZ of (0, RG.h)(ZZ, Ik, (0, RG.k)("\\w.,"))) {
```

#### 2205. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24085` → after: `L24043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24043) · [Before (L24085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24085)

```diff
-                       }(rt, tt)))))) && void 0 !== St ? St : null : 1 === Bt.length && fu.test(rt) ? Bt[0] : null
+                       }(fZ, ZZ)))))) && void 0 !== sZ ? sZ : null : 1 === QZ.length && hk.test(fZ) ? QZ[0] : null
```

#### 2206. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24118` → after: `L24076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24076) · [Before (L24118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24118)

```diff
-                       return null !== rt.word && null !== tt.number && Su(rt.word, tt) ? `${rt.word} ${tt.number}` : rt.isValue && null !== tt.value ? tt.value : tt.plain
+                       return null !== fZ.word && null !== ZZ.number && Gk(fZ.word, ZZ) ? `${fZ.word} ${ZZ.number}` : fZ.isValue && null !== ZZ.value ? ZZ.value : ZZ.plain
```

#### 2207. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24131` → after: `L24089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24089) · [Before (L24131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24131)

```diff
-                       const gt = null === rt.to.number ? null : new RegExp(`^${(0,qN.i)(rt.to.number)}(?![\\w]|\\.\\d)`).exec(St);
+                       const pZ = null === fZ.to.number ? null : new RegExp(`^${(0,TG.e)(fZ.to.number)}(?![\\w]|\\.\\d)`).exec(sZ);
```

#### 2208. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24185` → after: `L24143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24143) · [Before (L24185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24185)

```diff
-                           Ft = null !== (Yt = null !== (Dt = Ku(yt, Xt, mt)) && void 0 !== Dt ? Dt : Ku(yt, Xt, pu(mt, Pt))) && void 0 !== Yt ? Yt : ct && 1 === mt.length && 0 === Mu(yt).length ? mt[0] : null;
+                           dZ = null !== (rZ = null !== (NZ = nk(XZ, nZ, MZ)) && void 0 !== NZ ? NZ : nk(XZ, nZ, ik(MZ, SZ))) && void 0 !== rZ ? rZ : LZ && 1 === MZ.length && 0 === uk(XZ).length ? MZ[0] : null;
```

#### 2209. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24195-L24196` → after: `L24153-L24154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24153-L24154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24153-L24154) · [Before (L24195-L24196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24195-L24196)

```diff
-                         })), Ct = bu(cu(null === Mt || void 0 === Mt ? void 0 : Mt.toLowerCase(), it, Wt), kt), Vt = Kt + Ut.indexOf(Wt) - (null !== (dt = null === wt || void 0 === wt || null === (xt = wt[1]) || void 0 === xt ? void 0 : xt.length) && void 0 !== dt ? dt : 0);
-                         let Tt = `${Ct} `,
+                         })), iZ = Xk(Mk(null === vZ || void 0 === vZ ? void 0 : vZ.toLowerCase(), uZ, qZ), aZ), HZ = hZ + KZ.indexOf(qZ) - (null !== (gZ = null === cZ || void 0 === cZ || null === (IZ = cZ[1]) || void 0 === IZ ? void 0 : IZ.length) && void 0 !== gZ ? gZ : 0);
+                         let PZ = `${iZ} `,
```

#### 2210. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24199` → after: `L24157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24157) · [Before (L24199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24199)

```diff
-                         if (null !== st) Tt = `${Ct} ${st.text} after ${jt.slice(0,pt.length)}`, ut = Zt + Ot.length + pt.length + st.length, Jt = ut;
+                         if (null !== tZ) PZ = `${iZ} ${tZ.text} after ${WZ.slice(0,EZ.length)}`, UZ = oZ + AZ.length + EZ.length + tZ.length, kZ = UZ;
```

#### 2211. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24206` → after: `L24164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24164) · [Before (L24206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24206)

```diff
-                             Tt = `${Ct} ${rt.slice(Bt[0].length,Bt[0].length+kt.length)} after ${tt}`, ut = Zt + tt.length + Bt[0].length + kt.length, Jt = ut
+                             PZ = `${iZ} ${fZ.slice(QZ[0].length,QZ[0].length+aZ.length)} after ${ZZ}`, UZ = oZ + ZZ.length + QZ[0].length + aZ.length, kZ = UZ
```

#### 2212. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24209` → after: `L24167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24167) · [Before (L24209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24209)

```diff
-                             Tt = `${Ct} ${/^[a-z][a-z_]*$/.test(tt)&&new RegExp(`\\bthe\\s+${(0,qN.i)(tt)}\\b`,"i").test(yt)?"the ":""}${tt} after `, ut = Zt
+                             PZ = `${iZ} ${/^[a-z][a-z_]*$/.test(ZZ)&&new RegExp(`\\bthe\\s+${(0,TG.e)(ZZ)}\\b`,"i").test(XZ)?"the ":""}${ZZ} after `, UZ = oZ
```

#### 2213. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24235` → after: `L24193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24193) · [Before (L24235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24235)

```diff
-                             wt = null === Zt ? Ku(Wt, Kt, Xt) : null !== (Yt = rt.find((tt => Qt.some((rt => Wu(rt, tt)))))) && void 0 !== Yt ? Yt : null;
+                             cZ = null === oZ ? nk(qZ, hZ, nZ) : null !== (rZ = fZ.find((ZZ => JZ.some((fZ => zk(fZ, ZZ)))))) && void 0 !== rZ ? rZ : null;
```

#### 2214. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24238-L24240` → after: `L24196-L24198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24196-L24198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24196-L24198) · [Before (L24238-L24240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24238-L24240)

```diff
-                             Ot = /[_:]/.test(wt.to.plain) ? `\`${wt.step.to}\`` : wt.to.plain,
-                             jt = `${bu(cu(void 0,void 0,Ut),kt)} ${null===ht?Ot:mu(wt.to,ht)}`,
-                             Pt = Mt - (null !== (Dt = null === Zt || void 0 === Zt || null === (dt = Zt[1]) || void 0 === dt ? void 0 : dt.length) && void 0 !== Dt ? Dt : 0);
+                             AZ = /[_:]/.test(cZ.to.plain) ? `\`${cZ.step.to}\`` : cZ.to.plain,
+                             WZ = `${Xk(Mk(void 0,void 0,KZ),aZ)} ${null===bZ?AZ:dk(cZ.to,bZ)}`,
+                             SZ = vZ - (null !== (NZ = null === oZ || void 0 === oZ || null === (gZ = oZ[1]) || void 0 === gZ ? void 0 : gZ.length) && void 0 !== NZ ? NZ : 0);
```

#### 2215. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24252` → after: `L24210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24210) · [Before (L24252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24252)

```diff
-                         const Bt = (0, zN.d)(tt, rt.from.anywhere, RT).at(-1);
+                         const QZ = (0, RG.h)(ZZ, fZ.from.anywhere, BU).at(-1);
```

#### 2216. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24277` → after: `L24235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24235) · [Before (L24277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24277)

```diff
-                             xt = Vu.test((0, zN.q)((0, zN.q)(Yt, St.to.anywhere, RT, ET), St.from.anywhere, RT, ET));
+                             IZ = kk.test((0, RG.s)((0, RG.s)(rZ, sZ.to.anywhere, BU, Zk), sZ.from.anywhere, BU, Zk));
```

#### 2217. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24302` → after: `L24260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24260) · [Before (L24302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24302)

```diff
-                       const rt = (0, qN.n)(tt, Au - 1),
+                       const fZ = (0, TG.i)(ZZ, Ok - 1),
```

#### 2218. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24304` → after: `L24262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24262) · [Before (L24304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24304)

```diff
-                       return `${(Bt>Au/2?rt.slice(0,Bt):rt).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                       return `${(QZ>Ok/2?fZ.slice(0,QZ):fZ).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2219. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24328` → after: `L24286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24286) · [Before (L24328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24328)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${lu}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wa … [truncated]
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${Rk}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wa … [truncated]
```

#### 2220. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24340` → after: `L24298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24298) · [Before (L24340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24340)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${zu}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${lu}(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${Tk}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${Rk}(?!\w)\s*`, "i"),
```

#### 2221. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24352` → after: `L24310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24310) · [Before (L24352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24352)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${zu}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${zu}dies?)(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Tk}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${Tk}dies?)(?!\w)\s*`, "i"),
```

#### 2222. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24365` → after: `L24323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24323) · [Before (L24365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24365)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${zu}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${Tk}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2223. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24377` → after: `L24335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24335) · [Before (L24377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24377)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${zu}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Tk}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2224. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24389` → after: `L24347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24347) · [Before (L24389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24389)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${zu}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Tk}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2225. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24398-L24399` → after: `L24356-L24357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24356-L24357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24356-L24357) · [Before (L24398-L24399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24398-L24399)

```diff
-                       const rt = (0, ax.n)(tt);
-                       return /[|&?=<>!,]/.test(rt) ? `(${rt})` : rt
+                       const fZ = (0, PI.j)(ZZ);
+                       return /[|&?=<>!,]/.test(fZ) ? `(${fZ})` : fZ
```

#### 2226. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24404-L24405` → after: `L24362-L24363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24362-L24363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24362-L24363) · [Before (L24404-L24405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24404-L24405)

```diff
-                       const Nt = (0, ax.n)(tt);
-                       return null !== (rt = null !== (Bt = null === (kt = /^(.+)\.toString\(\)$/.exec(Nt)) || void 0 === kt ? void 0 : kt[1]) && void 0 !== Bt ? Bt : null === (St = /^String\((.+)\)$/.exec(Nt)) || void 0 === St ? void 0 : St[1]) && void 0 !== rt ? rt : tt
+                       const GZ = (0, PI.j)(ZZ);
+                       return null !== (fZ = null !== (QZ = null === (aZ = /^(.+)\.toString\(\)$/.exec(GZ)) || void 0 === aZ ? void 0 : aZ[1]) && void 0 !== QZ ? QZ : null === (sZ = /^String\((.+)\)$/.exec(GZ)) || void 0 === sZ ? void 0 : sZ[1]) && void 0 !== fZ ? fZ : ZZ
```

#### 2227. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24409` → after: `L24367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24367) · [Before (L24409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24409)

```diff
-                       return (0, ax.n)(tt).replace(/\s+/g, "")
+                       return (0, PI.j)(ZZ).replace(/\s+/g, "")
```

#### 2228. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24415` → after: `L24373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24373) · [Before (L24415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24415)

```diff
-                         return "literal" in Bt && new RegExp(String.raw`\b${rt}\s*[:#]?\s*$`, "i").test(Bt.literal) && void 0 !== St && "code" in St
+                         return "literal" in QZ && new RegExp(String.raw`\b${fZ}\s*[:#]?\s*$`, "i").test(QZ.literal) && void 0 !== sZ && "code" in sZ
```

#### 2229. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24440` → after: `L24398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24398) · [Before (L24440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24440)

```diff
-                       if (BC(St) && /\p{L}{2}/u.test(St)) return `"${ou(St)}"`;
+                       if (aH(sZ) && /\p{L}{2}/u.test(sZ)) return `"${mk(sZ)}"`;
```

#### 2230. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24444` → after: `L24402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24402) · [Before (L24444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24444)

```diff
-                       }(Nt) ? `\`${Nt}\`` : null
+                       }(GZ) ? `\`${GZ}\`` : null
```

#### 2231. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24449` → after: `L24407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24407) · [Before (L24449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24449)

```diff
-                       const St = (null !== (kt = tt.messages) && void 0 !== kt ? kt : []).filter((tt => rt.isMessage(tt) && (null === Bt || eu(tt.where).includes(Bt)))),
+                       const sZ = (null !== (aZ = ZZ.messages) && void 0 !== aZ ? aZ : []).filter((ZZ => fZ.isMessage(ZZ) && (null === QZ || lk(ZZ.where).includes(QZ)))),
```

#### 2232. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24454` → after: `L24412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24412) · [Before (L24454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24454)

```diff
-                             Nt = null === St ? null : (0, ZQ.u)(kt, St[0].length);
+                             GZ = null === sZ ? null : (0, nJ.t)(aZ, sZ[0].length);
```

#### 2233. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24471` → after: `L24429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24429) · [Before (L24471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24471)

```diff
-                                       '"' === gt || "'" === gt ? kt = gt : "([{".includes(gt) ? Bt++ : ")]}".includes(gt) ? Bt-- : "+" === gt && 0 === Bt && (rt.push(tt.slice(St, Nt).trim()), St = Nt + 1)
+                                       '"' === pZ || "'" === pZ ? aZ = pZ : "([{".includes(pZ) ? QZ++ : ")]}".includes(pZ) ? QZ-- : "+" === pZ && 0 === QZ && (fZ.push(ZZ.slice(sZ, GZ).trim()), sZ = GZ + 1)
```

#### 2234. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24474` → after: `L24432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24432) · [Before (L24474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24474)

```diff
-                                   return rt.push(tt.slice(St).trim()), rt.every((tt => "" !== tt)) ? rt : null
+                                   return fZ.push(ZZ.slice(sZ).trim()), fZ.every((ZZ => "" !== ZZ)) ? fZ : null
```

#### 2235. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24482-L24483` → after: `L24440-L24441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24440-L24441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24440-L24441) · [Before (L24482-L24483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24482-L24483)

```diff
-                                 }))) && void 0 !== rt ? rt : null
-                               }(null !== (Bt = null === kt || void 0 === kt ? void 0 : kt[1]) && void 0 !== Bt ? Bt : rt);
+                                 }))) && void 0 !== fZ ? fZ : null
+                               }(null !== (QZ = null === aZ || void 0 === aZ ? void 0 : aZ[1]) && void 0 !== QZ ? QZ : fZ);
```

#### 2236. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24495` → after: `L24453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24453) · [Before (L24495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24495)

```diff
-                           } = gt[0], dt = kt.indexOf(Lt, St[0].length), xt = null !== (rt = null === (Bt = /["']/.exec(Lt)) || void 0 === Bt ? void 0 : Bt[0]) && void 0 !== rt ? rt : '"';
+                           } = pZ[0], gZ = aZ.indexOf(yZ, sZ[0].length), IZ = null !== (fZ = null === (QZ = /["']/.exec(yZ)) || void 0 === QZ ? void 0 : QZ[0]) && void 0 !== fZ ? fZ : '"';
```

#### 2237. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24514` → after: `L24472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24472) · [Before (L24514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24514)

```diff
-                       return new Set([...tt.callbacks, ...null !== (rt = tt.functions) && void 0 !== rt ? rt : []].map((tt => {
+                       return new Set([...ZZ.callbacks, ...null !== (fZ = ZZ.functions) && void 0 !== fZ ? fZ : []].map((ZZ => {
```

#### 2238. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24529` → after: `L24487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24487) · [Before (L24529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24529)

```diff
-                       if (null === kt || null === St || oC.test(null !== (Bt = St[1]) && void 0 !== Bt ? Bt : "") || gJ.test(kt.text)) return null;
+                       if (null === aZ || null === sZ || RH.test(null !== (QZ = sZ[1]) && void 0 !== QZ ? QZ : "") || rV.test(aZ.text)) return null;
```

#### 2239. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24544` → after: `L24502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24502) · [Before (L24544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24544)

```diff
-                           const St = null !== (rt = null === (Bt = tt.ideaPlace) || void 0 === Bt ? void 0 : Bt.exec(gt)) && void 0 !== rt ? rt : null;
+                           const sZ = null !== (fZ = null === (QZ = ZZ.ideaPlace) || void 0 === QZ ? void 0 : QZ.exec(pZ)) && void 0 !== fZ ? fZ : null;
```

#### 2240. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24547` → after: `L24505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24505) · [Before (L24547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24547)

```diff
-                             number: null !== (kt = St[1]) && void 0 !== kt ? kt : null,
+                             number: null !== (aZ = sZ[1]) && void 0 !== aZ ? aZ : null,
```

#### 2241. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24565-L24567` → after: `L24523-L24525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24523-L24525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24523-L24525) · [Before (L24565-L24567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24565-L24567)

```diff
-                       const it = null === nt ? "" : `at ${xt.numberWord} ${nt} `,
-                         Wt = `hange your ${xt.noun} message (${Mt}) so ${it}it also ${Dt.verb} ${Dt.after}`;
-                       return `${kt.head}${/^[A-Z]/.test(kt.text)?"C":"c"}${Wt}`
+                       const uZ = null === CZ ? "" : `at ${IZ.numberWord} ${CZ} `,
+                         qZ = `hange your ${IZ.noun} message (${vZ}) so ${uZ}it also ${NZ.verb} ${NZ.after}`;
+                       return `${aZ.head}${/^[A-Z]/.test(aZ.text)?"C":"c"}${qZ}`
```

#### 2242. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24602` → after: `L24560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24560) · [Before (L24602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24602)

```diff
-                             gt = null === Nt ? null : (0, ZQ.u)(St, Nt[0].length),
+                             pZ = null === GZ ? null : (0, nJ.t)(sZ, GZ[0].length),
```

#### 2243. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24620` → after: `L24578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24578) · [Before (L24620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24620)

```diff
-                             Dt = (0, ZQ.d)(gt[YJ[Nt[3]]], new Map),
+                             NZ = (0, nJ.e)(pZ[gV[GZ[3]]], new Map),
```

#### 2244. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24627` → after: `L24585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24585) · [Before (L24627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24627)

```diff
-                             player: "broadcastMessage" === Nt[3] ? null : null !== (rt = gt[0]) && void 0 !== rt ? rt : null,
+                             player: "broadcastMessage" === GZ[3] ? null : null !== (fZ = pZ[0]) && void 0 !== fZ ? fZ : null,
```

#### 2245. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24629` → after: `L24587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24587) · [Before (L24629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24629)

```diff
-                             condition: null !== (Bt = Nt[2]) && void 0 !== Bt ? Bt : null,
+                             condition: null !== (QZ = GZ[2]) && void 0 !== QZ ? QZ : null,
```

#### 2246. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24638-L24639` → after: `L24596-L24597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24596-L24597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24596-L24597) · [Before (L24638-L24639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24638-L24639)

```diff
-                           const kt = null === tt.mention ? "join" === tt.kind && "onPlayerJoin" === it : tt.mention.test(Wt),
-                             St = (null !== (Bt = rt.messages) && void 0 !== Bt ? Bt : []).filter((rt => tt.isMessage(rt) && eu(rt.where).includes(it)));
+                           const aZ = null === ZZ.mention ? "join" === ZZ.kind && "onPlayerJoin" === uZ : ZZ.mention.test(qZ),
+                             sZ = (null !== (QZ = fZ.messages) && void 0 !== QZ ? QZ : []).filter((fZ => ZZ.isMessage(fZ) && lk(fZ.where).includes(uZ)));
```

#### 2247. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24657-L24658` → after: `L24615-L24616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24615-L24616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24615-L24616) · [Before (L24657-L24658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24657-L24658)

```diff
-                           return void 0 === Nt || "broadcastMessage" === Nt === (null === tt.player) && (null === tt.player || (0, ZQ.s)(tt.player, rt.line, Bt, kt))
-                         }(Mt, Xt.read, eu(Xt.message.where)[0], rt) || (0, ZQ.b)(Mt.words, Xt.message.text)) return null;
+                           return void 0 === GZ || "broadcastMessage" === GZ === (null === ZZ.player) && (null === ZZ.player || (0, nJ.q)(ZZ.player, fZ.line, QZ, aZ))
+                         }(vZ, nZ.read, lk(nZ.message.where)[0], fZ) || (0, nJ.c)(vZ.words, nZ.message.text)) return null;
```

#### 2248. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24663-L24664` → after: `L24621-L24622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24621-L24622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24621-L24622) · [Before (L24663-L24664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24663-L24664)

```diff
-                         jt = null !== Zt.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${Zt.numberWord}s?\b`, "i").test(Wt),
-                         Pt = null === Zt.numberWord || jt ? new Set : new Set((0, qN.p)(Wt).filter((tt => !/\d\s*%/.test(tt))).flatMap((tt => [...tt.matchAll(new RegExp(String.raw`\b${Zt.numberWord}\s*:?\s*(\d{1,3})\b${lu}`, "gi"))].map((tt => tt[1])))));
+                         WZ = null !== oZ.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${oZ.numberWord}s?\b`, "i").test(qZ),
+                         SZ = null === oZ.numberWord || WZ ? new Set : new Set((0, TG.m)(qZ).filter((ZZ => !/\d\s*%/.test(ZZ))).flatMap((ZZ => [...ZZ.matchAll(new RegExp(String.raw`\b${oZ.numberWord}\s*:?\s*(\d{1,3})\b${Rk}`, "gi"))].map((ZZ => ZZ[1])))));
```

#### 2249. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24666` → after: `L24624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24624) · [Before (L24666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24666)

```diff
-                       const ct = null !== (Bt = null === Ot || void 0 === Ot ? void 0 : Ot[2]) && void 0 !== Bt ? Bt : 1 === Pt.size ? [...Pt][0] : null;
+                       const LZ = null !== (QZ = null === AZ || void 0 === AZ ? void 0 : AZ[2]) && void 0 !== QZ ? QZ : 1 === SZ.size ? [...SZ][0] : null;
```

#### 2250. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24675` → after: `L24633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24633) · [Before (L24675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24675)

```diff
-                       })) && xJ.test(tt), pt = null !== (kt = Zt.mention) && void 0 !== kt ? kt : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+                       })) && KV.test(ZZ), EZ = null !== (aZ = oZ.mention) && void 0 !== aZ ? aZ : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2251. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24679-L24681` → after: `L24637-L24639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24637-L24639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24637-L24639) · [Before (L24679-L24681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24679-L24681)

```diff
-                             Bt = null === rt ? tt : tt.slice(rt[0].length),
-                             kt = (null === rt ? (0, zN.r)(Bt, /\s+(?=[A-Z`"])/g, (0, zN.p)(".!?")) : [Bt]).some((tt => {
-                               const rt = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(tt) ? `${st} ${tt}` : tt;
+                             QZ = null === fZ ? ZZ : ZZ.slice(fZ[0].length),
+                             aZ = (null === fZ ? (0, RG.t)(QZ, /\s+(?=[A-Z`"])/g, (0, RG.q)(".!?")) : [QZ]).some((ZZ => {
+                               const fZ = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(ZZ) ? `${tZ} ${ZZ}` : ZZ;
```

#### 2252. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24695` → after: `L24653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24653) · [Before (L24695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24695)

```diff
-                               literal: `${kt}${/[.!?]$/.test(kt)||""===kt?" ":". "}${rt}`
+                               literal: `${aZ}${/[.!?]$/.test(aZ)||""===aZ?" ":". "}${fZ}`
```

#### 2253. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24699` → after: `L24657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24657) · [Before (L24699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24699)

```diff
-                             literal: `. ${rt}`
+                             literal: `. ${fZ}`
```

#### 2254. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24710` → after: `L24668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24668) · [Before (L24710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24710)

```diff
-                           return Bt.map((tt => "literal" in tt ? (0, qN.W)(tt.literal, rt) : tt.code)).join(" + ")
+                           return QZ.map((ZZ => "literal" in ZZ ? (0, TG.Q)(ZZ.literal, fZ) : ZZ.code)).join(" + ")
```

#### 2255. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24712-L24713` → after: `L24670-L24671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24670-L24671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24670-L24671) · [Before (L24712-L24713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24712-L24713)

```diff
-                         Jt = `${mt.line.slice(0,mt.start)}${mt.isList?`[${ut}]`:ut}${mt.line.slice(mt.end)}`,
-                         At = null === ct ? Ut.map((tt => tt === Mt.line ? `${Mt.indent}${Jt}` : tt)) : [`${Mt.indent}if (${null!==(St=null===(Nt=Mt.condition)||void 0===Nt?void 0:Nt.trim())&&void 0!==St?St:`${Iu(Gu(ht))} === ${ct}`}) ${Jt}`, `${Mt.indent}else ${mt.line}`],
+                         kZ = `${MZ.line.slice(0,MZ.start)}${MZ.isList?`[${UZ}]`:UZ}${MZ.line.slice(MZ.end)}`,
+                         VZ = null === LZ ? KZ.map((ZZ => ZZ === vZ.line ? `${vZ.indent}${kZ}` : ZZ)) : [`${vZ.indent}if (${null!==(sZ=null===(GZ=vZ.condition)||void 0===GZ?void 0:GZ.trim())&&void 0!==sZ?sZ:`${jk(Bk(bZ))} === ${LZ}`}) ${kZ}`, `${vZ.indent}else ${MZ.line}`],
```

#### 2256. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24715` → after: `L24673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24673) · [Before (L24715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24715)

```diff
-                         zt = Ct ? `Change your ${Zt.noun} message (${bt}) to "${Mt.words}"${qt}` : `Change your ${Zt.noun} message (${bt}) so ${null===ct?"":`at ${Zt.numberWord} ${ct} `}it also says "${Mt.words}"${qt}`,
+                         YZ = iZ ? `Change your ${oZ.noun} message (${eZ}) to "${vZ.words}"${DZ}` : `Change your ${oZ.noun} message (${eZ}) so ${null===LZ?"":`at ${oZ.numberWord} ${LZ} `}it also says "${vZ.words}"${DZ}`,
```

#### 2257. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24734` → after: `L24692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24692) · [Before (L24734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24734)

```diff
-                       const kt = null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.messages) && void 0 !== Bt ? Bt : [];
+                       const aZ = null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.messages) && void 0 !== QZ ? QZ : [];
```

#### 2258. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24759` → after: `L24717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24717) · [Before (L24759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24759)

```diff
-                         return fJ(null !== St && void 0 !== St ? St : Nt, void 0 === gt ? Yt ? "players coming back" : "keeping players" : Yt ? "how many players come back" : "how many players stay")
+                         return oV(null !== sZ && void 0 !== sZ ? sZ : GZ, void 0 === pZ ? rZ ? "players coming back" : "keeping players" : rZ ? "how many players come back" : "how many players stay")
```

#### 2259. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24773-L24774` → after: `L24731-L24732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24731-L24732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24731-L24732) · [Before (L24773-L24774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24773-L24774)

```diff
-                           const St = null !== (Bt = tt.match(QJ)) && void 0 !== Bt ? Bt : [],
-                             Nt = null !== (kt = rt.match(QJ)) && void 0 !== kt ? kt : [],
+                           const sZ = null !== (QZ = ZZ.match(bV)) && void 0 !== QZ ? QZ : [],
+                             GZ = null !== (aZ = fZ.match(bV)) && void 0 !== aZ ? aZ : [],
```

#### 2260. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24787` → after: `L24745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24745) · [Before (L24787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24787)

```diff
-                           return "" === Yt ? Lt : [...Lt, Yt]
+                           return "" === rZ ? yZ : [...yZ, rZ]
```

#### 2261. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24812` → after: `L24770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24770) · [Before (L24812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24812)

```diff
-                           St.set(dt.name, (null !== (Nt = St.get(dt.name)) && void 0 !== Nt ? Nt : 0) + 1)
+                           sZ.set(gZ.name, (null !== (GZ = sZ.get(gZ.name)) && void 0 !== GZ ? GZ : 0) + 1)
```

#### 2262. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24817` → after: `L24775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24775) · [Before (L24817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24817)

```diff
-                           const tt = (0, QD.u)(dt.value),
+                           const ZZ = (0, SN.A)(gZ.value),
```

#### 2263. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24819-L24821` → after: `L24777-L24779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24777-L24779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24777-L24779) · [Before (L24819-L24821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24819-L24821)

```diff
-                             xt = (0, qN.z)(dt.name),
-                             nt = null !== (gt = dt.usedIn) && void 0 !== gt ? gt : "",
-                             Ut = void 0 === Nt ? null : null !== (Lt = RD(Nt)) && void 0 !== Lt ? Lt : null;
+                             IZ = (0, TG.w)(gZ.name),
+                             CZ = null !== (pZ = gZ.usedIn) && void 0 !== pZ ? pZ : "",
+                             KZ = void 0 === GZ ? null : null !== (yZ = ag(GZ)) && void 0 !== yZ ? yZ : null;
```

#### 2264. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24828` → after: `L24786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24786) · [Before (L24828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24828)

```diff
-                             value: null !== (Yt = null === Nt || void 0 === Nt ? void 0 : Nt.value) && void 0 !== Yt ? Yt : tt,
+                             value: null !== (rZ = null === GZ || void 0 === GZ ? void 0 : GZ.value) && void 0 !== rZ ? rZ : ZZ,
```

#### 2265. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24830` → after: `L24788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24788) · [Before (L24830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24830)

```diff
-                             codeKind: null === it ? Ut : null,
+                             codeKind: null === uZ ? KZ : null,
```

#### 2266. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24832` → after: `L24790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24790) · [Before (L24832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24832)

```diff
-                             hazard: null !== (Dt = null === it || void 0 === it ? void 0 : it.hazard) && void 0 !== Dt ? Dt : null,
+                             hazard: null !== (NZ = null === uZ || void 0 === uZ ? void 0 : uZ.hazard) && void 0 !== NZ ? NZ : null,
```

#### 2267. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24836` → after: `L24794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24794) · [Before (L24836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24836)

```diff
-                           const ft = (0, QD.B)(dt.name, kt);
+                           const zZ = (0, SN.C)(gZ.name, aZ);
```

#### 2268. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24840` → after: `L24798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24798) · [Before (L24840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24840)

```diff
-                       }(Nt), it), Kt = md(wj(Nt), it), Zt = null !== (Bt = null === gt || void 0 === gt ? void 0 : gt.places) && void 0 !== Bt ? Bt : XJ, Xt = null !== (kt = null === Yt || void 0 === Yt ? void 0 : Yt.grounds) && void 0 !== kt ? kt : null, Qt = (() => {
+                       }(GZ), uZ), hZ = tg(cW(GZ), uZ), oZ = null !== (QZ = null === pZ || void 0 === pZ ? void 0 : pZ.places) && void 0 !== QZ ? QZ : cV, nZ = null !== (aZ = null === rZ || void 0 === rZ ? void 0 : rZ.grounds) && void 0 !== aZ ? aZ : null, JZ = (() => {
```

#### 2269. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24861` → after: `L24819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24819) · [Before (L24861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24861)

```diff
-                                 const rt = (null !== (St = kt.get(tt.name)) && void 0 !== St ? St : []).filter((tt => JSON.stringify(tt.selection) !== JSON.stringify(Wt.selection)));
+                                 const fZ = (null !== (sZ = aZ.get(ZZ.name)) && void 0 !== sZ ? sZ : []).filter((ZZ => JSON.stringify(ZZ.selection) !== JSON.stringify(qZ.selection)));
```

#### 2270. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24873` → after: `L24831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24831) · [Before (L24873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24873)

```diff
-                             const [gt, [Lt]] = Nt[0], Yt = new RegExp(`${(0,qN.i)(gt)}(?![\\w$])`);
+                             const [pZ, [yZ]] = GZ[0], rZ = new RegExp(`${(0,TG.e)(pZ)}(?![\\w$])`);
```

#### 2271. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24887` → after: `L24845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24845) · [Before (L24887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24887)

```diff
-                               if (Dt || !dt || /^\s*[#|]/.test(ft) || NW.test(ft) || 0 === (0, zN.d)(ft.replace(/\[\[[^\]\n]+\]\]/g, " "), Yt, zN.m).length) continue;
+                               if (NZ || !gZ || /^\s*[#|]/.test(zZ) || aq.test(zZ) || 0 === (0, RG.h)(zZ.replace(/\[\[[^\]\n]+\]\]/g, " "), rZ, RG.o).length) continue;
```

#### 2272. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24892` → after: `L24850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24850) · [Before (L24892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24892)

```diff
-                               const rt = null !== (nt = null === (Ut = SW.exec(ft)) || void 0 === Ut ? void 0 : Ut[0].length) && void 0 !== nt ? nt : 0,
+                               const fZ = null !== (CZ = null === (KZ = Qq.exec(zZ)) || void 0 === KZ ? void 0 : KZ[0].length) && void 0 !== CZ ? CZ : 0,
```

#### 2273. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24900` → after: `L24858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24858) · [Before (L24900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24900)

```diff
-                                 Nt = St + (null !== (Mt = null === (it = uO.exec(ft.slice(St))) || void 0 === it ? void 0 : it[0].length) && void 0 !== Mt ? Mt : 0),
+                                 GZ = sZ + (null !== (vZ = null === (uZ = kA.exec(zZ.slice(sZ))) || void 0 === uZ ? void 0 : uZ[0].length) && void 0 !== vZ ? vZ : 0),
```

#### 2274. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24902-L24903` → after: `L24860-L24861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24860-L24861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24860-L24861) · [Before (L24902-L24903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24902-L24903)

```diff
-                                 Kt = `${JO(Lt)} [[Heatmap]].`;
-                               return xt[Wt] = `${ft.slice(0,Nt)}${gt} ${Kt}${ft.slice(Nt)}`, {
+                                 hZ = `${VA(yZ)} [[Heatmap]].`;
+                               return IZ[qZ] = `${zZ.slice(0,GZ)}${pZ} ${hZ}${zZ.slice(GZ)}`, {
```

#### 2275. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L24919` → after: `L24877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R24877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L24877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/118.js#L24877) · [Before (L24919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/118.js#L24919)

```diff
-                           }(Yt.markdown, [...null !== nt && void 0 !== nt ? nt : [], ...null !== Ut && void 0 !== Ut ? Ut : []], Nt);
+                           }(rZ.markdown, [...null !== CZ && void 0 !== CZ ? CZ : [], ...null !== KZ && void 0 !== KZ ? KZ : []], GZ);
```
