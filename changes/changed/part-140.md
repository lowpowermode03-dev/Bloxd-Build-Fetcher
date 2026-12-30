# Changed — Bundle Modifications Report (Part 140 / 142)

- **Updated at**: `2026-12-31T04:02 JST`
- **Part**: `140 / 142` (**430** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 139](part-139.md) · [Part 141 →](part-141.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (f61kqq.249dffbe → 1snwdh.321deb68 · continued)

- **File**: `bundles/bloxd.io/main.js` (2331 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1255. `bundles/bloxd.io/main.js` (Changed code · before: `L23034` → after: `L23044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23044) · [Before (L23034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23034)

```diff
-                 return Ym.currentUrl.removeSearchParam(Km), Ym.currentUrl.removeSearchParam(ym), (0, nm.isMobileApp)() && Fm(mm) ? (cm.i.setItem(em, mm), mm) : (console.warn("Ignoring a mobile app install the analytics server would reject, or passed outside the apps", mm), null)
+                 return nD.currentUrl.removeSearchParam(ID), nD.currentUrl.removeSearchParam(uD), (0, TD.isMobileApp)() && SD(DD) ? (sD.j.setItem(yD, DD), DD) : (console.warn("Ignoring a mobile app install the analytics server would reject, or passed outside the apps", DD), null)
```

#### 1256. `bundles/bloxd.io/main.js` (Changed code · before: `L23036-L23037` → after: `L23046-L23047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23046-L23047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23046-L23047) · [Before (L23036-L23037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23036-L23037)

```diff
-               const mm = cm.i.getItem(em);
-               return (0, nm.isMobileApp)() && Fm(mm) ? mm : null
+               const DD = sD.j.getItem(yD);
+               return (0, TD.isMobileApp)() && SD(DD) ? DD : null
```

#### 1257. `bundles/bloxd.io/main.js` (Changed code · before: `L23042-L23043` → after: `L23052-L23053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23052-L23053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23052-L23053) · [Before (L23042-L23043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23042-L23043)

```diff
-               const mm = cm.i.getItem(xm);
-               return gm.siteUsed === Qm && "string" === typeof mm && am.test(mm) ? mm : null
+               const DD = sD.j.getItem(ED);
+               return vD.siteUsed === aD && "string" === typeof DD && cD.test(DD) ? DD : null
```

#### 1258. `bundles/bloxd.io/main.js` (Changed code · before: `L23046` → after: `L23056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23056) · [Before (L23046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23046)

```diff
-             return Ym.currentUrl.removeSearchParam(mm), gm.siteUsed === Qm && am.test(Om) ? (cm.i.setItem(xm, Om), Om) : (cm.i.removeItem(xm), console.warn(`Ignoring ${Xm} that analytics would refuse, or passed outside ${Qm}`, Om), null)
+             return nD.currentUrl.removeSearchParam(DD), vD.siteUsed === aD && cD.test(kD) ? (sD.j.setItem(ED, kD), kD) : (sD.j.removeItem(ED), console.warn(`Ignoring ${mD} that analytics would refuse, or passed outside ${aD}`, kD), null)
```

#### 1259. `bundles/bloxd.io/main.js` (Changed code · before: `L23061` → after: `L23071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23071) · [Before (L23061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23061)

```diff
-             } = null !== mm && void 0 !== mm ? mm : {}, gm = mm => "string" === typeof mm && Xm.j.test(mm) ? mm : "", Ym = {
+             } = null !== DD && void 0 !== DD ? DD : {}, vD = DD => "string" === typeof DD && mD.e.test(DD) ? DD : "", nD = {
```

#### 1260. `bundles/bloxd.io/main.js` (Changed code · before: `L23065` → after: `L23075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23075) · [Before (L23065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23065)

```diff
-             return "string" === typeof nm && (0, Om.g)(am.Y, nm) && (Ym.playServices = nm), "" === Ym.maker && "" === Ym.model && void 0 === Ym.playServices ? null : Ym
+             return "string" === typeof TD && (0, kD.f)(cD.Z, TD) && (nD.playServices = TD), "" === nD.maker && "" === nD.model && void 0 === nD.playServices ? null : nD
```

#### 1261. `bundles/bloxd.io/main.js` (Changed code · before: `L23070` → after: `L23080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23080) · [Before (L23070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23070)

```diff
-               if (null === xm && null === Qm && null === am) return "mobileAndroid" === gm.siteUsed ? Jm(cm.i.getItem(tm)) : null;
+               if (null === ED && null === aD && null === cD) return "mobileAndroid" === vD.siteUsed ? WD(sD.j.getItem(bD)) : null;
```

#### 1262. `bundles/bloxd.io/main.js` (Changed code · before: `L23077` → after: `L23087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23087) · [Before (L23077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23077)

```diff
-               return null === Xm ? (cm.i.removeItem(tm), console.warn("Ignoring a device passed outside the Android app, or none analytics would take", {
+               return null === mD ? (sD.j.removeItem(bD), console.warn("Ignoring a device passed outside the Android app, or none analytics would take", {
```

#### 1263. `bundles/bloxd.io/main.js` (Changed code · before: `L23081` → after: `L23091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23091) · [Before (L23081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23081)

```diff
-               }), null) : (cm.i.setItem(tm, Xm), Xm)
+               }), null) : (sD.j.setItem(bD, mD), mD)
```

#### 1264. `bundles/bloxd.io/main.js` (Changed code · before: `L23083` → after: `L23093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23093) · [Before (L23083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23083)

```diff
-             Zm = bm ? Dm("installReferrer", "mobileAppInstallReferrer", "mobileAndroid", am.M, "an install referrer") : null,
+             MD = CD ? jD("installReferrer", "mobileAppInstallReferrer", "mobileAndroid", cD.P, "an install referrer") : null,
```

#### 1265. `bundles/bloxd.io/main.js` (Changed code · before: `L23094` → after: `L23104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23104) · [Before (L23094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23094)

```diff
-             return null === mm ? null : (0, Om.g)(km, mm) ? mm : (console.warn("Ignoring an unknown renderer gone reason from the app", mm), null)
+             return null === DD ? null : (0, kD.f)(AD, DD) ? DD : (console.warn("Ignoring an unknown renderer gone reason from the app", DD), null)
```

#### 1266. `bundles/bloxd.io/main.js` (Changed code · before: `L23101` → after: `L23111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23111) · [Before (L23101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23101)

```diff
-             return (0, Om.g)(om, Qm) ? {
+             return (0, kD.f)(PD, aD) ? {
```

#### 1267. `bundles/bloxd.io/main.js` (Changed code · before: `L23116` → after: `L23126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23126) · [Before (L23116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23116)

```diff
-         }, , , , (mm, xm, Qm) => {
+         }, , , , , (DD, ED, aD) => {
```

#### 1268. `bundles/bloxd.io/main.js` (Changed code · before: `L23118` → after: `L23128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23128) · [Before (L23118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23118)

```diff
-             c: () => gm,
+             b: () => vD,
```

#### 1269. `bundles/bloxd.io/main.js` (Changed code · before: `L23120-L23121` → after: `L23130-L23131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23130-L23131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23130-L23131) · [Before (L23120-L23121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23120-L23121)

```diff
-             g: () => Om,
-             i: () => nm
+             f: () => kD,
+             h: () => TD
```

#### 1270. `bundles/bloxd.io/main.js` (Changed code · before: `L23123` → after: `L23133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23133) · [Before (L23123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23123)

```diff
-           var am = Qm(892);
+           var cD = aD(866);
```

#### 1271. `bundles/bloxd.io/main.js` (Changed code · before: `L23141` → after: `L23151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23151) · [Before (L23141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23141)

```diff
-               this.errors.push(`${this.where}${mm}`)
+               this.errors.push(`${this.where}${DD}`)
```

#### 1272. `bundles/bloxd.io/main.js` (Changed code · before: `L23144` → after: `L23154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23154) · [Before (L23144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23144)

```diff
-               for (const xm of Object.keys(this.fields)) mm.includes(xm) || this.fail(`unknown field ${JSON.stringify(xm)}`)
+               for (const ED of Object.keys(this.fields)) DD.includes(ED) || this.fail(`unknown field ${JSON.stringify(ED)}`)
```

#### 1273. `bundles/bloxd.io/main.js` (Changed code · before: `L23151-L23152` → after: `L23161-L23162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23161-L23162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23161-L23162) · [Before (L23151-L23152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23151-L23152)

```diff
-               const Xm = null !== (am = this.fields[mm]) && void 0 !== am ? am : Qm;
-               return "string" === typeof Xm && xm.test(Xm) ? Xm : (this.fail(`${mm} must be a string matching ${String(xm)}`), "")
+               const mD = null !== (cD = this.fields[DD]) && void 0 !== cD ? cD : aD;
+               return "string" === typeof mD && ED.test(mD) ? mD : (this.fail(`${DD} must be a string matching ${String(ED)}`), "")
```

#### 1274. `bundles/bloxd.io/main.js` (Changed code · before: `L23156` → after: `L23166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23166) · [Before (L23156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23156)

```diff
-               const Om = null !== (Xm = this.fields[mm]) && void 0 !== Xm ? Xm : am;
+               const kD = null !== (mD = this.fields[DD]) && void 0 !== mD ? mD : cD;
```

#### 1275. `bundles/bloxd.io/main.js` (Changed code · before: `L23159` → after: `L23169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23169) · [Before (L23159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23159)

```diff
-               }(Om, xm, Qm) ? Om : (this.fail(`${mm} must be a whole number from ${xm} to ${Qm}`), xm)
+               }(kD, ED, aD) ? kD : (this.fail(`${DD} must be a whole number from ${ED} to ${aD}`), ED)
```

#### 1276. `bundles/bloxd.io/main.js` (Changed code · before: `L23163` → after: `L23173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23173) · [Before (L23163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23163)

```diff
-               return null === (null !== (am = this.fields[mm]) && void 0 !== am ? am : null) ? null : this.whole(mm, xm, Qm)
+               return null === (null !== (cD = this.fields[DD]) && void 0 !== cD ? cD : null) ? null : this.whole(DD, ED, aD)
```

#### 1277. `bundles/bloxd.io/main.js` (Changed code · before: `L23168` → after: `L23178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23178) · [Before (L23168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23168)

```diff
-               void 0 !== xm && this.fail(`${mm} must be true or false`)
+               void 0 !== ED && this.fail(`${DD} must be true or false`)
```

#### 1278. `bundles/bloxd.io/main.js` (Changed code · before: `L23173` → after: `L23183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23183) · [Before (L23173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23173)

```diff
-               return Om(xm, am) ? am : ((Qm || void 0 !== am && null !== am) && this.fail(`${mm} must be one of ${xm.join(", ")}`), null)
+               return kD(ED, cD) ? cD : ((aD || void 0 !== cD && null !== cD) && this.fail(`${DD} must be one of ${ED.join(", ")}`), null)
```

#### 1279. `bundles/bloxd.io/main.js` (Changed code · before: `L23182-L23183` → after: `L23192-L23193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23192-L23193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23192-L23193) · [Before (L23182-L23183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23182-L23183)

```diff
-                 const Xm = xm instanceof RegExp ? `strings matching ${String(xm)}` : `values from ${xm.join(", ")}`;
-                 this.fail(`${mm} must be a list of ${am} to ${Qm} distinct ${Xm}`)
+                 const mD = ED instanceof RegExp ? `strings matching ${String(ED)}` : `values from ${ED.join(", ")}`;
+                 this.fail(`${DD} must be a list of ${cD} to ${aD} distinct ${mD}`)
```

#### 1280. `bundles/bloxd.io/main.js` (Changed code · before: `L23199` → after: `L23209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23209) · [Before (L23199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23199)

```diff
-               this.fail(`${mm} must be {min?, max?}, numbers with min no more than max`)
+               this.fail(`${DD} must be {min?, max?}, numbers with min no more than max`)
```

#### 1281. `bundles/bloxd.io/main.js` (Changed code · before: `L23204-L23205` → after: `L23214-L23215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23214-L23215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23214-L23215) · [Before (L23204-L23205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23204-L23205)

```diff
-               const am = null !== (xm = this.fields[mm]) && void 0 !== xm ? xm : Qm ? null : {};
-               return Xm(am) || this.fail(`${mm} must be an object`), new gm(Xm(am) ? am : {}, `${this.where}${mm}.`, this.errors)
+               const cD = null !== (ED = this.fields[DD]) && void 0 !== ED ? ED : aD ? null : {};
+               return mD(cD) || this.fail(`${DD} must be an object`), new vD(mD(cD) ? cD : {}, `${this.where}${DD}.`, this.errors)
```

#### 1282. `bundles/bloxd.io/main.js` (Changed code · before: `L23209` → after: `L23219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23219) · [Before (L23209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23209)

```diff
-               return !Array.isArray(am) || am.length < xm || am.length > Qm || !am.every(Xm) ? (this.fail(`${mm} must be a list of ${xm} to ${Qm} objects`), []) : am.map(((xm, Qm) => new gm(xm, `${this.where}${mm}[${Qm}].`, this.errors)))
+               return !Array.isArray(cD) || cD.length < ED || cD.length > aD || !cD.every(mD) ? (this.fail(`${DD} must be a list of ${ED} to ${aD} objects`), []) : cD.map(((ED, aD) => new vD(ED, `${this.where}${DD}[${aD}].`, this.errors)))
```

#### 1283. `bundles/bloxd.io/main.js` (Changed code · before: `L23212` → after: `L23222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23222) · [Before (L23212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23212)

```diff
-         }, , , , (mm, xm, Qm) => {
+         }, , , , , (DD, ED, aD) => {
```

#### 1284. `bundles/bloxd.io/main.js` (Changed code · before: `L23215-L23216` → after: `L23225-L23226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23225-L23226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23225-L23226) · [Before (L23215-L23216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23215-L23216)

```diff
-             f: () => Pm,
-             h: () => tm,
+             e: () => eD,
+             i: () => bD,
```

#### 1285. `bundles/bloxd.io/main.js` (Changed code · before: `L23219-L23223` → after: `L23229-L23233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23229-L23233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23229-L23233) · [Before (L23219-L23223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23219-L23223)

```diff
-           var am = Qm(454),
-             Xm = Qm(1067),
-             Om = Qm(32),
-             nm = Qm(1070),
-             gm = Qm(1027);
+           var cD = aD(442),
+             mD = aD(1080),
+             kD = aD(44),
+             TD = aD(1089),
+             vD = aD(1032);
```

#### 1286. `bundles/bloxd.io/main.js` (Changed code · before: `L23230` → after: `L23240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23240) · [Before (L23230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23230)

```diff
-             return mm ? (Xm = xm, ym.includes(Xm) ? xm : Qm ? am ? "bothNoticeDue" : "packNoticeDue" : am ? "webGpuNoticeDue" : null) : null;
+             return DD ? (mD = ED, uD.includes(mD) ? ED : aD ? cD ? "bothNoticeDue" : "packNoticeDue" : cD ? "webGpuNoticeDue" : null) : null;
```

#### 1287. `bundles/bloxd.io/main.js` (Changed code · before: `L23237` → after: `L23247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23247) · [Before (L23237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23237)

```diff
-             return "packsOnly" === mm ? cm : Ym
+             return "packsOnly" === DD ? sD : nD
```

#### 1288. `bundles/bloxd.io/main.js` (Changed code · before: `L23244-L23247` → after: `L23254-L23257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23254-L23257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23254-L23257) · [Before (L23244-L23247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23244-L23247)

```diff
-                 Qm = Om.f.getItem(xm),
-                 Ym = "guard" === mm && (!0 === Om.f.getItem(am.Uc) || !0 === Om.f.getItem(nm.e)),
-                 cm = !(!0 === Om.f.getItem(Km)) && !0 === Om.f.getItem(Xm.c);
-               Fm = em(null !== mm, Qm, cm, Ym), null !== Fm && Fm !== Qm && ("guard" === mm && (Om.f.removeItem(am.Uc), (0, gm.b)(), Om.f.removeItem(nm.e)), Om.f.setItem(xm, Fm))
+                 aD = kD.h.getItem(ED),
+                 nD = "guard" === DD && (!0 === kD.h.getItem(cD.Fc) || !0 === kD.h.getItem(TD.e)),
+                 sD = !(!0 === kD.h.getItem(ID)) && !0 === kD.h.getItem(mD.e);
+               SD = yD(null !== DD, aD, sD, nD), null !== SD && SD !== aD && ("guard" === DD && (kD.h.removeItem(cD.Fc), (0, vD.c)(), kD.h.removeItem(TD.e)), kD.h.setItem(ED, SD))
```

#### 1289. `bundles/bloxd.io/main.js` (Changed code · before: `L23263` → after: `L23273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23273) · [Before (L23263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23263)

```diff
-             null !== mm && ("webGpu" !== mm && Om.f.setItem(Km, !0), Fm = "paused", Om.f.setItem(Vm(bm), Fm))
+             null !== DD && ("webGpu" !== DD && kD.h.setItem(ID, !0), SD = "paused", kD.h.setItem(FD(CD), SD))
```

#### 1290. `bundles/bloxd.io/main.js` (Changed code · before: `L23265` → after: `L23275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23275) · [Before (L23265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23265)

```diff
-         }, , , , (mm, xm, Qm) => {
+         }, , , , , , , , (DD, ED, aD) => {
```

#### 1291. `bundles/bloxd.io/main.js` (Changed code · before: `L23267-L23269` → after: `L23277-L23279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23277-L23279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23277-L23279) · [Before (L23267-L23269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23267-L23269)

```diff
-             c: () => Xm,
-             g: () => gm,
-             k: () => nm
+             e: () => mD,
+             h: () => vD,
+             i: () => TD
```

#### 1292. `bundles/bloxd.io/main.js` (Changed code · before: `L23271` → after: `L23281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23281) · [Before (L23271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23271)

```diff
-           var am = Qm(32);
+           var cD = aD(44);
```

#### 1293. `bundles/bloxd.io/main.js` (Changed code · before: `L23276` → after: `L23286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23286) · [Before (L23276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23276)

```diff
-             null === mm ? am.f.removeItem(Xm) : am.f.setItem(Xm, "none" !== mm), "builtIn" === mm ? am.f.setItem(Om, !0) : am.f.removeItem(Om)
+             null === DD ? cD.h.removeItem(mD) : cD.h.setItem(mD, "none" !== DD), "builtIn" === DD ? cD.h.setItem(kD, !0) : cD.h.removeItem(kD)
```

#### 1294. `bundles/bloxd.io/main.js` (Changed code · before: `L23280` → after: `L23290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23290) · [Before (L23280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23280)

```diff
-             return !0 === am.f.getItem(Om)
+             return !0 === cD.h.getItem(kD)
```

#### 1295. `bundles/bloxd.io/main.js` (Changed code · before: `L23282` → after: `L23292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23292) · [Before (L23282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23282)

```diff
-         }, , , (mm, xm, Qm) => {
+         }, , , , , , , , , (DD, ED, aD) => {
```

#### 1296. `bundles/bloxd.io/main.js` (Changed code · before: `L23287` → after: `L23297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23297) · [Before (L23287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23287)

```diff
-         }, , , (mm, xm, Qm) => {
+         }, , , , , , , , (DD, ED, aD) => {
```

#### 1297. `bundles/bloxd.io/main.js` (Changed code · before: `L23289` → after: `L23299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23299) · [Before (L23289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23289)

```diff
-             e: () => Xm
+             b: () => mD
```

#### 1298. `bundles/bloxd.io/main.js` (Changed code · before: `L23291-L23292` → after: `L23301-L23302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23301-L23302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23301-L23302) · [Before (L23291-L23292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23291-L23292)

```diff
-           var am = Qm(972);
-           const Xm = "undefined" !== typeof navigator && (Om = navigator.userAgent, (0, am.e)(Om));
+           var cD = aD(963);
+           const mD = "undefined" !== typeof navigator && (kD = navigator.userAgent, (0, cD.f)(kD));
```

#### 1299. `bundles/bloxd.io/main.js` (Changed code · before: `L23294` → after: `L23304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23304) · [Before (L23294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23294)

```diff
-         }, , , , , (mm, xm, Qm) => {
+         }, , , , , , , , (DD, ED, aD) => {
```

#### 1300. `bundles/bloxd.io/main.js` (Changed code · before: `L23298` → after: `L23308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23308) · [Before (L23298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23298)

```diff
-           var am = Qm(89);
+           var cD = aD(104);
```

#### 1301. `bundles/bloxd.io/main.js` (Changed code · before: `L23321-L23322` → after: `L23331-L23332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23331-L23332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23331-L23332) · [Before (L23321-L23322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23321-L23322)

```diff
-                 const Qm = null !== (mm = navigator.userAgentData) && void 0 !== mm ? mm : null;
-                 return Om((0, am.pageOperatingSystem)(), null !== (xm = navigator.userAgent) && void 0 !== xm ? xm : "", Qm)
+                 const aD = null !== (DD = navigator.userAgentData) && void 0 !== DD ? DD : null;
+                 return kD((0, cD.pageOperatingSystem)(), null !== (ED = navigator.userAgent) && void 0 !== ED ? ED : "", aD)
```

#### 1302. `bundles/bloxd.io/main.js` (Changed code · before: `L23328` → after: `L23338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23338) · [Before (L23328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23328)

```diff
-         }, , , , , , , , (mm, xm, Qm) => {
+         }, , , , , , (DD, ED, aD) => {
```

#### 1303. `bundles/bloxd.io/main.js` (Changed code · before: `L23330` → after: `L23340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23340) · [Before (L23330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23330)

```diff
-             c: () => am
+             d: () => cD
```

#### 1304. `bundles/bloxd.io/main.js` (Changed code · before: `L23337` → after: `L23347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23347) · [Before (L23337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23337)

```diff
-         }, , , , , , , , , (mm, xm, Qm) => {
+         }, , , , (DD, ED, aD) => {
```

#### 1305. `bundles/bloxd.io/main.js` (Changed code · before: `L23339-L23340` → after: `L23349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23349) · [Before (L23339-L23340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23339-L23340)

```diff
-             b: () => nm,
-             d: () => am,
+             c: () => TD,
```

#### 1306. `bundles/bloxd.io/main.js` (Changed code · before: `L23342` → after: `L23351-L23352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23351-L23352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23351-L23352) · [Before (L23342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23342)

```diff
-             i: () => Xm
+             f: () => kD,
+             j: () => mD
```

#### 1307. `bundles/bloxd.io/main.js` (Changed code · before: `L23348` → after: `L23358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23358) · [Before (L23348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23348)

```diff
-         }, , , , , (mm, xm, Qm) => {
+         }, , , (DD, ED, aD) => {
```

#### 1308. `bundles/bloxd.io/main.js` (Changed code · before: `L23352-L23353` → after: `L23362-L23363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23362-L23363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23362-L23363) · [Before (L23352-L23353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23352-L23353)

```diff
-           var am = Qm(32),
-             Xm = Qm(1102);
+           var cD = aD(44),
+             mD = aD(1126);
```

#### 1309. `bundles/bloxd.io/main.js` (Changed code · before: `L23360-L23361` → after: `L23370-L23371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23370-L23371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23370-L23371) · [Before (L23360-L23361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23360-L23361)

```diff
-                 const mm = am.f.getItem(this.options.storageKey);
-                 this.options.isCohort(mm) ? this.decided = mm : (this.decided = this.decideAtBoot(), this.final = Xm.i.then((mm => {
+                 const DD = cD.h.getItem(this.options.storageKey);
+                 this.options.isCohort(DD) ? this.decided = DD : (this.decided = this.decideAtBoot(), this.final = mD.m.then((DD => {
```

#### 1310. `bundles/bloxd.io/main.js` (Changed code · before: `L23371` → after: `L23381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23381) · [Before (L23371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23371)

```diff
-               const mm = this.options.decide(Xm.u),
+               const DD = this.options.decide(mD.A),
```

#### 1311. `bundles/bloxd.io/main.js` (Changed code · before: `L23373` → after: `L23383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23383) · [Before (L23373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23373)

```diff
-               return null === xm || this.storageKeeps(mm) ? mm : xm
+               return null === ED || this.storageKeeps(DD) ? DD : ED
```

#### 1312. `bundles/bloxd.io/main.js` (Changed code · before: `L23378-L23379` → after: `L23388-L23389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23388-L23389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23388-L23389) · [Before (L23378-L23379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23378-L23379)

```diff
-                 Xm = am.f.setItem(this.options.storageKey, xm);
-               this.decided = Xm || null === Qm ? xm : Qm
+                 mD = cD.h.setItem(this.options.storageKey, ED);
+               this.decided = mD || null === aD ? ED : aD
```

#### 1313. `bundles/bloxd.io/main.js` (Changed code · before: `L23382-L23383` → after: `L23392-L23393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23392-L23393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23392-L23393) · [Before (L23382-L23383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23382-L23383)

```diff
-               const xm = am.f.setItem(this.options.storageKey, mm);
-               return am.f.removeItem(this.options.storageKey), xm
+               const ED = cD.h.setItem(this.options.storageKey, DD);
+               return cD.h.removeItem(this.options.storageKey), ED
```

#### 1314. `bundles/bloxd.io/main.js` (Changed code · before: `L23386` → after: `L23396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23396) · [Before (L23386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23386)

```diff
-         }, , (mm, xm, Qm) => {
+         }, , , , , , , , (DD, ED, aD) => {
```

#### 1315. `bundles/bloxd.io/main.js` (Changed code · before: `L23397` → after: `L23403-L23404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23403-L23404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23403-L23404) · [Before (L23397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23397)

```diff
-             q: () => vx,
+             r: () => mE,
+             t: () => gD,
```

#### 1316. `bundles/bloxd.io/main.js` (Changed code · before: `L23400` → after: `L23408-L23410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23408-L23410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23408-L23410) · [Before (L23400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23400)

```diff
-             A: () => cx
+             A: () => cE,
+             D: () => UD,
+             G: () => sE
```

#### 1317. `bundles/bloxd.io/main.js` (Changed code · before: `L23402-L23408` → after: `L23412-L23418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23412-L23418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23412-L23418) · [Before (L23402-L23408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23402-L23408)

```diff
-           var am = Qm(1125),
-             Xm = Qm(1108),
-             Om = Qm(824),
-             nm = Qm(1117),
-             gm = Qm(838),
-             Ym = Qm(32),
-             cm = Qm(1123);
+           var cD = aD(1153),
+             mD = aD(1135),
+             kD = aD(808),
+             TD = aD(1137),
+             vD = aD(820),
+             nD = aD(44),
+             sD = aD(1144);
```

#### 1318. `bundles/bloxd.io/main.js` (Changed code · before: `L23410-L23412` → after: `L23420-L23422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23420-L23422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23420-L23422) · [Before (L23410-L23412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23410-L23412)

```diff
-           var ym = Qm(89),
-             em = Qm(822),
-             Fm = Qm(857);
+           var uD = aD(104),
+             yD = aD(806),
+             SD = aD(837);
```

#### 1319. `bundles/bloxd.io/main.js` (Changed code · before: `L23430-L23431` → after: `L23440-L23441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23440-L23441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23440-L23441) · [Before (L23430-L23431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23430-L23431)

```diff
-             const xm = Ym.b.getItem(mm);
-             return (0, Ym.m)(xm) ? xm : null
+             const ED = nD.c.getItem(DD);
+             return (0, nD.v)(ED) ? ED : null
```

#### 1320. `bundles/bloxd.io/main.js` (Changed code · before: `L23435-L23436` → after: `L23445-L23446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23445-L23446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23445-L23446) · [Before (L23435-L23436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23435-L23436)

```diff
-             const mm = Ym.f.getItem(Dm);
-             return "string" === typeof mm ? mm : null
+             const DD = nD.h.getItem(jD);
+             return "string" === typeof DD ? DD : null
```

#### 1321. `bundles/bloxd.io/main.js` (Changed code · before: `L23449` → after: `L23459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23459) · [Before (L23449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23449)

```diff
-               xm = Ym.f.getItem(tm);
+               ED = nD.h.getItem(bD);
```

#### 1322. `bundles/bloxd.io/main.js` (Changed code · before: `L23452` → after: `L23462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23462) · [Before (L23452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23452)

```diff
-               recoveredGuestId: "string" === typeof xm ? xm : null
+               recoveredGuestId: "string" === typeof ED ? ED : null
```

#### 1323. `bundles/bloxd.io/main.js` (Changed code · before: `L23461` → after: `L23471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23471) · [Before (L23461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23461)

```diff
-             return (0, Fm.h)() && "crazygames" === em.siteUsed && (0, nm.h)(navigator.userAgent)
+             return (0, SD.d)() && "crazygames" === yD.siteUsed && (0, TD.j)(navigator.userAgent)
```

#### 1324. `bundles/bloxd.io/main.js` (Changed code · before: `L23469` → after: `L23479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23479) · [Before (L23469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23469)

```diff
-               if (null === mm || null === xm) return null !== mm && void 0 !== mm ? mm : xm;
+               if (null === DD || null === ED) return null !== DD && void 0 !== DD ? DD : ED;
```

#### 1325. `bundles/bloxd.io/main.js` (Changed code · before: `L23471-L23472` → after: `L23481-L23482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23481-L23482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23481-L23482) · [Before (L23471-L23472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23471-L23472)

```diff
-               return Qm > 0 && wm(xm, Nm()) > Qm ? xm : mm
-             }() : null) && void 0 !== Qm ? Qm : Tm(bm, tm)) && void 0 !== xm ? xm : dm()) && void 0 !== mm ? mm : rm()
+               return aD > 0 && RD(ED, JD()) > aD ? ED : DD
+             }() : null) && void 0 !== aD ? aD : GD(CD, bD)) && void 0 !== ED ? ED : KD()) && void 0 !== DD ? DD : tD()
```

#### 1326. `bundles/bloxd.io/main.js` (Changed code · before: `L23492` → after: `L23502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23502) · [Before (L23492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23492)

```diff
-             return hm(Ym.f.getItem(Zm))
+             return qD(nD.h.getItem(MD))
```

#### 1327. `bundles/bloxd.io/main.js` (Changed code · before: `L23500` → after: `L23510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23510) · [Before (L23500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23500)

```diff
-             return am === lm(mm.token) ? Qm : 0
+             return cD === iD(DD.token) ? aD : 0
```

#### 1328. `bundles/bloxd.io/main.js` (Changed code · before: `L23515` → after: `L23525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23525) · [Before (L23515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23515)

```diff
-             return null !== (mm = null === (xm = Gm()) || void 0 === xm ? void 0 : xm.token) && void 0 !== mm ? mm : null
+             return null !== (DD = null === (ED = QD()) || void 0 === ED ? void 0 : ED.token) && void 0 !== DD ? DD : null
```

#### 1329. `bundles/bloxd.io/main.js` (Changed code · before: `L23519` → after: `L23529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23529) · [Before (L23519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23519)

```diff
-             return (0, am.f)((0, Xm.g)(), (0, Xm.g)(), (0, Xm.g)())
+             return (0, cD.i)((0, mD.e)(), (0, mD.e)(), (0, mD.e)())
```

#### 1330. `bundles/bloxd.io/main.js` (Changed code · before: `L23524` → after: `L23534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23534) · [Before (L23524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23524)

```diff
-             return null !== (xm = null === (Qm = (0, am.b)(mm)) || void 0 === Qm ? void 0 : Qm.x) && void 0 !== xm ? xm : null
+             return null !== (ED = null === (aD = (0, cD.b)(DD)) || void 0 === aD ? void 0 : aD.x) && void 0 !== ED ? ED : null
```

#### 1331. `bundles/bloxd.io/main.js` (Changed code · before: `L23531` → after: `L23541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23541) · [Before (L23531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23531)

```diff
-             const Qm = null !== (mm = um) && void 0 !== mm ? mm : pm();
+             const aD = null !== (DD = VD) && void 0 !== DD ? DD : xD();
```

#### 1332. `bundles/bloxd.io/main.js` (Changed code · before: `L23537` → after: `L23547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23547) · [Before (L23537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23537)

```diff
-             Ym.b.setItem(mm, Qm.token, am), null !== Qm.recoveredGuestId ? Ym.b.setItem(xm, Qm.recoveredGuestId, am) : null !== om(xm) && Ym.b.removeItem(xm, am)
+             nD.c.setItem(DD, aD.token, cD), null !== aD.recoveredGuestId ? nD.c.setItem(ED, aD.recoveredGuestId, cD) : null !== PD(ED) && nD.c.removeItem(ED, cD)
```

#### 1333. `bundles/bloxd.io/main.js` (Changed code · before: `L23541` → after: `L23551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23551) · [Before (L23541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23541)

```diff
-             Ym.f.setItem(Dm, mm.token), null !== mm.recoveredGuestId ? Ym.f.setItem(tm, mm.recoveredGuestId) : Ym.f.removeItem(tm)
+             nD.h.setItem(jD, DD.token), null !== DD.recoveredGuestId ? nD.h.setItem(bD, DD.recoveredGuestId) : nD.h.removeItem(bD)
```

#### 1334. `bundles/bloxd.io/main.js` (Changed code · before: `L23545` → after: `L23555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23555) · [Before (L23545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23545)

```diff
-             Ym.b.removeItem(Vm), Ym.b.removeItem(Jm), Ym.b.removeItem(km)
+             nD.c.removeItem(FD), nD.c.removeItem(WD), nD.c.removeItem(AD)
```

#### 1335. `bundles/bloxd.io/main.js` (Changed code · before: `L23556` → after: `L23566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23566) · [Before (L23556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23556)

```diff
-             if (im(bm, tm, Om ? am : Xm), (0, Fm.h)()) {
+             if (fD(CD, bD, kD ? cD : mD), (0, SD.d)()) {
```

#### 1336. `bundles/bloxd.io/main.js` (Changed code · before: `L23560-L23561` → after: `L23570-L23571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23570-L23571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23570-L23571) · [Before (L23560-L23561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23560-L23561)

```diff
-                   const xm = `${Im()+1}.${lm(mm)}`;
-                   jm(), Ym.b.setItem(km, xm, Am), Ym.f.setItem(Zm, xm)
+                   const ED = `${XD()+1}.${iD(DD)}`;
+                   hD(), nD.c.setItem(AD, ED, wD), nD.h.setItem(MD, ED)
```

#### 1337. `bundles/bloxd.io/main.js` (Changed code · before: `L23565-L23567` → after: `L23575-L23577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23575-L23577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23575-L23577) · [Before (L23565-L23567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23565-L23567)

```diff
-                 null !== om(Vm) && Ym.b.removeItem(Vm, Am);
-                 null !== om(Jm) && Ym.b.removeItem(Jm, Am);
-                 null !== Sm() && (Ym.f.removeItem(Dm), Ym.f.removeItem(tm))
+                 null !== PD(FD) && nD.c.removeItem(FD, wD);
+                 null !== PD(WD) && nD.c.removeItem(WD, wD);
+                 null !== ND() && (nD.h.removeItem(jD), nD.h.removeItem(bD))
```

#### 1338. `bundles/bloxd.io/main.js` (Changed code · before: `L23581` → after: `L23591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23591) · [Before (L23581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23581)

```diff
-               accountId: null !== (xm = lm(mm)) && void 0 !== xm ? xm : void 0
+               accountId: null !== (ED = iD(DD)) && void 0 !== ED ? ED : void 0
```

#### 1339. `bundles/bloxd.io/main.js` (Changed code · before: `L23587-L23588` → after: `L23597-L23598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23597-L23598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23597-L23598) · [Before (L23587-L23588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23587-L23588)

```diff
-             const am = null !== (xm = null === (Qm = Gm()) || void 0 === Qm ? void 0 : Qm.recoveredGuestId) && void 0 !== xm ? xm : null;
-             return null !== am && lm(mm) === am ? am : null
+             const cD = null !== (ED = null === (aD = QD()) || void 0 === aD ? void 0 : aD.recoveredGuestId) && void 0 !== ED ? ED : null;
+             return null !== cD && iD(DD) === cD ? cD : null
```

#### 1340. `bundles/bloxd.io/main.js` (Changed code · before: `L23592` → after: `L23602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23602) · [Before (L23592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23592)

```diff
-             return Pm(null), null === Em() && Hm(), sm() && (Ym.f.setItem(Zm, `${Im()}.`), Ym.b.removeItem(km, Am), jm()), Ym.b.removeItem(Vm, Am), Ym.b.removeItem(Jm, Am), Ym.f.removeItem(Dm), Ym.f.removeItem(tm), ax.keep(null)
+             return eD(null), null === oD() && OD(), HD() && (nD.h.setItem(MD, `${XD()}.`), nD.c.removeItem(AD, wD), hD()), nD.c.removeItem(FD, wD), nD.c.removeItem(WD, wD), nD.h.removeItem(jD), nD.h.removeItem(bD), aE.keep(null)
```

#### 1341. `bundles/bloxd.io/main.js` (Changed code · before: `L23596` → after: `L23606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23606) · [Before (L23596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23596)

```diff
-             Ym.b.removeItem(bm), Ym.b.removeItem(tm)
+             nD.c.removeItem(CD), nD.c.removeItem(bD)
```

#### 1342. `bundles/bloxd.io/main.js` (Changed code · before: `L23604` → after: `L23614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23614) · [Before (L23604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23604)

```diff
-             Qx = xx ? (0, Om.d)() : null,
+             EE = DE ? (0, kD.b)() : null,
```

#### 1343. `bundles/bloxd.io/main.js` (Changed code · before: `L23653` → after: `L23663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23663) · [Before (L23653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23653)

```diff
-                     Qm || (xm = new cm.e(3500, (() => {
+                     aD || (ED = new sD.c(3500, (() => {
```

#### 1344. `bundles/bloxd.io/main.js` (Changed code · before: `L23663` → after: `L23673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23673) · [Before (L23663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23663)

```diff
-                 this.read || Ym.f.setItem(Km, mm)
+                 this.read || nD.h.setItem(ID, DD)
```

#### 1345. `bundles/bloxd.io/main.js` (Changed code · before: `L23672` → after: `L23682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23682) · [Before (L23672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23672)

```diff
-                   unread: Ym.f.getItem(Km) === xm
+                   unread: nD.h.getItem(ID) === ED
```

#### 1346. `bundles/bloxd.io/main.js` (Changed code · before: `L23693` → after: `L23703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23703) · [Before (L23693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23693)

```diff
-                     await xm.request("guestBackup.store", null !== mm && void 0 !== mm ? mm : {
+                     await ED.request("guestBackup.store", null !== DD && void 0 !== DD ? DD : {
```

#### 1347. `bundles/bloxd.io/main.js` (Changed code · before: `L23696` → after: `L23706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23706) · [Before (L23696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23696)

```diff
-                     }), this.held = mm, null !== mm && mm.accountId === Ym.f.getItem(Km) && Ym.f.removeItem(Km)
+                     }), this.held = DD, null !== DD && DD.accountId === nD.h.getItem(ID) && nD.h.removeItem(ID)
```

#### 1348. `bundles/bloxd.io/main.js` (Changed code · before: `L23705` → after: `L23715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23715) · [Before (L23705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23705)

```diff
-                 return void 0 === xm || null === mm || null === xm ? xm === mm : xm.token === mm.token && xm.fromRecovery === mm.fromRecovery && xm.accountId === mm.accountId
+                 return void 0 === ED || null === DD || null === ED ? ED === DD : ED.token === DD.token && ED.fromRecovery === DD.fromRecovery && ED.accountId === DD.accountId
```

#### 1349. `bundles/bloxd.io/main.js` (Changed code · before: `L23716` → after: `L23726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23726) · [Before (L23716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23716)

```diff
-                 return null !== Qm && (null !== am && am.accountId !== Qm.accountId ? (this.conflicting = Qm, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (Ym.f.removeItem(Km), null === am && (this.page.re … [truncated]
+                 return null !== aD && (null !== cD && cD.accountId !== aD.accountId ? (this.conflicting = aD, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (nD.h.removeItem(ID), null === cD && (this.page.re … [truncated]
```

#### 1350. `bundles/bloxd.io/main.js` (Changed code · before: `L23720` → after: `L23730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23730) · [Before (L23720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23720)

```diff
-                 return this.repliesWithHello || this.listsGuestBackup() || null !== mm && (0, gm.j)(mm, "storeAccount")
+                 return this.repliesWithHello || this.listsGuestBackup() || null !== DD && (0, vD.m)(DD, "storeAccount")
```

#### 1351. `bundles/bloxd.io/main.js` (Changed code · before: `L23723` → after: `L23733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23733) · [Before (L23723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23723)

```diff
-                 return null !== this.appHello && (0, gm.j)(this.appHello, "guestBackup")
+                 return null !== this.appHello && (0, vD.m)(this.appHello, "guestBackup")
```

#### 1352. `bundles/bloxd.io/main.js` (Changed code · before: `L23728` → after: `L23738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23738) · [Before (L23728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23728)

```diff
-             }((async () => (await Promise.resolve().then((() => Qm(2345)))).appBridge), {
+             }((async () => (await Promise.resolve().then((() => aD(2388)))).appBridge), {
```

#### 1353. `bundles/bloxd.io/main.js` (Changed code · before: `L23741` → after: `L23751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23751) · [Before (L23741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23741)

```diff
-             }, Qx, xx && null === Qx && (0, Om.g)(), xx ? (0, Om.i)() : void 0),
+             }, EE, DE && null === EE && (0, kD.c)(), DE ? (0, kD.f)() : void 0),
```

#### 1354. `bundles/bloxd.io/main.js` (Changed code · before: `L23752` → after: `L23762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23762) · [Before (L23752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23752)

```diff
-             return await nx, null !== (mm = Bm()) && void 0 !== mm ? mm : Yx(Mm())
+             return await kE, null !== (DD = LD()) && void 0 !== DD ? DD : vE(zD())
```

#### 1355. `bundles/bloxd.io/main.js` (Changed code · before: `L23762` → after: `L23772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23772) · [Before (L23762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23762)

```diff
-         }, , , , , , (mm, xm, Qm) => {
+         }, , , , , , , , , (DD, ED, aD) => {
```

#### 1356. `bundles/bloxd.io/main.js` (Changed code · before: `L23764` → after: `L23774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23774) · [Before (L23764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23764)

```diff
-             g: () => am
+             e: () => cD
```

#### 1357. `bundles/bloxd.io/main.js` (Changed code · before: `L23770` → after: `L23780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23780) · [Before (L23770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23770)

```diff
-         }, , , , , , , , , (mm, xm, Qm) => {
+         }, , (DD, ED, aD) => {
```

#### 1358. `bundles/bloxd.io/main.js` (Changed code · before: `L23789-L23790` → after: `L23798-L23800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23798-L23800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23798-L23800) · [Before (L23789-L23790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23789-L23790)

```diff
-             h: () => am,
-             i: () => Om
+             f: () => TD,
+             j: () => cD,
+             n: () => kD
```

#### 1359. `bundles/bloxd.io/main.js` (Changed code · before: `L23792` → after: `L23802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23802) · [Before (L23792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23792)

```diff
-         }, , , , , , (mm, xm, Qm) => {
+         }, , , , , , , (DD, ED, aD) => {
```

#### 1360. `bundles/bloxd.io/main.js` (Changed code · before: `L23794-L23797` → after: `L23804-L23807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23804-L23807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23804-L23807) · [Before (L23794-L23797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23794-L23797)

```diff
-             e: () => Om,
-             i: () => Xm,
-             l: () => am,
-             m: () => nm
+             c: () => kD,
+             f: () => mD,
+             h: () => cD,
+             l: () => TD
```

#### 1361. `bundles/bloxd.io/main.js` (Changed code · before: `L23811` → after: `L23821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23821) · [Before (L23811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23811)

```diff
-                 this.Py()
+                 this.My()
```

#### 1362. `bundles/bloxd.io/main.js` (Changed code · before: `L23843` → after: `L23853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23853) · [Before (L23843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23843)

```diff
-         }, , (mm, xm, Qm) => {
+         }, , , , , , , , , (DD, ED, aD) => {
```

#### 1363. `bundles/bloxd.io/main.js` (Changed code · before: `L23846-L23847` → after: `L23856-L23857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23856-L23857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23856-L23857) · [Before (L23846-L23847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23846-L23847)

```diff
-             c: () => Xm,
-             f: () => nm
+             f: () => mD,
+             i: () => TD
```

#### 1364. `bundles/bloxd.io/main.js` (Changed code · before: `L23875` → after: `L23885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23885) · [Before (L23875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23875)

```diff
-         }, , , , , , (mm, xm, Qm) => {
+         }, , , , , , , , , (DD, ED, aD) => {
```

#### 1365. `bundles/bloxd.io/main.js` (Changed code · before: `L23878-L23880` → after: `L23888-L23891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23888-L23891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23888-L23891) · [Before (L23878-L23880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23878-L23880)

```diff
-             i: () => gm,
-             m: () => cm,
-             n: () => Ym,
+             f: () => vD,
+             g: () => sD,
+             k: () => nD,
+             l: () => AD,
```

#### 1366. `bundles/bloxd.io/main.js` (Changed code · before: `L23886` → after: `L23896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23896) · [Before (L23886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23886)

```diff
-           var am = Qm(1136);
+           var cD = aD(1170);
```

#### 1367. `bundles/bloxd.io/main.js` (Changed code · before: `L23904` → after: `L23914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23914) · [Before (L23904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23904)

```diff
-             return ym() && (0, am.f)(em)
+             return uD() && (0, cD.h)(yD)
```

#### 1368. `bundles/bloxd.io/main.js` (Changed code · before: `L23938` → after: `L23948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23948) · [Before (L23938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23938)

```diff
-               um = document.documentElement.clientWidth, Km = Fm(), (0, am.n)(Jm), window.addEventListener("focusout", Am)
+               VD = document.documentElement.clientWidth, ID = SD(), (0, cD.l)(WD), window.addEventListener("focusout", wD)
```

#### 1369. `bundles/bloxd.io/main.js` (Changed code · before: `L23945` → after: `L23955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23955) · [Before (L23945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23945)

```diff
-             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zm()) && null !== (xm = mm.cameraFOVPortrait) && void 0 !== xm ? xm : mm.cameraFOV
+             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MD()) && null !== (ED = DD.cameraFOVPortrait) && void 0 !== ED ? ED : DD.cameraFOV
```

#### 1370. `bundles/bloxd.io/main.js` (Changed code · before: `L23962` → after: `L23972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23972) · [Before (L23962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23962)

```diff
-         }, , , , , (mm, xm, Qm) => {
+         }, , , , , , , , (DD, ED, aD) => {
```

#### 1371. `bundles/bloxd.io/main.js` (Changed code · before: `L23964-L23966` → after: `L23974-L23975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23974-L23975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23974-L23975) · [Before (L23964-L23966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23964-L23966)

```diff
-             b: () => Am,
-             f: () => Zm,
-             g: () => um,
+             e: () => wD,
+             h: () => MD,
```

#### 1372. `bundles/bloxd.io/main.js` (Changed code · before: `L23969` → after: `L23979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23979) · [Before (L23969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23969)

```diff
-             n: () => km
+             l: () => AD
```

#### 1373. `bundles/bloxd.io/main.js` (Changed code · before: `L23971-L23974` → after: `L23981-L23984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23981-L23984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L23981-L23984) · [Before (L23971-L23974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L23971-L23974)

```diff
-           var am = Qm(54),
-             Xm = Qm(63),
-             Om = Qm(1139),
-             nm = Qm(1142);
+           var cD = aD(70),
+             mD = aD(85),
+             kD = aD(1178),
+             TD = aD(1187);
```

#### 1374. `bundles/bloxd.io/main.js` (Changed code · before: `L24035` → after: `L24045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24045) · [Before (L24035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24035)

```diff
-                 Dm = xm, (0, Om.c)().then((() => {
+                 jD = ED, (0, kD.d)().then((() => {
```

#### 1375. `bundles/bloxd.io/main.js` (Changed code · before: `L24048` → after: `L24058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24058) · [Before (L24048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24048)

```diff
-         }, , , (mm, xm, Qm) => {
+         }, , , , , , , , (DD, ED, aD) => {
```

#### 1376. `bundles/bloxd.io/main.js` (Changed code · before: `L24090-L24091` → after: `L24100-L24101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24100-L24101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24100-L24101) · [Before (L24090-L24091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24090-L24091)

```diff
-             c: () => am,
-             e: () => Om
+             d: () => cD,
+             h: () => kD
```

#### 1377. `bundles/bloxd.io/main.js` (Changed code · before: `L24093` → after: `L24103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24103) · [Before (L24093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24093)

```diff
-         }, , , (mm, xm, Qm) => {
+         }, , , , , , , , , (DD, ED, aD) => {
```

#### 1378. `bundles/bloxd.io/main.js` (Changed code · before: `L24095-L24096` → after: `L24105-L24106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24105-L24106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24105-L24106) · [Before (L24095-L24096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24095-L24096)

```diff
-             b: () => Xm,
-             d: () => nm,
+             c: () => mD,
+             e: () => TD,
```

#### 1379. `bundles/bloxd.io/main.js` (Changed code · before: `L24099` → after: `L24109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24109) · [Before (L24099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24099)

```diff
-           var am = Qm(54);
+           var cD = aD(70);
```

#### 1380. `bundles/bloxd.io/main.js` (Changed code · before: `L24119` → after: `L24129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24129) · [Before (L24119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24119)

```diff
-         }, , , , , (mm, xm, Qm) => {
+         }, , , , , , (DD, ED, aD) => {
```

#### 1381. `bundles/bloxd.io/main.js` (Changed code · before: `L24123-L24124` → after: `L24133-L24134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24133-L24134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24133-L24134) · [Before (L24123-L24124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24123-L24124)

```diff
-             g: () => Km,
-             k: () => ym
+             h: () => ID,
+             j: () => uD
```

#### 1382. `bundles/bloxd.io/main.js` (Changed code · before: `L24126-L24127` → after: `L24136-L24137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24136-L24137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24136-L24137) · [Before (L24126-L24127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24126-L24127)

```diff
-           var am = Qm(1131),
-             Xm = Qm(32);
+           var cD = aD(1162),
+             mD = aD(44);
```

#### 1383. `bundles/bloxd.io/main.js` (Changed code · before: `L24132-L24133` → after: `L24142-L24143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24142-L24143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24142-L24143) · [Before (L24132-L24133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24132-L24133)

```diff
-             const mm = Xm.f.getItem("cameraFOV");
-             return null !== mm && (mm !== am.e || null !== Xm.f.getItem(nm))
+             const DD = mD.h.getItem("cameraFOV");
+             return null !== DD && (DD !== cD.e || null !== mD.h.getItem(TD))
```

#### 1384. `bundles/bloxd.io/main.js` (Changed code · before: `L24137` → after: `L24147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24147) · [Before (L24137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24137)

```diff
-             return null !== Xm.f.getItem("cameraFOVPortrait")
+             return null !== mD.h.getItem("cameraFOVPortrait")
```

#### 1385. `bundles/bloxd.io/main.js` (Changed code · before: `L24141` → after: `L24151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24151) · [Before (L24141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24141)

```diff
-             return gm() && !0 !== Xm.f.getItem(Om) ? Xm.f.getItem("cameraFOV") : am.i
+             return vD() && !0 !== mD.h.getItem(kD) ? mD.h.getItem("cameraFOV") : cD.f
```

#### 1386. `bundles/bloxd.io/main.js` (Changed code · before: `L24146` → after: `L24156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24156) · [Before (L24146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24146)

```diff
-             return null !== (mm = Xm.f.getItem("cameraFOVPortrait")) && void 0 !== mm ? mm : cm()
+             return null !== (DD = mD.h.getItem("cameraFOVPortrait")) && void 0 !== DD ? DD : sD()
```

#### 1387. `bundles/bloxd.io/main.js` (Changed code · before: `L24152` → after: `L24162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24162) · [Before (L24152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24152)

```diff
-             nm && !Qm && Xm.f.setItem(Om, !0), (mm.cameraFOVPortrait !== xm.cameraFOVPortrait || nm) && (mm.cameraFOVPortrait === cm() ? Xm.f.removeItem("cameraFOVPortrait") : Xm.f.setItem("cameraFOVPortrait", mm.cameraFOVPortrait))
+             TD && !aD && mD.h.setItem(kD, !0), (DD.cameraFOVPortrait !== ED.cameraFOVPortrait || TD) && (DD.cameraFOVPortrait === sD() ? mD.h.removeItem("cameraFOVPortrait") : mD.h.setItem("cameraFOVPortrait", DD.cameraFOVPortrait))
```

#### 1388. `bundles/bloxd.io/main.js` (Changed code · before: `L24154` → after: `L24164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24164) · [Before (L24154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24154)

```diff
-         }, , , , (mm, xm, Qm) => {
+         }, , , , , (DD, ED, aD) => {
```

#### 1389. `bundles/bloxd.io/main.js` (Changed code · before: `L24156-L24157` → after: `L24166-L24167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24166-L24167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24166-L24167) · [Before (L24156-L24157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24156-L24157)

```diff
-             c: () => Om,
-             d: () => nm
+             d: () => kD,
+             e: () => TD
```

#### 1390. `bundles/bloxd.io/main.js` (Changed code · before: `L24159` → after: `L24169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24169) · [Before (L24159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24159)

```diff
-           var am = Qm(32);
+           var cD = aD(44);
```

#### 1391. `bundles/bloxd.io/main.js` (Changed code · before: `L24163` → after: `L24173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24173) · [Before (L24163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24163)

```diff
-             return am.f.getItem(Xm)
+             return cD.h.getItem(mD)
```

#### 1392. `bundles/bloxd.io/main.js` (Changed code · before: `L24167` → after: `L24177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24177) · [Before (L24167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24167)

```diff
-             null === mm ? am.f.removeItem(Xm) : am.f.setItem(Xm, mm)
+             null === DD ? cD.h.removeItem(mD) : cD.h.setItem(mD, DD)
```

#### 1393. `bundles/bloxd.io/main.js` (Changed code · before: `L24169` → after: `L24179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24179) · [Before (L24169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24169)

```diff
-         }, , (mm, xm, Qm) => {
+         }, , , , , , , , , (DD, ED, aD) => {
```

#### 1394. `bundles/bloxd.io/main.js` (Changed code · before: `L24176` → after: `L24186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24186) · [Before (L24176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24176)

```diff
-             nm = `${am}, ${Xm}`,
+             TD = `${cD}, ${mD}`,
```

#### 1395. `bundles/bloxd.io/main.js` (Changed code · before: `L24216` → after: `L24226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24226) · [Before (L24216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24216)

```diff
-         }, , , , , (mm, xm, Qm) => {
+         }, , , , (DD, ED, aD) => {
```

#### 1396. `bundles/bloxd.io/main.js` (Changed code · before: `L24218` → after: `L24228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24228) · [Before (L24218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24218)

```diff
-             c: () => rm,
+             d: () => tD,
```

#### 1397. `bundles/bloxd.io/main.js` (Changed code · before: `L24221-L24225` → after: `L24231-L24235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24231-L24235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24231-L24235) · [Before (L24221-L24225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24221-L24225)

```diff
-           var am = Qm(1165),
-             Xm = Qm(1161),
-             Om = Qm(89),
-             nm = Qm(23),
-             gm = Qm(32);
+           var cD = aD(1222),
+             mD = aD(1220),
+             kD = aD(104),
+             TD = aD(28),
+             vD = aD(44);
```

#### 1398. `bundles/bloxd.io/main.js` (Changed code · before: `L24250` → after: `L24260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24260) · [Before (L24250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24250)

```diff
-             tm("error", [null !== (xm = mm.error) && void 0 !== xm ? xm : mm.message])
+             bD("error", [null !== (ED = DD.error) && void 0 !== ED ? ED : DD.message])
```

#### 1399. `bundles/bloxd.io/main.js` (Changed code · before: `L24293` → after: `L24303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24303) · [Before (L24293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24293)

```diff
-             if (null !== mm.type) return (0, Xm.g)(mm) ? (Fm = !0, !0 !== gm.f.getItem(Km) && gm.f.setItem(Km, !0), Dm = !0, void(Sm() && Zm())) : void((mm.type !== am.b.ANONYMOUS || Fm) && (Fm = !1, Dm && (Dm = !1, gm.f.removeItem(Km)), em && km()))
+             if (null !== DD.type) return (0, mD.f)(DD) ? (SD = !0, !0 !== vD.h.getItem(ID) && vD.h.setItem(ID, !0), jD = !0, void(ND() && MD())) : void((DD.type !== cD.e.ANONYMOUS || SD) && (SD = !1, jD && (jD = !1, vD.h.removeItem(ID)), yD && AD()))
```

#### 1400. `bundles/bloxd.io/main.js` (Changed code · before: `L24297` → after: `L24307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24307) · [Before (L24297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24297)

```diff
-             Dm = !0 === gm.f.getItem(Km), Dm && Sm() && (Zm(), setTimeout((() => {
+             jD = !0 === vD.h.getItem(ID), jD && ND() && (MD(), setTimeout((() => {
```

#### 1401. `bundles/bloxd.io/main.js` (Changed code · before: `L24299` → after: `L24309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24309) · [Before (L24299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24299)

```diff
-             }), ym)), nm.k.subscribe("userContextUpdated", Tm)
+             }), uD)), TD.l.subscribe("userContextUpdated", GD)
```

#### 1402. `bundles/bloxd.io/main.js` (Changed code · before: `L24301` → after: `L24311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24311) · [Before (L24301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24301)

```diff
-         }, , , (mm, xm, Qm) => {
+         }, , , , , , , , , (DD, ED, aD) => {
```

#### 1403. `bundles/bloxd.io/main.js` (Changed code · before: `L24304` → after: `L24314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24314) · [Before (L24304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24304)

```diff
-             g: () => Xm
+             f: () => mD
```

#### 1404. `bundles/bloxd.io/main.js` (Changed code · before: `L24311` → after: `L24321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24321) · [Before (L24311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24311)

```diff
-         }, , , , (mm, xm, Qm) => {
+         }, , (DD, ED, aD) => {
```

#### 1405. `bundles/bloxd.io/main.js` (Changed code · before: `L24313-L24318` → after: `L24323-L24328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24323-L24328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24323-L24328) · [Before (L24313-L24318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24313-L24318)

```diff
-             b: () => am,
-             f: () => Ym,
-             j: () => gm,
-             k: () => nm,
-             m: () => Xm,
-             q: () => Om
+             e: () => cD,
+             i: () => nD,
+             l: () => vD,
+             n: () => TD,
+             p: () => mD,
+             r: () => kD
```

#### 1406. `bundles/bloxd.io/main.js` (Changed code · before: `L24342` → after: `L24352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24352) · [Before (L24342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24342)

```diff
-         }, , , , (mm, xm, Qm) => {
+         }, , , , , , , (DD, ED, aD) => {
```

#### 1407. `bundles/bloxd.io/main.js` (Changed code · before: `L24344` → after: `L24354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24354) · [Before (L24344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24344)

```diff
-             e: () => Fm,
+             b: () => SD,
```

#### 1408. `bundles/bloxd.io/main.js` (Changed code · before: `L24346` → after: `L24356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24356) · [Before (L24346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24346)

```diff
-             i: () => em
+             g: () => yD
```

#### 1409. `bundles/bloxd.io/main.js` (Changed code · before: `L24348-L24350` → after: `L24358-L24360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24358-L24360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24358-L24360) · [Before (L24348-L24350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24348-L24350)

```diff
-           var am, Xm = Qm(1178),
-             Om = Qm(1182),
-             nm = Qm(1186);
+           var cD, mD = aD(1233),
+             kD = aD(1242),
+             TD = aD(1250);
```

#### 1410. `bundles/bloxd.io/main.js` (Changed code · before: `L24356-L24357` → after: `L24366-L24367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24366-L24367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24366-L24367) · [Before (L24356-L24357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24356-L24357)

```diff
-             const mm = (0, nm.s)(),
-               xm = (0, nm.U)(3e5).filter(gm),
+             const DD = (0, TD.r)(),
+               ED = (0, TD.V)(3e5).filter(vD),
```

#### 1411. `bundles/bloxd.io/main.js` (Changed code · before: `L24365` → after: `L24375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24375) · [Before (L24365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24365)

```diff
-                 return mm.toLowerCase().startsWith(Xm.c) ? null : null !== (xm = null === (Qm = /^\/play\/([^/]+)/i.exec(mm)) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : null
+                 return DD.toLowerCase().startsWith(mD.e) ? null : null !== (ED = null === (aD = /^\/play\/([^/]+)/i.exec(DD)) || void 0 === aD ? void 0 : aD[1]) && void 0 !== ED ? ED : null
```

#### 1412. `bundles/bloxd.io/main.js` (Changed code · before: `L24368` → after: `L24378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24378) · [Before (L24368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24368)

```diff
-             const cm = `/game/${Ym}`;
+             const sD = `/game/${nD}`;
```

#### 1413. `bundles/bloxd.io/main.js` (Changed code · before: `L24376` → after: `L24386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24386) · [Before (L24376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24376)

```diff
-           let cm = null !== (am = null === Ym || void 0 === Ym ? void 0 : Ym.from) && void 0 !== am ? am : null;
+           let sD = null !== (cD = null === nD || void 0 === nD ? void 0 : nD.from) && void 0 !== cD ? cD : null;
```

#### 1414. `bundles/bloxd.io/main.js` (Changed code · before: `L24381` → after: `L24391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24391) · [Before (L24381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24381)

```diff
-             return null !== (mm = (0, Om.d)()) && void 0 !== mm ? mm : 0
+             return null !== (DD = (0, kD.b)()) && void 0 !== DD ? DD : 0
```

#### 1415. `bundles/bloxd.io/main.js` (Changed code · before: `L24398` → after: `L24408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24408) · [Before (L24398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24398)

```diff
-                 return `${mm.client}_${mm.visible?"visible":"hidden"}_${Math.round((Qm-mm.at)/1e3)}sago_age${xm}s`
+                 return `${DD.client}_${DD.visible?"visible":"hidden"}_${Math.round((aD-DD.at)/1e3)}sago_age${ED}s`
```

#### 1416. `bundles/bloxd.io/main.js` (Changed code · before: `L24400` → after: `L24410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24410) · [Before (L24400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24400)

```diff
-               navigation: null !== (xm = (0, nm.F)()) && void 0 !== xm ? xm : "unknown"
+               navigation: null !== (ED = (0, TD.E)()) && void 0 !== ED ? ED : "unknown"
```

#### 1417. `bundles/bloxd.io/main.js` (Changed code · before: `L24403` → after: `L24413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24413) · [Before (L24403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24403)

```diff
-         }, , , , , , , , , (mm, xm, Qm) => {
+         }, , , , (DD, ED, aD) => {
```

#### 1418. `bundles/bloxd.io/main.js` (Changed code · before: `L24405-L24407` → after: `L24415-L24417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24415-L24417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24415-L24417) · [Before (L24405-L24407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24405-L24407)

```diff
-             c: () => Ym,
-             f: () => Km,
-             j: () => ym,
+             e: () => nD,
+             i: () => ID,
+             m: () => uD,
```

#### 1419. `bundles/bloxd.io/main.js` (Changed code · before: `L24409` → after: `L24419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24419) · [Before (L24409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24409)

```diff
-             q: () => cm
+             r: () => sD
```

#### 1420. `bundles/bloxd.io/main.js` (Changed code · before: `L24412-L24415` → after: `L24422-L24425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24422-L24425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24422-L24425) · [Before (L24412-L24415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24412-L24415)

```diff
-             Xm = Qm(463),
-             Om = Qm(720),
-             nm = Qm(104),
-             gm = Qm(447);
+             mD = aD(453),
+             kD = aD(721),
+             TD = aD(120),
+             vD = aD(433);
```

#### 1421. `bundles/bloxd.io/main.js` (Changed code · before: `L24424-L24426` → after: `L24434-L24436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24434-L24436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24434-L24436) · [Before (L24424-L24426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24424-L24426)

```diff
-                 Ym = null !== (Qm = Om) && void 0 !== Qm ? Qm : mm.lobbyName,
-                 cm = void 0 === Ym ? void 0 : null !== (am = Xm.get(nm.q)) && void 0 !== am ? am : void 0,
-                 Km = null !== gm && void 0 !== gm ? gm : mm.directJoinVmUrl;
+                 nD = null !== (aD = kD) && void 0 !== aD ? aD : DD.lobbyName,
+                 sD = void 0 === nD ? void 0 : null !== (cD = mD.get(TD.m)) && void 0 !== cD ? cD : void 0,
+                 ID = null !== vD && void 0 !== vD ? vD : DD.directJoinVmUrl;
```

#### 1422. `bundles/bloxd.io/main.js` (Changed code · before: `L24435-L24436` → after: `L24445-L24446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24445-L24446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24445-L24446) · [Before (L24435-L24436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24435-L24436)

```diff
-               if ((0, gm.F)(mm.directJoinVmUrl)) return mm;
-               const xm = (0, am.Q)(mm.directJoinVmUrl);
+               if ((0, vD.L)(DD.directJoinVmUrl)) return DD;
+               const ED = (0, cD.R)(DD.directJoinVmUrl);
```

#### 1423. `bundles/bloxd.io/main.js` (Changed code · before: `L24440-L24441` → after: `L24450-L24451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24450-L24451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24450-L24451) · [Before (L24440-L24441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24440-L24441)

```diff
-               if ((0, gm.F)(mm.gameNameWithVariation)) return mm;
-               return mm.gameNameWithVariation = (0, nm.m)(mm.gameNameWithVariation), mm
+               if ((0, vD.L)(DD.gameNameWithVariation)) return DD;
+               return DD.gameNameWithVariation = (0, TD.l)(DD.gameNameWithVariation), DD
```

#### 1424. `bundles/bloxd.io/main.js` (Changed code · before: `L24450` → after: `L24460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24460) · [Before (L24450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24450)

```diff
-             return (0, am.i)(null !== mm && void 0 !== mm ? mm : "") !== Xm.b.STANDARD
+             return (0, cD.n)(null !== DD && void 0 !== DD ? DD : "") !== mD.c.STANDARD
```

#### 1425. `bundles/bloxd.io/main.js` (Changed code · before: `L24485` → after: `L24495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24495) · [Before (L24485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24485)

```diff
-         }, , , , (mm, xm, Qm) => {
+         }, , , , , , , , , (DD, ED, aD) => {
```

#### 1426. `bundles/bloxd.io/main.js` (Changed code · before: `L24489` → after: `L24499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24499) · [Before (L24489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24489)

```diff
-             return "number" === typeof xm ? xm : null
+             return "number" === typeof ED ? ED : null
```

#### 1427. `bundles/bloxd.io/main.js` (Changed code · before: `L24494` → after: `L24504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24504) · [Before (L24494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24494)

```diff
-             return null === Qm || "PUSH" !== xm || window.history.state.key === mm.key ? Qm : Qm + 1
+             return null === aD || "PUSH" !== ED || window.history.state.key === DD.key ? aD : aD + 1
```

#### 1428. `bundles/bloxd.io/main.js` (Changed code · before: `L24497-L24498` → after: `L24507-L24508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24507-L24508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24507-L24508) · [Before (L24497-L24498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24497-L24498)

```diff
-             d: () => am,
-             g: () => Xm
+             b: () => cD,
+             e: () => mD
```

#### 1429. `bundles/bloxd.io/main.js` (Changed code · before: `L24500` → after: `L24510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24510) · [Before (L24500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24500)

```diff
-         }, , , , (mm, xm, Qm) => {
+         }, , , , , , , , (DD, ED, aD) => {
```

#### 1430. `bundles/bloxd.io/main.js` (Changed code · before: `L24502-L24504` → after: `L24512-L24515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24512-L24515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24512-L24515) · [Before (L24502-L24504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24502-L24504)

```diff
-             C: () => Em,
-             F: () => Hm,
-             I: () => yx,
+             B: () => oD,
+             E: () => OD,
+             H: () => uE,
+             K: () => bE,
```

#### 1431. `bundles/bloxd.io/main.js` (Changed code · before: `L24508-L24510` → after: `L24519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24519) · [Before (L24508-L24510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24508-L24510)

```diff
-             O: () => Jx,
-             R: () => Vx,
-             T: () => Kx,
+             Q: () => FE,
```

#### 1432. `bundles/bloxd.io/main.js` (Changed code · before: `L24512` → after: `L24521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24521) · [Before (L24512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24512)

```diff
-             X: () => jm,
+             V: () => lD,
```

#### 1433. `bundles/bloxd.io/main.js` (Changed code · before: `L24516-L24521` → after: `L24527-L24532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24527-L24532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24527-L24532) · [Before (L24516-L24521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24516-L24521)

```diff
-             d: () => Vm,
-             eb: () => Nm,
-             g: () => mx,
-             gb: () => Um,
-             j: () => pm,
-             jb: () => wm,
+             e: () => FD,
+             fb: () => BD,
+             i: () => dD,
+             ib: () => RD,
+             k: () => xD,
+             lb: () => mE,
```

#### 1434. `bundles/bloxd.io/main.js` (Changed code · before: `L24523` → after: `L24534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24534) · [Before (L24523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24523)

```diff
-             nb: () => Ox,
+             n: () => ZD,
```

#### 1435. `bundles/bloxd.io/main.js` (Changed code · before: `L24525-L24530` → after: `L24536-L24540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24536-L24540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24536-L24540) · [Before (L24525-L24530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24525-L24530)

```diff
-             q: () => Rm,
-             rb: () => xx,
-             s: () => zm,
-             u: () => Cm,
-             ub: () => Qx,
-             v: () => ux,
+             qb: () => DE,
+             r: () => UD,
+             t: () => gD,
+             tb: () => EE,
+             w: () => VE,
```

#### 1436. `bundles/bloxd.io/main.js` (Changed code · before: `L24533-L24539` → after: `L24543-L24549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24543-L24549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24543-L24549) · [Before (L24533-L24539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24533-L24539)

```diff
-           var am = Qm(135),
-             Xm = Qm(451),
-             Om = Qm(1108),
-             nm = Qm(822),
-             gm = Qm(32),
-             Ym = Qm(1189),
-             cm = Qm(1210);
+           var cD = aD(148),
+             mD = aD(436),
+             kD = aD(1135),
+             TD = aD(806),
+             vD = aD(44),
+             nD = aD(1254),
+             sD = aD(1276);
```

#### 1437. `bundles/bloxd.io/main.js` (Changed code · before: `L24549` → after: `L24559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24559) · [Before (L24549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24549)

```diff
-             tm = (0, Om.g)();
+             bD = (0, kD.e)();
```

#### 1438. `bundles/bloxd.io/main.js` (Changed code · before: `L24628` → after: `L24638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24638) · [Before (L24628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24628)

```diff
-             return void 0 === xm ? null : Math.max(0, Math.round(((null !== (mm = xm.endedAt) && void 0 !== mm ? mm : Date.now()) - xm.startedAt) / 1e3))
+             return void 0 === ED ? null : Math.max(0, Math.round(((null !== (DD = ED.endedAt) && void 0 !== DD ? DD : Date.now()) - ED.startedAt) / 1e3))
```

#### 1439. `bundles/bloxd.io/main.js` (Changed code · before: `L24661` → after: `L24671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24671) · [Before (L24661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24661)

```diff
-                 Gm = "reload" === Hm() ? xm : {
+                 QD = "reload" === OD() ? ED : {
```

#### 1440. `bundles/bloxd.io/main.js` (Changed code · before: `L24745` → after: `L24755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24755) · [Before (L24745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24745)

```diff
-             return gm.i.removeItem(Km), mm
+             return vD.j.removeItem(ID), DD
```

#### 1441. `bundles/bloxd.io/main.js` (Changed code · before: `L24751` → after: `L24761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24761) · [Before (L24751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24751)

```diff
-             return gm.f.removeItem(em), mm
+             return vD.h.removeItem(yD), DD
```

#### 1442. `bundles/bloxd.io/main.js` (Changed code · before: `L24756` → after: `L24766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24766) · [Before (L24756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24756)

```diff
-             const mm = gm.f.getItem(em);
+             const DD = vD.h.getItem(yD);
```

#### 1443. `bundles/bloxd.io/main.js` (Changed code · before: `L24764` → after: `L24774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24774) · [Before (L24764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24764)

```diff
-             }(mm) ? mm : null
+             }(DD) ? DD : null
```

#### 1444. `bundles/bloxd.io/main.js` (Changed code · before: `L24772` → after: `L24782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24782) · [Before (L24772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24772)

```diff
-             return null === mm || "string" === typeof mm && (0, am.hc)(mm)
+             return null === DD || "string" === typeof DD && (0, cD.xc)(DD)
```

#### 1445. `bundles/bloxd.io/main.js` (Changed code · before: `L24776-L24777` → after: `L24786-L24787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24786-L24787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24786-L24787) · [Before (L24776-L24777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24776-L24777)

```diff
-             const mm = gm.i.getItem(Km);
-             return cx(mm) ? mm : null
+             const DD = vD.j.getItem(ID);
+             return sE(DD) ? DD : null
```

#### 1446. `bundles/bloxd.io/main.js` (Changed code · before: `L24786-L24787` → after: `L24796-L24797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24796-L24797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24796-L24797) · [Before (L24786-L24787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24786-L24787)

```diff
-             const mm = gm.i.getItem(ym);
-             return Array.isArray(mm) ? mm : []
+             const DD = vD.j.getItem(uD);
+             return Array.isArray(DD) ? DD : []
```

#### 1447. `bundles/bloxd.io/main.js` (Changed code · before: `L24791` → after: `L24801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24801) · [Before (L24791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24791)

```diff
-             gm.i.setItem(ym, [...Kx(), mm].slice(-bm))
+             vD.j.setItem(uD, [...IE(), DD].slice(-CD))
```

#### 1448. `bundles/bloxd.io/main.js` (Changed code · before: `L24811` → after: `L24821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24821) · [Before (L24811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24811)

```diff
-             null === (mm = dm) || void 0 === mm || mm.close(), dm = null, gm.i.removeItem(Km), gm.f.removeItem(em)
+             null === (DD = KD) || void 0 === DD || DD.close(), KD = null, vD.j.removeItem(ID), vD.h.removeItem(yD)
```

#### 1449. `bundles/bloxd.io/main.js` (Changed code · before: `L24817` → after: `L24827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24827) · [Before (L24817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24817)

```diff
-             const xm = (0, Ym.s)(),
+             const ED = (0, nD.v)(),
```

#### 1450. `bundles/bloxd.io/main.js` (Changed code · before: `L24830-L24831` → after: `L24840-L24841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24840-L24841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24840-L24841) · [Before (L24830-L24831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24830-L24831)

```diff
-                 release: String(Xm.c),
-                 build: (0, cm.e)()
+                 release: String(mD.d),
+                 build: (0, sD.g)()
```

#### 1451. `bundles/bloxd.io/main.js` (Changed code · before: `L24833` → after: `L24843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24843) · [Before (L24833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24833)

```diff
-             if (gm.i.setItem(Km, Qm)) {
+             if (vD.j.setItem(ID, aD)) {
```

#### 1452. `bundles/bloxd.io/main.js` (Changed code · before: `L24836` → after: `L24846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24846) · [Before (L24836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24836)

```diff
-                 mm.hiddenAt = Qm.visible ? null : null !== (am = mm.hiddenAt) && void 0 !== am ? am : Qm.beatAt;
+                 DD.hiddenAt = aD.visible ? null : null !== (cD = DD.hiddenAt) && void 0 !== cD ? cD : aD.beatAt;
```

#### 1453. `bundles/bloxd.io/main.js` (Changed code · before: `L24842` → after: `L24852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24852) · [Before (L24842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24842)

```diff
-                 gm.f.setItem(em, Xm) || (mm.appCopy = !1, gm.f.removeItem(em))
+                 vD.h.setItem(yD, mD) || (DD.appCopy = !1, vD.h.removeItem(yD))
```

#### 1454. `bundles/bloxd.io/main.js` (Changed code · before: `L24899-L24900` → after: `L24909-L24910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24909-L24910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24909-L24910) · [Before (L24899-L24900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24899-L24900)

```diff
-               deviceMemory: null !== (mm = navigator.deviceMemory) && void 0 !== mm ? mm : null,
-               cores: null !== (xm = navigator.hardwareConcurrency) && void 0 !== xm ? xm : null,
+               deviceMemory: null !== (DD = navigator.deviceMemory) && void 0 !== DD ? DD : null,
+               cores: null !== (ED = navigator.hardwareConcurrency) && void 0 !== ED ? ED : null,
```

#### 1455. `bundles/bloxd.io/main.js` (Changed code · before: `L24922` → after: `L24932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24932) · [Before (L24922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24922)

```diff
-         }, , , (mm, xm, Qm) => {
+         }, , , , (DD, ED, aD) => {
```

#### 1456. `bundles/bloxd.io/main.js` (Changed code · before: `L24924` → after: `L24934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24934) · [Before (L24924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24924)

```diff
-             e: () => gm,
+             d: () => vD,
```

#### 1457. `bundles/bloxd.io/main.js` (Changed code · before: `L24929-L24932` → after: `L24937-L24942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24937-L24942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24937-L24942) · [Before (L24929-L24932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24929-L24932)

```diff
-             m: () => tm,
-             o: () => Vm,
-             s: () => Pm,
-             t: () => km
+             l: () => WD,
+             n: () => jD,
+             r: () => bD,
+             u: () => FD,
+             v: () => eD,
+             z: () => AD
```

#### 1458. `bundles/bloxd.io/main.js` (Changed code · before: `L24934-L24937` → after: `L24944-L24947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24944-L24947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24944-L24947) · [Before (L24934-L24937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24934-L24937)

```diff
-           var am = Qm(1108),
-             Xm = Qm(1197),
-             Om = Qm(32),
-             nm = Qm(1203);
+           var cD = aD(1135),
+             mD = aD(1260),
+             kD = aD(44),
+             TD = aD(1268);
```

#### 1459. `bundles/bloxd.io/main.js` (Changed code · before: `L24965` → after: `L24975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24975) · [Before (L24965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24965)

```diff
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Om.i;
+             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kD.j;
```

#### 1460. `bundles/bloxd.io/main.js` (Changed code · before: `L24968-L24969` → after: `L24978-L24979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24978-L24979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24978-L24979) · [Before (L24968-L24969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24968-L24969)

```diff
-               nm = Qm ? xm : (0, am.g)();
-             (0, Xm.k)(mm, Km, nm);
+               TD = aD ? ED : (0, cD.e)();
+             (0, mD.l)(DD, ID, TD);
```

#### 1461. `bundles/bloxd.io/main.js` (Changed code · before: `L24981` → after: `L24991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24991) · [Before (L24981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24981)

```diff
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Om.i;
+             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kD.j;
```

#### 1462. `bundles/bloxd.io/main.js` (Changed code · before: `L24983` → after: `L24993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24993) · [Before (L24983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24983)

```diff
-             return null !== xm && (0, Xm.e)(mm, Km) ? xm : null
+             return null !== ED && (0, mD.e)(DD, ID) ? ED : null
```

#### 1463. `bundles/bloxd.io/main.js` (Changed code · before: `L24987` → after: `L24997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L24997) · [Before (L24987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L24987)

```diff
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.i;
+             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.j;
```

#### 1464. `bundles/bloxd.io/main.js` (Changed code · before: `L25022` → after: `L25032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25032) · [Before (L25022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25022)

```diff
-             (0, nm.e)("pointermove", mm), (0, nm.e)("touchmove", mm), document.addEventListener("visibilitychange", (() => {
+             (0, TD.d)("pointermove", DD), (0, TD.d)("touchmove", DD), document.addEventListener("visibilitychange", (() => {
```

#### 1465. `bundles/bloxd.io/main.js` (Changed code · before: `L25028` → after: `L25038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25038) · [Before (L25028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25028)

```diff
-         }, , , , , , , , (mm, xm, Qm) => {
+         }, , , , , , (DD, ED, aD) => {
```

#### 1466. `bundles/bloxd.io/main.js` (Changed code · before: `L25033` → after: `L25043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25043) · [Before (L25033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25033)

```diff
-             k: () => gm
+             l: () => vD
```

#### 1467. `bundles/bloxd.io/main.js` (Changed code · before: `L25035` → after: `L25045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25045) · [Before (L25035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25035)

```diff
-           var am = Qm(135);
+           var cD = aD(148);
```

#### 1468. `bundles/bloxd.io/main.js` (Changed code · before: `L25039` → after: `L25049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25049) · [Before (L25039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25039)

```diff
-             return "string" === typeof Qm && (0, am.hc)(Qm) ? Qm : null
+             return "string" === typeof aD && (0, cD.xc)(aD) ? aD : null
```

#### 1469. `bundles/bloxd.io/main.js` (Changed code · before: `L25054` → after: `L25064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25064) · [Before (L25054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25054)

```diff
-         }, , , , , , (mm, xm, Qm) => {
+         }, , , , , , , , (DD, ED, aD) => {
```

#### 1470. `bundles/bloxd.io/main.js` (Changed code · before: `L25056` → after: `L25066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25066) · [Before (L25056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25056)

```diff
-             e: () => gm
+             d: () => vD
```

#### 1471. `bundles/bloxd.io/main.js` (Changed code · before: `L25071` → after: `L25081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25081) · [Before (L25071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25071)

```diff
-             for (const am of null !== (xm = Xm.get(mm.type)) && void 0 !== xm ? xm : []) {
+             for (const cD of null !== (ED = mD.get(DD.type)) && void 0 !== ED ? ED : []) {
```

#### 1472. `bundles/bloxd.io/main.js` (Changed code · before: `L25088` → after: `L25098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25098) · [Before (L25088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25088)

```diff
-               Ym = null !== (Om = Xm.get(mm)) && void 0 !== Om ? Om : [];
+               nD = null !== (kD = mD.get(DD)) && void 0 !== kD ? kD : [];
```

#### 1473. `bundles/bloxd.io/main.js` (Changed code · before: `L25094` → after: `L25104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25104) · [Before (L25094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25094)

```diff
-               const Om = (null !== (xm = Xm.get(mm)) && void 0 !== xm ? xm : []).filter((mm => mm !== gm));
+               const kD = (null !== (ED = mD.get(DD)) && void 0 !== ED ? ED : []).filter((DD => DD !== vD));
```

#### 1474. `bundles/bloxd.io/main.js` (Changed code · before: `L25099` → after: `L25109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25109) · [Before (L25099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25099)

```diff
-         }, , , , , , , (mm, xm, Qm) => {
+         }, , , , , , , , (DD, ED, aD) => {
```

#### 1475. `bundles/bloxd.io/main.js` (Changed code · before: `L25102` → after: `L25112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25112) · [Before (L25102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25102)

```diff
-             return null !== (mm = "f61kqq") ? mm : ""
+             return null !== (DD = "1snwdh") ? DD : ""
```

#### 1476. `bundles/bloxd.io/main.js` (Changed code · before: `L25112-L25113` → after: `L25122-L25123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25122-L25123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25122-L25123) · [Before (L25112-L25113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25112-L25113)

```diff
-             b: () => Xm,
-             e: () => am
+             c: () => mD,
+             g: () => cD
```

#### 1477. `bundles/bloxd.io/main.js` (Changed code · before: `L25115` → after: `L25125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25125) · [Before (L25115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25115)

```diff
-         }, , , , , , , , (mm, xm, Qm) => {
+         }, , , , , , , (DD, ED, aD) => {
```

#### 1478. `bundles/bloxd.io/main.js` (Changed code · before: `L25118-L25119` → after: `L25129-L25131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25129-L25131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25129-L25131) · [Before (L25118-L25119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25118-L25119)

```diff
-             g: () => wm,
-             k: () => Em,
+             f: () => oD,
+             h: () => XD,
+             i: () => JD,
```

#### 1479. `bundles/bloxd.io/main.js` (Changed code · before: `L25122-L25125` → after: `L25135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25135) · [Before (L25122-L25125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25122-L25125)

```diff
-             r: () => Gm,
-             t: () => fm,
-             u: () => hm,
-             w: () => Bm
+             q: () => LD
```

#### 1480. `bundles/bloxd.io/main.js` (Changed code · before: `L25127-L25142` → after: `L25137-L25152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25137-L25152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25137-L25152) · [Before (L25127-L25142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25127-L25142)

```diff
-           var am = Qm(1337),
-             Xm = Qm(110),
-             Om = Qm(1274),
-             nm = Qm(1282),
-             gm = Qm(1288),
-             Ym = Qm(1299),
-             cm = Qm(1303),
-             Km = Qm(1312),
-             ym = Qm(1330),
-             em = Qm(822),
-             Fm = Qm(118),
-             bm = Qm(447),
-             Vm = Qm(454),
-             Dm = Qm(127),
-             um = Qm(1226),
-             Pm = Qm(1255);
+           var cD = aD(1387),
+             mD = aD(128),
+             kD = aD(1327),
+             TD = aD(1331),
+             vD = aD(1338),
+             nD = aD(1349),
+             sD = aD(1351),
+             ID = aD(1357),
+             uD = aD(1380),
+             yD = aD(806),
+             SD = aD(130),
+             CD = aD(433),
+             FD = aD(442),
+             jD = aD(144),
+             VD = aD(1292),
+             eD = aD(1311);
```

#### 1481. `bundles/bloxd.io/main.js` (Changed code · before: `L25167` → after: `L25177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25177) · [Before (L25167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25167)

```diff
-             (0, Fm.i)() || (0, em.isDiscordClient)() && ((0, Fm.e)() ? (console.log("Discord: in discord preprod, loading preprod"), mm = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), mm = "bloxd.io"));
+             (0, SD.h)() || (0, yD.isDiscordClient)() && ((0, SD.f)() ? (console.log("Discord: in discord preprod, loading preprod"), DD = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), DD = "bloxd.io"));
```

#### 1482. `bundles/bloxd.io/main.js` (Changed code · before: `L25169-L25172` → after: `L25179-L25182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25179-L25182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25179-L25182) · [Before (L25169-L25172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25169-L25172)

```diff
-               crazyGamesNinetyNineNightsBundle: Om.c,
-               coolmathgames: nm.e,
-               preprod: gm.e,
-               staging: Ym.c,
+               crazyGamesNinetyNineNightsBundle: kD.d,
+               coolmathgames: TD.c,
+               preprod: vD.c,
+               staging: nD.e,
```

#### 1483. `bundles/bloxd.io/main.js` (Changed code · before: `L25179` → after: `L25189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25189) · [Before (L25179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25179)

```diff
-               } if (console.log(`Aggregator is ${mm}`), "bloxd.io" === mm && Pm.n) return dm = !0,
+               } if (console.log(`Aggregator is ${DD}`), "bloxd.io" === DD && eD.n) return KD = !0,
```

#### 1484. `bundles/bloxd.io/main.js` (Changed code · before: `L25186` → after: `L25196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25196) · [Before (L25186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25186)

```diff
-                   Om = mm => !am.has(mm) && !(0, bm.F)(Xm.c[mm]) && (am.add(mm), !0),
+                   kD = DD => !cD.has(DD) && !(0, CD.L)(mD.c[DD]) && (cD.add(DD), !0),
```

#### 1485. `bundles/bloxd.io/main.js` (Changed code · before: `L25214` → after: `L25224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25224) · [Before (L25214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25214)

```diff
-                   return 0 !== xm ? Xm : 0 === Qm ? [...Xm, Jm] : [...Xm, ...null !== (am = Am[Qm]) && void 0 !== am ? am : []]
+                   return 0 !== ED ? mD : 0 === aD ? [...mD, WD] : [...mD, ...null !== (cD = wD[aD]) && void 0 !== cD ? cD : []]
```

#### 1486. `bundles/bloxd.io/main.js` (Changed code · before: `L25231` → after: `L25241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25241) · [Before (L25231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25231)

```diff
-             return dm ? om : Vm.mc
+             return KD ? PD : FD.cc
```

#### 1487. `bundles/bloxd.io/main.js` (Changed code · before: `L25254-L25255` → after: `L25264-L25265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25264-L25265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25264-L25265) · [Before (L25254-L25255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25254-L25255)

```diff
-             const xm = null !== (mm = Nm().availableGameNamesWithVariation.categoryGroup) && void 0 !== mm ? mm : [];
-             return (0, Km.k)(xm)
+             const ED = null !== (DD = JD().availableGameNamesWithVariation.categoryGroup) && void 0 !== DD ? DD : [];
+             return (0, ID.i)(ED)
```

#### 1488. `bundles/bloxd.io/main.js` (Changed code · before: `L25266` → after: `L25276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25276) · [Before (L25266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25266)

```diff
-             const mm = (0, ym.e)(Nm());
+             const DD = (0, uD.c)(JD());
```

#### 1489. `bundles/bloxd.io/main.js` (Changed code · before: `L25273-L25274` → after: `L25283-L25284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25283-L25284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25283-L25284) · [Before (L25273-L25274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25273-L25274)

```diff
-             const Om = new Set((0, Vm.Fc)(Qm)),
-               nm = [...(0, ym.i)(Nm()), ...(0, am.j)(Em())];
+             const kD = new Set((0, FD.sc)(aD)),
+               TD = [...(0, uD.e)(JD()), ...(0, cD.m)(oD())];
```

#### 1490. `bundles/bloxd.io/main.js` (Changed code · before: `L25276` → after: `L25286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25286) · [Before (L25276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25276)

```diff
-               if ((0, Dm.g)(mm)) return !1;
+               if ((0, jD.k)(DD)) return !1;
```

#### 1491. `bundles/bloxd.io/main.js` (Changed code · before: `L25278` → after: `L25288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25288) · [Before (L25278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25278)

```diff
-               return !(0, bm.F)(am) && (xm(am.title).toLowerCase().includes(Qm) || xm(am.description).toLowerCase().includes(Qm) || Om.has(am.type))
+               return !(0, CD.L)(cD) && (ED(cD.title).toLowerCase().includes(aD) || ED(cD.description).toLowerCase().includes(aD) || kD.has(cD.type))
```

#### 1492. `bundles/bloxd.io/main.js` (Changed code · before: `L25281` → after: `L25291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25291) · [Before (L25281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25281)

```diff
-         }, , , , , , , , (mm, xm, Qm) => {
+         }, , , , , , , , , (DD, ED, aD) => {
```

#### 1493. `bundles/bloxd.io/main.js` (Changed code · before: `L25284-L25286` → after: `L25294-L25296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25294-L25296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25294-L25296) · [Before (L25284-L25286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25284-L25286)

```diff
-             i: () => um,
-             j: () => ym,
-             l: () => Dm
+             h: () => VD,
+             l: () => uD,
+             o: () => jD
```

#### 1494. `bundles/bloxd.io/main.js` (Changed code · before: `L25288-L25291` → after: `L25298-L25301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25298-L25301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25298-L25301) · [Before (L25288-L25291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25288-L25291)

```diff
-           var am = Qm(1233),
-             Xm = Qm(798),
-             Om = Qm(822),
-             nm = Qm(32);
+           var cD = aD(1300),
+             mD = aD(785),
+             kD = aD(806),
+             TD = aD(44);
```

#### 1495. `bundles/bloxd.io/main.js` (Changed code · before: `L25304` → after: `L25314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25314) · [Before (L25304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25304)

```diff
-             Km = (0, am.e)("cg_first_screen_v1", (() => (0, am.f)("cg_first_screen_v1"))),
+             ID = (0, cD.e)("cg_first_screen_v1", (() => (0, cD.i)("cg_first_screen_v1"))),
```

#### 1496. `bundles/bloxd.io/main.js` (Changed code · before: `L25306` → after: `L25316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25316) · [Before (L25306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25306)

```diff
-             em = Km.inCohort ? Xm.e.cg_first_screen_v1 : null,
+             yD = ID.inCohort ? mD.b.cg_first_screen_v1 : null,
```

#### 1497. `bundles/bloxd.io/main.js` (Changed code · before: `L25310` → after: `L25320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25320) · [Before (L25310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25310)

```diff
-             return null !== em && em in Ym ? em : null
+             return null !== yD && yD in nD ? yD : null
```

#### 1498. `bundles/bloxd.io/main.js` (Changed code · before: `L25314-L25315` → after: `L25324-L25325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25324-L25325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25324-L25325) · [Before (L25314-L25315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25314-L25315)

```diff
-             const mm = nm.f.getItem(gm);
-             return "number" === typeof mm && Number.isFinite(mm) ? mm : 0
+             const DD = TD.h.getItem(vD);
+             return "number" === typeof DD && Number.isFinite(DD) ? DD : 0
```

#### 1499. `bundles/bloxd.io/main.js` (Changed code · before: `L25319` → after: `L25329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25329) · [Before (L25319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25319)

```diff
-             null !== bm() && nm.f.setItem(gm, Vm() + 1)
+             null !== CD() && TD.h.setItem(vD, FD() + 1)
```

#### 1500. `bundles/bloxd.io/main.js` (Changed code · before: `L25326` → after: `L25336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25336) · [Before (L25326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25326)

```diff
-         }, , , , , , , (mm, xm, Qm) => {
+         }, , , , , , , , (DD, ED, aD) => {
```

#### 1501. `bundles/bloxd.io/main.js` (Changed code · before: `L25329` → after: `L25339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25339) · [Before (L25329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25329)

```diff
-             f: () => Fm
+             i: () => SD
```

#### 1502. `bundles/bloxd.io/main.js` (Changed code · before: `L25331-L25336` → after: `L25341-L25346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25341-L25346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25341-L25346) · [Before (L25331-L25336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25331-L25336)

```diff
-           var am = Qm(1238),
-             Xm = Qm(798),
-             Om = Qm(822),
-             nm = Qm(102),
-             gm = Qm(1246),
-             Ym = Qm(32);
+           var cD = aD(1306),
+             mD = aD(785),
+             kD = aD(806),
+             TD = aD(117),
+             vD = aD(1309),
+             nD = aD(44);
```

#### 1503. `bundles/bloxd.io/main.js` (Changed code · before: `L25345` → after: `L25355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25355) · [Before (L25345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25345)

```diff
-             if ("undefined" === typeof window || !(0, Xm.k)(mm)) return {
+             if ("undefined" === typeof window || !(0, mD.e)(DD)) return {
```

#### 1504. `bundles/bloxd.io/main.js` (Changed code · before: `L25349` → after: `L25359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25359) · [Before (L25349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25349)

```diff
-             const Qm = Ym.f.getItem(cm[mm]);
+             const aD = nD.h.getItem(sD[DD]);
```

#### 1505. `bundles/bloxd.io/main.js` (Changed code · before: `L25355` → after: `L25365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25365) · [Before (L25355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25355)

```diff
-               Om = Ym.f.setItem(cm[mm], am ? "in" : "out"),
+               kD = nD.h.setItem(sD[DD], cD ? "in" : "out"),
```

#### 1506. `bundles/bloxd.io/main.js` (Changed code · before: `L25365-L25367` → after: `L25375-L25377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25375-L25377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25375-L25377) · [Before (L25365-L25367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25365-L25367)

```diff
-             if ("crazygames" !== Om.siteUsed || "true" !== nm.currentUrl.getSearchParam("isFirstSession") || !gm.j || (0, am.g)()) return !1;
-             if ((0, Om.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === mm && "in" !== Ym.f.getItem(cm.classic_home_v1);
-             const Qm = null !== (xm = ym) && void 0 !== xm ? xm : Ym.f.getItem(Km);
+             if ("crazygames" !== kD.siteUsed || "true" !== TD.currentUrl.getSearchParam("isFirstSession") || !vD.i || (0, cD.h)()) return !1;
+             if ((0, kD.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === DD && "in" !== nD.h.getItem(sD.classic_home_v1);
+             const aD = null !== (ED = uD) && void 0 !== ED ? ED : nD.h.getItem(ID);
```

#### 1507. `bundles/bloxd.io/main.js` (Changed code · before: `L25372` → after: `L25382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25382) · [Before (L25372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25372)

```diff
-               const xm = Ym.f.getItem(cm[mm]);
+               const ED = nD.h.getItem(sD[DD]);
```

#### 1508. `bundles/bloxd.io/main.js` (Changed code · before: `L25374` → after: `L25384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25384) · [Before (L25374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25374)

```diff
-             }(Fm) && (!(0, Xm.k)(Fm) || (ym = Math.random() < .5 ? mm : Fm, Ym.f.setItem(Km, ym), ym === mm))
+             }(SD) && (!(0, mD.e)(SD) || (uD = Math.random() < .5 ? DD : SD, nD.h.setItem(ID, uD), uD === DD))
```

#### 1509. `bundles/bloxd.io/main.js` (Changed code · before: `L25376` → after: `L25386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25386) · [Before (L25376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25376)

```diff
-         }, , , , , (mm, xm, Qm) => {
+         }, , , , , , (DD, ED, aD) => {
```

#### 1510. `bundles/bloxd.io/main.js` (Changed code · before: `L25378-L25379` → after: `L25388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25388) · [Before (L25378-L25379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25378-L25379)

```diff
-             b: () => em,
-             d: () => ym,
+             c: () => yD,
```

#### 1511. `bundles/bloxd.io/main.js` (Changed code · before: `L25381` → after: `L25390-L25391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25390-L25391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25390-L25391) · [Before (L25381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25381)

```diff
-             i: () => Km
+             h: () => vD,
+             k: () => ID
```

#### 1512. `bundles/bloxd.io/main.js` (Changed code · before: `L25383-L25386` → after: `L25393-L25396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25393-L25396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25393-L25396) · [Before (L25383-L25386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25383-L25386)

```diff
-           var am = Qm(23),
-             Xm = Qm(822),
-             Om = Qm(102),
-             nm = Qm(1246);
+           var cD = aD(28),
+             mD = aD(806),
+             kD = aD(117),
+             TD = aD(1309);
```

#### 1513. `bundles/bloxd.io/main.js` (Changed code · before: `L25389` → after: `L25399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25399) · [Before (L25389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25389)

```diff
-             return (0, nm.o)() || Om.currentUrl.hasSearchParam("g") || (0, Xm.is99NightsCrazyGamesBundle)()
+             return (0, TD.p)() || kD.currentUrl.hasSearchParam("g") || (0, mD.is99NightsCrazyGamesBundle)()
```

#### 1514. `bundles/bloxd.io/main.js` (Changed code · before: `L25399` → after: `L25409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25409) · [Before (L25399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25399)

```diff
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm.o;
+             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TD.p;
```

#### 1515. `bundles/bloxd.io/main.js` (Changed code · before: `L25404` → after: `L25414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25414) · [Before (L25404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25404)

```diff
-             let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nm.o;
+             let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TD.p;
```

#### 1516. `bundles/bloxd.io/main.js` (Changed code · before: `L25408` → after: `L25418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25418) · [Before (L25408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25408)

```diff
-                 am.k.unsubscribe(Km), cm.delete(gm), xm()
+                 cD.l.unsubscribe(ID), sD.delete(vD), ED()
```

#### 1517. `bundles/bloxd.io/main.js` (Changed code · before: `L25413` → after: `L25423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25423) · [Before (L25413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25413)

```diff
-               Km = am.k.subscribe("appManagerUpdated|gameState", (mm => {
+               ID = cD.l.subscribe("appManagerUpdated|gameState", (DD => {
```

#### 1518. `bundles/bloxd.io/main.js` (Changed code · before: `L25418` → after: `L25428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25428) · [Before (L25418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25418)

```diff
-         }, , , , , , , , (mm, xm, Qm) => {
+         }, , , (DD, ED, aD) => {
```

#### 1519. `bundles/bloxd.io/main.js` (Changed code · before: `L25424-L25425` → after: `L25434-L25436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25434-L25436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25434-L25436) · [Before (L25424-L25425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25424-L25425)

```diff
-             d: () => Xm,
-             f: () => am,
+             c: () => mD,
+             g: () => cD,
+             h: () => kD,
```

#### 1520. `bundles/bloxd.io/main.js` (Changed code · before: `L25427-L25430` → after: `L25438-L25440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25438-L25440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25438-L25440) · [Before (L25427-L25430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25427-L25430)

```diff
-             j: () => cm,
-             k: () => Ym,
-             o: () => gm,
-             p: () => nm
+             m: () => nD,
+             p: () => vD,
+             q: () => TD
```

#### 1521. `bundles/bloxd.io/main.js` (Changed code · before: `L25447` → after: `L25457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25457) · [Before (L25447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25447)

```diff
-         }, , , , , , , , , (mm, xm, Qm) => {
+         }, , (DD, ED, aD) => {
```

#### 1522. `bundles/bloxd.io/main.js` (Changed code · before: `L25449-L25450` → after: `L25459-L25460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25459-L25460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25459-L25460) · [Before (L25449-L25450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25449-L25450)

```diff
-             e: () => ym,
-             h: () => Ym,
+             d: () => uD,
+             g: () => nD,
```

#### 1523. `bundles/bloxd.io/main.js` (Changed code · before: `L25454-L25458` → after: `L25464-L25468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25464-L25468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25464-L25468) · [Before (L25454-L25458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25454-L25458)

```diff
-           var am = Qm(798),
-             Xm = Qm(1233),
-             Om = Qm(822),
-             nm = Qm(1260),
-             gm = Qm(32);
+           var cD = aD(785),
+             mD = aD(1300),
+             kD = aD(806),
+             TD = aD(1317),
+             vD = aD(44);
```

#### 1524. `bundles/bloxd.io/main.js` (Changed code · before: `L25461` → after: `L25471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25471) · [Before (L25461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25461)

```diff
-               return "crazygames" === Om.siteUsed ? (0, Xm.f)("classic_home_v1") : nm.f
+               return "crazygames" === kD.siteUsed ? (0, mD.i)("classic_home_v1") : TD.f
```

#### 1525. `bundles/bloxd.io/main.js` (Changed code · before: `L25464-L25466` → after: `L25474-L25476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25474-L25476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25474-L25476) · [Before (L25464-L25466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25464-L25466)

```diff
-             ym = cm.inCohort ? am.e.classic_home_v1 : null,
-             em = "classic" === ym && !0 !== gm.f.getItem(Ym) && !(0, Om.is99NightsCrazyGamesBundle)()
-         }, , , , , (mm, xm, Qm) => {
+             uD = sD.inCohort ? cD.b.classic_home_v1 : null,
+             yD = "classic" === uD && !0 !== vD.h.getItem(nD) && !(0, kD.is99NightsCrazyGamesBundle)()
+         }, , , , , , (DD, ED, aD) => {
```

#### 1526. `bundles/bloxd.io/main.js` (Changed code · before: `L25471-L25476` → after: `L25481-L25486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25481-L25486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25481-L25486) · [Before (L25471-L25476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25471-L25476)

```diff
-           var am = Qm(1266),
-             Xm = Qm(1238),
-             Om = Qm(89),
-             nm = Qm(1246),
-             gm = Qm(32),
-             Ym = Qm(1102);
+           var cD = aD(1323),
+             mD = aD(1306),
+             kD = aD(104),
+             TD = aD(1309),
+             vD = aD(44),
+             nD = aD(1126);
```

#### 1527. `bundles/bloxd.io/main.js` (Changed code · before: `L25480` → after: `L25490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25490) · [Before (L25480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25480)

```diff
-             return Om.featureFlags.tellsNewPlayers && nm.j && !(0, Xm.g)() && !am.b
+             return kD.featureFlags.tellsNewPlayers && TD.i && !(0, mD.h)() && !cD.e
```

#### 1528. `bundles/bloxd.io/main.js` (Changed code · before: `L25484` → after: `L25494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25494) · [Before (L25484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25484)

```diff
-             const mm = gm.f.getItem(cm);
+             const DD = vD.h.getItem(sD);
```

#### 1529. `bundles/bloxd.io/main.js` (Changed code · before: `L25487` → after: `L25497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25497) · [Before (L25487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25487)

```diff
-           const em = "undefined" !== typeof window && Ym.u && Km() && !ym(),
+           const yD = "undefined" !== typeof window && nD.A && ID() && !uD(),
```

#### 1530. `bundles/bloxd.io/main.js` (Changed code · before: `L25490-L25491` → after: `L25500-L25501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25500-L25501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25500-L25501) · [Before (L25490-L25491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25490-L25491)

```diff
-               const mm = Km() && await Ym.i;
-               return gm.f.setItem(cm, mm ? "in" : "out"), mm
+               const DD = ID() && await nD.m;
+               return vD.h.setItem(sD, DD ? "in" : "out"), DD
```

#### 1531. `bundles/bloxd.io/main.js` (Changed code · before: `L25495-L25496` → after: `L25505-L25506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25505-L25506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25505-L25506) · [Before (L25495-L25496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25495-L25496)

```diff
-             b: () => am,
-             f: () => Xm
+             e: () => cD,
+             h: () => mD
```

#### 1532. `bundles/bloxd.io/main.js` (Changed code · before: `L25502` → after: `L25512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25512) · [Before (L25502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25502)

```diff
-             const xm = null !== (mm = window.bloxdRecoveryLink) && void 0 !== mm ? mm : null;
+             const ED = null !== (DD = window.bloxdRecoveryLink) && void 0 !== DD ? DD : null;
```

#### 1533. `bundles/bloxd.io/main.js` (Changed code · before: `L25505` → after: `L25515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25515) · [Before (L25505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25505)

```diff
-         }, , , , , , , , (mm, xm, Qm) => {
+         }, , , , (DD, ED, aD) => {
```

#### 1534. `bundles/bloxd.io/main.js` (Changed code · before: `L25507` → after: `L25517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25517) · [Before (L25507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25507)

```diff
-             c: () => am
+             d: () => cD
```

#### 1535. `bundles/bloxd.io/main.js` (Changed code · before: `L25526` → after: `L25536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25536) · [Before (L25526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25526)

```diff
-         }, , , , , , , , (mm, xm, Qm) => {
+         }, , , , (DD, ED, aD) => {
```

#### 1536. `bundles/bloxd.io/main.js` (Changed code · before: `L25528` → after: `L25538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25538) · [Before (L25528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25528)

```diff
-             e: () => am
+             c: () => cD
```

#### 1537. `bundles/bloxd.io/main.js` (Changed code · before: `L25559` → after: `L25569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25569) · [Before (L25559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25559)

```diff
-         }, , , , , , (mm, xm, Qm) => {
+         }, , , , , , , (DD, ED, aD) => {
```

#### 1538. `bundles/bloxd.io/main.js` (Changed code · before: `L25561` → after: `L25571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25571) · [Before (L25561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25561)

```diff
-             e: () => am
+             c: () => cD
```

#### 1539. `bundles/bloxd.io/main.js` (Changed code · before: `L25568` → after: `L25578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25578) · [Before (L25568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25568)

```diff
-                   [...Qm(1295).d]
+                   [...aD(1346).e]
```

#### 1540. `bundles/bloxd.io/main.js` (Changed code · before: `L25574` → after: `L25584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25584) · [Before (L25574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25574)

```diff
-         }, , , , , , , (mm, xm, Qm) => {
+         }, , , , , , , , (DD, ED, aD) => {
```

#### 1541. `bundles/bloxd.io/main.js` (Changed code · before: `L25576-L25577` → after: `L25586-L25587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25586-L25587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25586-L25587) · [Before (L25576-L25577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25576-L25577)

```diff
-             d: () => am,
-             h: () => Om
+             e: () => cD,
+             f: () => kD
```

#### 1542. `bundles/bloxd.io/main.js` (Changed code · before: `L25583` → after: `L25593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25593) · [Before (L25583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25583)

```diff
-         }, , , , (mm, xm, Qm) => {
+         }, , , (DD, ED, aD) => {
```

#### 1543. `bundles/bloxd.io/main.js` (Changed code · before: `L25585` → after: `L25595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25595) · [Before (L25585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25585)

```diff
-             c: () => am
+             e: () => cD
```

#### 1544. `bundles/bloxd.io/main.js` (Changed code · before: `L25602` → after: `L25612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25612) · [Before (L25602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25602)

```diff
-         }, , , , (mm, xm, Qm) => {
+         }, , (DD, ED, aD) => {
```

#### 1545. `bundles/bloxd.io/main.js` (Changed code · before: `L25622` → after: `L25632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25632) · [Before (L25622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25622)

```diff
-         }, , , , , , , , , (mm, xm, Qm) => {
+         }, , , , , , (DD, ED, aD) => {
```

#### 1546. `bundles/bloxd.io/main.js` (Changed code · before: `L25624-L25626` → after: `L25634-L25636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25634-L25636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25634-L25636) · [Before (L25624-L25626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25624-L25626)

```diff
-             d: () => Km,
-             g: () => ym,
-             k: () => em
+             b: () => ID,
+             f: () => uD,
+             i: () => yD
```

#### 1547. `bundles/bloxd.io/main.js` (Changed code · before: `L25628-L25634` → after: `L25638-L25644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25638-L25644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25638-L25644) · [Before (L25628-L25634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25628-L25634)

```diff
-           var am = Qm(127),
-             Xm = Qm(1295),
-             Om = Qm(1319),
-             nm = Qm(1327),
-             gm = Qm(463),
-             Ym = Qm(110);
-           const cm = new Set([...nm.f, gm.k]);
+           var cD = aD(144),
+             mD = aD(1346),
+             kD = aD(1366),
+             TD = aD(1375),
+             vD = aD(453),
+             nD = aD(128);
+           const sD = new Set([...TD.e, vD.n]);
```

#### 1548. `bundles/bloxd.io/main.js` (Changed code · before: `L25640-L25641` → after: `L25650-L25651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25650-L25651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25650-L25651) · [Before (L25640-L25641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25640-L25641)

```diff
-               if (!cm.has(Qm) || (0, am.g)(nm) || Xm.h.has(nm)) continue;
-               const gm = (0, Om.h)(nm, !0);
+               if (!sD.has(aD) || (0, cD.k)(TD) || mD.f.has(TD)) continue;
+               const vD = (0, kD.f)(TD, !0);
```

#### 1549. `bundles/bloxd.io/main.js` (Changed code · before: `L25654` → after: `L25664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25664) · [Before (L25654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25654)

```diff
-             return null !== (xm = Km.find((xm => xm === mm))) && void 0 !== xm ? xm : null
+             return null !== (ED = ID.find((ED => ED === DD))) && void 0 !== ED ? ED : null
```

#### 1550. `bundles/bloxd.io/main.js` (Changed code · before: `L25665` → after: `L25675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25675) · [Before (L25665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25665)

```diff
-         }, , , , , , , (mm, xm, Qm) => {
+         }, , , , , , , , , (DD, ED, aD) => {
```

#### 1551. `bundles/bloxd.io/main.js` (Changed code · before: `L25667-L25669` → after: `L25677-L25679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25677-L25679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25677-L25679) · [Before (L25667-L25669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25667-L25669)

```diff
-             e: () => Ym,
-             h: () => gm,
-             i: () => cm
+             d: () => nD,
+             f: () => vD,
+             h: () => sD
```

#### 1552. `bundles/bloxd.io/main.js` (Changed code · before: `L25671-L25673` → after: `L25681-L25683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25681-L25683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25681-L25683) · [Before (L25671-L25673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25671-L25673)

```diff
-           var am = Qm(127),
-             Xm = Qm(135),
-             Om = Qm(463);
+           var cD = aD(144),
+             mD = aD(148),
+             kD = aD(453);
```

#### 1553. `bundles/bloxd.io/main.js` (Changed code · before: `L25677` → after: `L25687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25687) · [Before (L25677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25677)

```diff
-             return (0, am.g)(mm) ? Ym((0, am.p)(mm)) : mm !== Om.i || xm ? nm.includes(mm) ? "classic_survivalFactory" : "classic" === (0, Xm.qb)(mm) ? mm : (0, Xm.qb)(mm) : "classic_worlds"
+             return (0, cD.k)(DD) ? nD((0, cD.r)(DD)) : DD !== kD.j || ED ? TD.includes(DD) ? "classic_survivalFactory" : "classic" === (0, mD.Gb)(DD) ? DD : (0, mD.Gb)(DD) : "classic_worlds"
```

#### 1554. `bundles/bloxd.io/main.js` (Changed code · before: `L25681` → after: `L25691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25691) · [Before (L25681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25681)

```diff
-             return (0, am.u)(mm)
+             return (0, cD.t)(DD)
```

#### 1555. `bundles/bloxd.io/main.js` (Changed code · before: `L25685-L25686` → after: `L25695-L25696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25695-L25696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25695-L25696) · [Before (L25685-L25686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25685-L25686)

```diff
-             const xm = (0, am.p)(mm);
-             return xm && (0, Xm.hc)(xm) ? xm : null
+             const ED = (0, cD.r)(DD);
+             return ED && (0, mD.xc)(ED) ? ED : null
```

#### 1556. `bundles/bloxd.io/main.js` (Changed code · before: `L25688` → after: `L25698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25698) · [Before (L25688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25688)

```diff
-         }, , , , , , , , (mm, xm, Qm) => {
+         }, , , , , , , , , (DD, ED, aD) => {
```

#### 1557. `bundles/bloxd.io/main.js` (Changed code · before: `L25690-L25691` → after: `L25700-L25701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25700-L25701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25700-L25701) · [Before (L25690-L25691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25690-L25691)

```diff
-             b: () => Xm,
-             f: () => am
+             c: () => mD,
+             e: () => cD
```

#### 1558. `bundles/bloxd.io/main.js` (Changed code · before: `L25695` → after: `L25705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25705) · [Before (L25695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25695)

```diff
-         }, , , (mm, xm, Qm) => {
+         }, , , , , (DD, ED, aD) => {
```

#### 1559. `bundles/bloxd.io/main.js` (Changed code · before: `L25709` → after: `L25719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25719) · [Before (L25709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25709)

```diff
-             return [...am(mm), ...null !== (xm = mm.openGamesOffHomePage) && void 0 !== xm ? xm : []]
+             return [...cD(DD), ...null !== (ED = DD.openGamesOffHomePage) && void 0 !== ED ? ED : []]
```

#### 1560. `bundles/bloxd.io/main.js` (Changed code · before: `L25712-L25713` → after: `L25722-L25723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25722-L25723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25722-L25723) · [Before (L25712-L25713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25712-L25713)

```diff
-             e: () => am,
-             i: () => Xm
+             c: () => cD,
+             e: () => mD
```

#### 1561. `bundles/bloxd.io/main.js` (Changed code · before: `L25721-L25723` → after: `L25730-L25733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25730-L25733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25730-L25733) · [Before (L25721-L25723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25721-L25723)

```diff
-             l: () => Fm,
-             p: () => Km,
-             t: () => Om
+             m: () => yD,
+             q: () => SD,
+             u: () => ID,
+             w: () => kD
```

#### 1562. `bundles/bloxd.io/main.js` (Changed code · before: `L25725` → after: `L25735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25735) · [Before (L25725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25725)

```diff
-           var am = Qm(1346);
+           var cD = aD(1394);
```

#### 1563. `bundles/bloxd.io/main.js` (Changed code · before: `L25803` → after: `L25813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25813) · [Before (L25803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25803)

```diff
-             return void 0 !== Qm && (0, am.h)(am.f[Qm], xm) ? Qm : null
+             return void 0 !== aD && (0, cD.k)(cD.g[aD], ED) ? aD : null
```

#### 1564. `bundles/bloxd.io/main.js` (Changed code · before: `L25809-L25810` → after: `L25819-L25820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25819-L25820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25819-L25820) · [Before (L25809-L25810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25809-L25810)

```diff
-               Xm = void 0 === Qm ? 0 : am.f[Qm].startsAt.getTime() - xm;
-             return Xm > 0 ? Xm : null
+               mD = void 0 === aD ? 0 : cD.g[aD].startsAt.getTime() - ED;
+             return mD > 0 ? mD : null
```

#### 1565. `bundles/bloxd.io/main.js` (Changed code · before: `L25820` → after: `L25830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25830) · [Before (L25820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25820)

```diff
-         }, , , , , , , , , (mm, xm, Qm) => {
+         }, , , , , , , (DD, ED, aD) => {
```

#### 1566. `bundles/bloxd.io/main.js` (Changed code · before: `L25822-L25824` → after: `L25832-L25834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25832-L25834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25832-L25834) · [Before (L25822-L25824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25822-L25824)

```diff
-             c: () => gm,
-             f: () => Om,
-             h: () => nm
+             e: () => vD,
+             g: () => kD,
+             k: () => TD
```

#### 1567. `bundles/bloxd.io/main.js` (Changed code · before: `L25911` → after: `L25921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25921) · [Before (L25911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25911)

```diff
-         }, , , (mm, xm) => {
+         }, , , , , (DD, ED) => {
```

#### 1568. `bundles/bloxd.io/main.js` (Changed code · before: `L25939` → after: `L25949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25949) · [Before (L25939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25939)

```diff
-         }, , (mm, xm, Qm) => {
+         }, , , , , , , , (DD, ED, aD) => {
```

#### 1569. `bundles/bloxd.io/main.js` (Changed code · before: `L25941-L25943` → after: `L25951-L25952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25951-L25952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25951-L25952) · [Before (L25941-L25943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25941-L25943)

```diff
-             b: () => ym,
-             d: () => Km,
-             g: () => bm,
+             c: () => uD,
+             f: () => ID,
```

#### 1570. `bundles/bloxd.io/main.js` (Changed code · before: `L25945` → after: `L25954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25954) · [Before (L25945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25945)

```diff
-             m: () => em,
+             n: () => SD,
```

#### 1571. `bundles/bloxd.io/main.js` (Changed code · before: `L25947` → after: `L25956-L25957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25956-L25957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25956-L25957) · [Before (L25947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25947)

```diff
-             r: () => Vm
+             s: () => jD,
+             w: () => FD
```

#### 1572. `bundles/bloxd.io/main.js` (Changed code · before: `L25949-L25955` → after: `L25959-L25965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25959-L25965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25959-L25965) · [Before (L25949-L25955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25949-L25955)

```diff
-           var am = Qm(454),
-             Xm = Qm(54),
-             Om = Qm(16),
-             nm = Qm(1358),
-             gm = Qm(23),
-             Ym = Qm(1361),
-             cm = Qm(1363);
+           var cD = aD(442),
+             mD = aD(70),
+             kD = aD(25),
+             TD = aD(1411),
+             vD = aD(28),
+             nD = aD(1415),
+             sD = aD(1424);
```

#### 1573. `bundles/bloxd.io/main.js` (Changed code · before: `L25964` → after: `L25974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25974) · [Before (L25964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25964)

```diff
-               return (0, Ym.M)(this.stack())
+               return (0, nD.O)(this.stack())
```

#### 1574. `bundles/bloxd.io/main.js` (Changed code · before: `L25982` → after: `L25992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25992) · [Before (L25982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25982)

```diff
-               this.openPageOver(am.r.SETTINGS, {
+               this.openPageOver(cD.p.SETTINGS, {
```

#### 1575. `bundles/bloxd.io/main.js` (Changed code · before: `L25987` → after: `L25997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L25997) · [Before (L25987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25987)

```diff
-               this.write(cm.n(this.stack()))
+               this.write(sD.m(this.stack()))
```

#### 1576. `bundles/bloxd.io/main.js` (Changed code · before: `L25991` → after: `L26001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26001) · [Before (L25991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25991)

```diff
-               this.write(cm.k(this.stack(), mm, xm))
+               this.write(sD.i(this.stack(), DD, ED))
```

#### 1577. `bundles/bloxd.io/main.js` (Changed code · before: `L25996` → after: `L26006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26006) · [Before (L25996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25996)

```diff
-               null === this.dialogGate || (0, Ym.B)(Qm) === mm && !this.dialogGate(mm) || this.write(Qm)
+               null === this.dialogGate || (0, nD.u)(aD) === DD && !this.dialogGate(DD) || this.write(aD)
```

#### 1578. `bundles/bloxd.io/main.js` (Changed code · before: `L25999` → after: `L26009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26009) · [Before (L25999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L25999)

```diff
-               this.write(cm.d(this.stack()))
+               this.write(sD.e(this.stack()))
```

#### 1579. `bundles/bloxd.io/main.js` (Changed code · before: `L26002` → after: `L26012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26012) · [Before (L26002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26002)

```diff
-               this.write(cm.h(this.stack(), mm))
+               this.write(sD.f(this.stack(), DD))
```

#### 1580. `bundles/bloxd.io/main.js` (Changed code · before: `L26005` → after: `L26015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26015) · [Before (L26005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26005)

```diff
-               return (0, Ym.J)(this.stack())
+               return (0, nD.K)(this.stack())
```

#### 1581. `bundles/bloxd.io/main.js` (Changed code · before: `L26015` → after: `L26025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26025) · [Before (L26015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26015)

```diff
-                 (0, Ym.o)(this.stack(), mm) && (0, Ym.C)(this.stack()) !== mm;) {
+                 (0, nD.g)(this.stack(), DD) && (0, nD.y)(this.stack()) !== DD;) {
```

#### 1582. `bundles/bloxd.io/main.js` (Changed code · before: `L26019` → after: `L26029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26029) · [Before (L26019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26019)

```diff
-               return (0, Ym.C)(this.stack()) === mm
+               return (0, nD.y)(this.stack()) === DD
```

#### 1583. `bundles/bloxd.io/main.js` (Changed code · before: `L26026` → after: `L26036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26036) · [Before (L26026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26026)

```diff
-               this.write(cm.A(this.stack(), mm))
+               this.write(sD.C(this.stack(), DD))
```

#### 1584. `bundles/bloxd.io/main.js` (Changed code · before: `L26029` → after: `L26039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26039) · [Before (L26029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26029)

```diff
-               this.inGame() || this.write(cm.u(this.stack()))
+               this.inGame() || this.write(sD.t(this.stack()))
```

#### 1585. `bundles/bloxd.io/main.js` (Changed code · before: `L26066` → after: `L26076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26076) · [Before (L26066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26066)

```diff
-               this.write(cm.y(this.stack()))
+               this.write(sD.w(this.stack()))
```

#### 1586. `bundles/bloxd.io/main.js` (Changed code · before: `L26070` → after: `L26080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26080) · [Before (L26070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26070)

```diff
-               return (0, Ym.o)(Qm, mm) && (0, Ym.C)(cm.d(Qm)) !== mm && this.askHolds(xm)
+               return (0, nD.g)(aD, DD) && (0, nD.y)(sD.e(aD)) !== DD && this.askHolds(ED)
```

#### 1587. `bundles/bloxd.io/main.js` (Changed code · before: `L26092` → after: `L26102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26102) · [Before (L26092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26092)

```diff
-           }(Om.e);
+           }(kD.d);
```

#### 1588. `bundles/bloxd.io/main.js` (Changed code · before: `L26095` → after: `L26105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26105) · [Before (L26095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26095)

```diff
-             (0, nm.e)(mm) && Km.close()
+             (0, TD.d)(DD) && ID.close()
```

#### 1589. `bundles/bloxd.io/main.js` (Changed code · before: `L26099` → after: `L26109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26109) · [Before (L26099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26099)

```diff
-             return (0, Om.s)(["menuStack"]).menuStack
+             return (0, kD.n)(["menuStack"]).menuStack
```

#### 1590. `bundles/bloxd.io/main.js` (Changed code · before: `L26109` → after: `L26119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26119) · [Before (L26109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26109)

```diff
-                 Xm = gm.k.subscribe("appManagerUpdated|menuStack", xm);
+                 mD = vD.l.subscribe("appManagerUpdated|menuStack", ED);
```

#### 1591. `bundles/bloxd.io/main.js` (Changed code · before: `L26111` → after: `L26121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26121) · [Before (L26111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26111)

```diff
-                 gm.k.unsubscribe(Xm)
+                 vD.l.unsubscribe(mD)
```

#### 1592. `bundles/bloxd.io/main.js` (Changed code · before: `L26117` → after: `L26127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26127) · [Before (L26117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26117)

```diff
-             return (0, Ym.j)(em())
+             return (0, nD.d)(yD())
```

#### 1593. `bundles/bloxd.io/main.js` (Changed code · before: `L26121` → after: `L26131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26131) · [Before (L26121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26121)

```diff
-             return (0, Ym.J)(em())
+             return (0, nD.K)(yD())
```

#### 1594. `bundles/bloxd.io/main.js` (Changed code · before: `L26125` → after: `L26135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26135) · [Before (L26125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26125)

```diff
-             return (0, Ym.B)(em())
+             return (0, nD.u)(yD())
```

#### 1595. `bundles/bloxd.io/main.js` (Changed code · before: `L26127` → after: `L26137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26137) · [Before (L26127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26127)

```diff
-           gm.k.subscribe("appManagerUpdated|gameState", (() => {
+           vD.l.subscribe("appManagerUpdated|gameState", (() => {
```

#### 1596. `bundles/bloxd.io/main.js` (Changed code · before: `L26130` → after: `L26140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26140) · [Before (L26130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26130)

```diff
-         }, , , , , , , (mm, xm, Qm) => {
+         }, , , , (DD, ED, aD) => {
```

#### 1597. `bundles/bloxd.io/main.js` (Changed code · before: `L26135` → after: `L26145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26145) · [Before (L26135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26135)

```diff
-             e: () => am
+             d: () => cD
```

#### 1598. `bundles/bloxd.io/main.js` (Changed code · before: `L26137` → after: `L26147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26147) · [Before (L26137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26137)

```diff
-         }, , , (mm, xm, Qm) => {
+         }, , , , (DD, ED, aD) => {
```

#### 1599. `bundles/bloxd.io/main.js` (Changed code · before: `L26143-L26145` → after: `L26151-L26153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26151-L26153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26151-L26153) · [Before (L26143-L26145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26143-L26145)

```diff
-             I: () => Xm,
-             J: () => Dm,
-             M: () => gm,
+             K: () => jD,
+             O: () => vD,
+             b: () => TD,
```

#### 1600. `bundles/bloxd.io/main.js` (Changed code · before: `L26148` → after: `L26157-L26158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26157-L26158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26157-L26158) · [Before (L26148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26148)

```diff
-             j: () => Vm,
+             g: () => ID,
+             k: () => CD,
```

#### 1601. `bundles/bloxd.io/main.js` (Changed code · before: `L26150` → after: `L26160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26160) · [Before (L26150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26150)

```diff
-             o: () => Km,
+             n: () => eD,
```

#### 1602. `bundles/bloxd.io/main.js` (Changed code · before: `L26153` → after: `L26163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26163) · [Before (L26153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26153)

```diff
-             x: () => Pm,
+             y: () => nD,
```

#### 1603. `bundles/bloxd.io/main.js` (Changed code · before: `L26156` → after: `L26166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26166) · [Before (L26156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26156)

```diff
-           var am = Qm(454);
+           var cD = aD(442);
```

#### 1604. `bundles/bloxd.io/main.js` (Changed code · before: `L26178` → after: `L26188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26188) · [Before (L26178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26178)

```diff
-             return null !== (xm = mm.at(-1)) && void 0 !== xm ? xm : null
+             return null !== (ED = DD.at(-1)) && void 0 !== ED ? ED : null
```

#### 1605. `bundles/bloxd.io/main.js` (Changed code · before: `L26219` → after: `L26229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26229) · [Before (L26219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26219)

```diff
-             return "dialog" === (null === xm || void 0 === xm ? void 0 : xm.kind) ? xm : null
+             return "dialog" === (null === ED || void 0 === ED ? void 0 : ED.kind) ? ED : null
```

#### 1606. `bundles/bloxd.io/main.js` (Changed code · before: `L26228` → after: `L26238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26238) · [Before (L26228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26228)

```diff
-                 return "number" === typeof mm.page ? null !== (xm = am.r[mm.page]) && void 0 !== xm ? xm : String(mm.page) : mm.page;
+                 return "number" === typeof DD.page ? null !== (ED = cD.p[DD.page]) && void 0 !== ED ? ED : String(DD.page) : DD.page;
```

#### 1607. `bundles/bloxd.io/main.js` (Changed code · before: `L26240` → after: `L26250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26250) · [Before (L26240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26240)

```diff
-             return null !== (xm = null === (Qm = Dm(mm)) || void 0 === Qm ? void 0 : Qm.menu) && void 0 !== xm ? xm : null
+             return null !== (ED = null === (aD = jD(DD)) || void 0 === aD ? void 0 : aD.menu) && void 0 !== ED ? ED : null
```

#### 1608. `bundles/bloxd.io/main.js` (Changed code · before: `L26242` → after: `L26252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26252) · [Before (L26242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26242)

```diff
-         }, , (mm, xm, Qm) => {
+         }, , , , , , , , , (DD, ED, aD) => {
```

#### 1609. `bundles/bloxd.io/main.js` (Changed code · before: `L26244-L26248` → after: `L26254-L26258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26254-L26258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26254-L26258) · [Before (L26244-L26248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26244-L26248)

```diff
-             A: () => um,
-             d: () => Fm,
-             h: () => em,
-             k: () => Km,
-             n: () => cm,
+             C: () => VD,
+             e: () => SD,
+             f: () => yD,
+             i: () => ID,
+             m: () => sD,
```

#### 1610. `bundles/bloxd.io/main.js` (Changed code · before: `L26251` → after: `L26261-L26262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26261-L26262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26261-L26262) · [Before (L26251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26251)

```diff
-             u: () => bm,
+             t: () => CD,
+             v: () => jD,
```

#### 1611. `bundles/bloxd.io/main.js` (Changed code · before: `L26256-L26257` → after: `L26266-L26267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26266-L26267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26266-L26267) · [Before (L26256-L26257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26256-L26257)

```diff
-           var am = Qm(454),
-             Xm = Qm(1361);
+           var cD = aD(442),
+             mD = aD(1415);
```

#### 1612. `bundles/bloxd.io/main.js` (Changed code · before: `L26271` → after: `L26281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26281) · [Before (L26271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26271)

```diff
-             return "page" !== (null === (am = (0, Xm.M)(nm)) || void 0 === am ? void 0 : am.kind) ? [...nm, (0, Xm.D)(xm)] : (0, Xm.C)(nm) === xm ? nm.length === mm.length ? mm : nm : Qm ? [...em(nm, xm), (0, Xm.D)(xm)] : null !== (Om = function(mm, xm, Qm) {
+             return "page" !== (null === (cD = (0, mD.O)(TD)) || void 0 === cD ? void 0 : cD.kind) ? [...TD, (0, mD.z)(ED)] : (0, mD.y)(TD) === ED ? TD.length === DD.length ? DD : TD : aD ? [...yD(TD, ED), (0, mD.z)(ED)] : null !== (kD = function(DD, ED, aD) {
```

#### 1613. `bundles/bloxd.io/main.js` (Changed code · before: `L26275-L26276` → after: `L26285-L26286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26285-L26286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26285-L26286) · [Before (L26275-L26276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26275-L26276)

```diff
-               return Xm.length === mm.length ? mm : Xm
-             }(mm, nm, xm)) && void 0 !== Om ? Om : [...nm.slice(0, -1), (0, Xm.D)(xm)]
+               return mD.length === DD.length ? DD : mD
+             }(DD, TD, ED)) && void 0 !== kD ? kD : [...TD.slice(0, -1), (0, mD.z)(ED)]
```

#### 1614. `bundles/bloxd.io/main.js` (Changed code · before: `L26280` → after: `L26290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26290) · [Before (L26280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26280)

```diff
-             return mm.length > 0 ? mm : [Xm.I]
+             return DD.length > 0 ? DD : [mD.H]
```

#### 1615. `bundles/bloxd.io/main.js` (Changed code · before: `L26284-L26285` → after: `L26294-L26295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26294-L26295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26294-L26295) · [Before (L26284-L26285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26284-L26285)

```diff
-             const am = (0, Xm.J)(mm);
-             return null !== am && am.menu === xm && am.opt === Qm ? mm : Om.has(xm) ? [...Fm(mm), (0, Xm.c)(xm, Qm)] : [(0, Xm.c)(xm, Qm)]
+             const cD = (0, mD.K)(DD);
+             return null !== cD && cD.menu === ED && cD.opt === aD ? DD : kD.has(ED) ? [...SD(DD), (0, mD.b)(ED, aD)] : [(0, mD.b)(ED, aD)]
```

#### 1616. `bundles/bloxd.io/main.js` (Changed code · before: `L26289` → after: `L26299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26299) · [Before (L26289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26289)

```diff
-             return (0, Xm.B)(mm) === xm ? Vm(mm) : Km(mm, xm, Qm)
+             return (0, mD.u)(DD) === ED ? FD(DD) : ID(DD, ED, aD)
```

#### 1617. `bundles/bloxd.io/main.js` (Changed code · before: `L26294` → after: `L26304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26304) · [Before (L26294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26294)

```diff
-             return -1 === Qm ? mm : [...mm.slice(0, Qm), ...mm.slice(Qm + 1)]
+             return -1 === aD ? DD : [...DD.slice(0, aD), ...DD.slice(aD + 1)]
```

#### 1618. `bundles/bloxd.io/main.js` (Changed code · before: `L26298` → after: `L26308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26308) · [Before (L26298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26298)

```diff
-             return null === (0, Xm.J)(mm) ? mm : Vm(mm)
+             return null === (0, mD.K)(DD) ? DD : FD(DD)
```

#### 1619. `bundles/bloxd.io/main.js` (Changed code · before: `L26302-L26303` → after: `L26312-L26313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26312-L26313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26312-L26313) · [Before (L26302-L26303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26302-L26303)

```diff
-             const xm = mm.filter((mm => "page" === mm.kind && mm.page !== am.r.WORLD_CODE));
-             return xm.length === mm.length ? mm : xm
+             const ED = DD.filter((DD => "page" === DD.kind && DD.page !== cD.p.WORLD_CODE));
+             return ED.length === DD.length ? DD : ED
```

#### 1620. `bundles/bloxd.io/main.js` (Changed code · before: `L26307` → after: `L26317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26317) · [Before (L26307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26307)

```diff
-             return 0 === mm.length ? mm : mm.slice(0, -1)
+             return 0 === DD.length ? DD : DD.slice(0, -1)
```

#### 1621. `bundles/bloxd.io/main.js` (Changed code · before: `L26311` → after: `L26321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26321) · [Before (L26311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26311)

```diff
-             return 0 === mm.length || (0, Xm.u)(mm)
+             return 0 === DD.length || (0, mD.m)(DD)
```

#### 1622. `bundles/bloxd.io/main.js` (Changed code · before: `L26317` → after: `L26327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26327) · [Before (L26317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26317)

```diff
-         }, , , , , , , , (mm, xm, Qm) => {
+         }, , (DD, ED, aD) => {
```

#### 1623. `bundles/bloxd.io/main.js` (Changed code · before: `L26319` → after: `L26329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26329) · [Before (L26319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26319)

```diff
-             d: () => nm
+             e: () => TD
```

#### 1624. `bundles/bloxd.io/main.js` (Changed code · before: `L26321` → after: `L26331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26331) · [Before (L26321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26321)

```diff
-           var am = Qm(1349),
+           var cD = aD(1399),
```

#### 1625. `bundles/bloxd.io/main.js` (Changed code · before: `L26323` → after: `L26333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26333) · [Before (L26323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26323)

```diff
-             Om = Qm(1375);
+             kD = aD(1435);
```

#### 1626. `bundles/bloxd.io/main.js` (Changed code · before: `L26337-L26338` → after: `L26345-L26348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26345-L26348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26345-L26348) · [Before (L26337-L26338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26337-L26338)

```diff
-           Qm(59);
-           var am = Qm(54),
+           DD.exports = aD(1439)
+         }, , , , (DD, ED, aD) => {
+           aD(81);
+           var cD = aD(70),
```

#### 1627. `bundles/bloxd.io/main.js` (Changed code · before: `L26370` → after: `L26380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26380) · [Before (L26370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26370)

```diff
-         }, , , , , (mm, xm, Qm) => {
+         }, , , , , , , , (DD, ED, aD) => {
```

#### 1628. `bundles/bloxd.io/main.js` (Changed code · before: `L26372` → after: `L26382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26382) · [Before (L26372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26372)

```diff
-             b: () => Xm
+             d: () => mD
```

#### 1629. `bundles/bloxd.io/main.js` (Changed code · before: `L26374` → after: `L26384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26384) · [Before (L26374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26374)

```diff
-           var am = Qm(89);
+           var cD = aD(104);
```

#### 1630. `bundles/bloxd.io/main.js` (Changed code · before: `L26383` → after: `L26393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26393) · [Before (L26383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26383)

```diff
-         }, , (mm, xm, Qm) => {
+         }, , , (DD, ED, aD) => {
```

#### 1631. `bundles/bloxd.io/main.js` (Changed code · before: `L26385` → after: `L26395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26395) · [Before (L26385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26385)

```diff
-             A: () => Vm,
+             c: () => yD,
```

#### 1632. `bundles/bloxd.io/main.js` (Changed code · before: `L26387` → after: `L26397-L26399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26397-L26399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26397-L26399) · [Before (L26387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26387)

```diff
-             g: () => cm,
+             f: () => mD,
+             h: () => SD,
+             j: () => uD,
```

#### 1633. `bundles/bloxd.io/main.js` (Changed code · before: `L26390-L26393` → after: `L26402-L26403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26402-L26403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26402-L26403) · [Before (L26390-L26393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26390-L26393)

```diff
-             r: () => ym,
-             u: () => bm,
-             v: () => nm,
-             w: () => Ym
+             p: () => nD,
+             r: () => FD
```

#### 1634. `bundles/bloxd.io/main.js` (Changed code · before: `L26395` → after: `L26405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26405) · [Before (L26395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26395)

```diff
-           var am = Qm(1136);
+           var cD = aD(1170);
```

#### 1635. `bundles/bloxd.io/main.js` (Changed code · before: `L26410` → after: `L26420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26420) · [Before (L26410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26410)

```diff
-           const cm = `(orientation: portrait) and (max-width: ${Om}px)`,
+           const sD = `(orientation: portrait) and (max-width: ${kD}px)`,
```

#### 1636. `bundles/bloxd.io/main.js` (Changed code · before: `L26416` → after: `L26426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26426) · [Before (L26416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26416)

```diff
-           const em = `(orientation: landscape) and (max-height: ${Km}px)`;
+           const yD = `(orientation: landscape) and (max-height: ${ID}px)`;
```

#### 1637. `bundles/bloxd.io/main.js` (Changed code · before: `L26427` → after: `L26437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26437) · [Before (L26427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26427)

```diff
-             return (0, am.k)(am.g)
+             return (0, cD.k)(cD.i)
```

#### 1638. `bundles/bloxd.io/main.js` (Changed code · before: `L26429` → after: `L26439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26439) · [Before (L26429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26429)

```diff
-         }, , , (mm, xm, Qm) => {
+         }, , , , (DD, ED, aD) => {
```

#### 1639. `bundles/bloxd.io/main.js` (Changed code · before: `L26433-L26436` → after: `L26443-L26446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26443-L26446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26443-L26446) · [Before (L26433-L26436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26433-L26436)

```diff
-           var am = Qm(54),
-             Xm = Qm(63),
-             Om = Qm(23),
-             nm = Qm(1397);
+           var cD = aD(70),
+             mD = aD(85),
+             kD = aD(28),
+             TD = aD(1456);
```

#### 1640. `bundles/bloxd.io/main.js` (Changed code · before: `L26454` → after: `L26464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26464) · [Before (L26454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26454)

```diff
-             return (0, am.useEffect)((() => (cm || (cm = !0, Om.k.subscribe("userContextUpdated", (mm => {
+             return (0, cD.useEffect)((() => (sD || (sD = !0, kD.l.subscribe("userContextUpdated", (DD => {
```

#### 1641. `bundles/bloxd.io/main.js` (Changed code · before: `L26459` → after: `L26469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26469) · [Before (L26459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26459)

```diff
-             })), Om.k.subscribe("userContextIsUpdating", (() => {
+             })), kD.l.subscribe("userContextIsUpdating", (() => {
```

#### 1642. `bundles/bloxd.io/main.js` (Changed code · before: `L26480` → after: `L26490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26490) · [Before (L26480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26480)

```diff
-         }, , , (mm, xm, Qm) => {
+         }, , (DD, ED, aD) => {
```

#### 1643. `bundles/bloxd.io/main.js` (Changed code · before: `L26505-L26506` → after: `L26515-L26516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26515-L26516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26515-L26516) · [Before (L26505-L26506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26505-L26506)

```diff
-           var am = Qm(1125),
-             Xm = Qm(1399),
+           var cD = aD(1153),
+             mD = aD(1463),
```

#### 1644. `bundles/bloxd.io/main.js` (Changed code · before: `L26508-L26514` → after: `L26518-L26524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26518-L26524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26518-L26524) · [Before (L26508-L26514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26508-L26514)

```diff
-             nm = Qm(433),
-             gm = Qm(451),
-             Ym = Qm(1165),
-             cm = Qm(2632),
-             Km = Qm(428),
-             ym = Qm(705),
-             em = Qm(463);
+             TD = aD(412),
+             vD = aD(436),
+             nD = aD(1222),
+             sD = aD(2697),
+             ID = aD(409),
+             uD = aD(711),
+             yD = aD(453);
```

#### 1645. `bundles/bloxd.io/main.js` (Changed code · before: `L26519-L26520` → after: `L26529-L26530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26529-L26530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26529-L26530) · [Before (L26519-L26520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26519-L26520)

```diff
-           var bm = Qm(110),
-             Vm = Qm(127),
+           var CD = aD(128),
+             FD = aD(144),
```

#### 1646. `bundles/bloxd.io/main.js` (Changed code · before: `L26528` → after: `L26538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26538) · [Before (L26528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26528)

```diff
-                 if ((0, Vm.g)(mm)) return {
+                 if ((0, FD.k)(DD)) return {
```

#### 1647. `bundles/bloxd.io/main.js` (Changed code · before: `L26531` → after: `L26541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26541) · [Before (L26531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26531)

```diff
-                   schematicId: (0, Vm.p)(mm),
+                   schematicId: (0, FD.r)(DD),
```

#### 1648. `bundles/bloxd.io/main.js` (Changed code · before: `L26534` → after: `L26544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26544) · [Before (L26534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26534)

```diff
-                 if ("classic" === mm && xm && !(0, Dm.w)(xm)) return {
+                 if ("classic" === DD && ED && !(0, jD.y)(ED)) return {
```

#### 1649. `bundles/bloxd.io/main.js` (Changed code · before: `L26542` → after: `L26552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26552) · [Before (L26542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26542)

```diff
-                   gameNameWithVariation: null !== am && void 0 !== am ? am : mm,
+                   gameNameWithVariation: null !== cD && void 0 !== cD ? cD : DD,
```

#### 1650. `bundles/bloxd.io/main.js` (Changed code · before: `L26569` → after: `L26579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26579) · [Before (L26569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26569)

```diff
-             }(mm, Om, !!Qm && (0, Dm.i)(Qm) === em.b.STANDARD && !Xm ? Qm : void 0)
+             }(DD, kD, !!aD && (0, jD.n)(aD) === yD.c.STANDARD && !mD ? aD : void 0)
```

#### 1651. `bundles/bloxd.io/main.js` (Changed code · before: `L26571-L26572` → after: `L26581-L26582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26581-L26582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26581-L26582) · [Before (L26571-L26572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26571-L26572)

```diff
-           var Pm = Qm(23),
-             tm = Qm(1407);
+           var eD = aD(28),
+             bD = aD(1468);
```

#### 1652. `bundles/bloxd.io/main.js` (Changed code · before: `L26586` → after: `L26596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26596) · [Before (L26586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26586)

```diff
-               return xm instanceof Error ? xm : Zm(xm)
+               return ED instanceof Error ? ED : MD(ED)
```

#### 1653. `bundles/bloxd.io/main.js` (Changed code · before: `L26647-L26648` → after: `L26657-L26658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26657-L26658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26657-L26658) · [Before (L26647-L26648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26647-L26648)

```diff
-                 }).intervalCap && mm.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${mm.intervalCap?.toString()??""}\` (${typeof mm.intervalCap})`);
-               if (void 0 === mm.interval || !(Number.isFinite(mm.interval) && mm.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${mm.interval?.toString()??""}\` (${typeof mm.interval})`);
+                 }).intervalCap && DD.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${DD.intervalCap?.toString()??""}\` (${typeof DD.intervalCap})`);
+               if (void 0 === DD.interval || !(Number.isFinite(DD.interval) && DD.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${DD.interval?.toString()??""}\` (${typeof DD.interval})`);
```

#### 1654. `bundles/bloxd.io/main.js` (Changed code · before: `L26670` → after: `L26680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26680) · [Before (L26670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26670)

```diff
-                 this.#am = this.#xm ? this.#Km : 0
+                 this.#cD = this.#ED ? this.#ID : 0
```

#### 1655. `bundles/bloxd.io/main.js` (Changed code · before: `L26691` → after: `L26701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26701) · [Before (L26691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26691)

```diff
-               0 === this.#am && 0 === this.#Km && this.#gm && (clearInterval(this.#gm), this.#gm = void 0), this.#am = this.#xm ? this.#Km : 0, this.#Zm()
+               0 === this.#cD && 0 === this.#ID && this.#vD && (clearInterval(this.#vD), this.#vD = void 0), this.#cD = this.#ED ? this.#ID : 0, this.#MD()
```

#### 1656. `bundles/bloxd.io/main.js` (Changed code · before: `L26700` → after: `L26710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26710) · [Before (L26700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26700)

```diff
-               if (!("number" === typeof mm && mm >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${mm}\` (${typeof mm})`);
+               if (!("number" === typeof DD && DD >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${DD}\` (${typeof DD})`);
```

#### 1657. `bundles/bloxd.io/main.js` (Changed code · before: `L26738` → after: `L26748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26748) · [Before (L26738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26738)

```diff
-                         if ("number" !== typeof Qm || 1 !== Math.sign(Qm)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${Qm}\``);
+                         if ("number" !== typeof aD || 1 !== Math.sign(aD)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${aD}\``);
```

#### 1658. `bundles/bloxd.io/main.js` (Changed code · before: `L26754` → after: `L26764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26764) · [Before (L26754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26754)

```diff
-                           } else "function" === typeof mm.cancel && mm.cancel(), !1 === Xm ? gm() : Xm instanceof Error ? Ym(Xm) : (cm.message = Xm ?? `Promise timed out after ${Qm} milliseconds`, Ym(cm))
+                           } else "function" === typeof DD.cancel && DD.cancel(), !1 === mD ? vD() : mD instanceof Error ? nD(mD) : (sD.message = mD ?? `Promise timed out after ${aD} milliseconds`, nD(sD))
```

#### 1659. `bundles/bloxd.io/main.js` (Changed code · before: `L26824` → after: `L26834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26834) · [Before (L26824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26824)

```diff
-           var Tm = Qm(1416),
+           var GD = aD(1477),
```

#### 1660. `bundles/bloxd.io/main.js` (Changed code · before: `L26826-L26847` → after: `L26836-L26857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26836-L26857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26836-L26857) · [Before (L26826-L26847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26826-L26847)

```diff
-             dm = Qm(32),
-             sm = (Qm(1427), Qm(1434)),
-             Gm = Qm(1448),
-             fm = Qm(1440),
-             hm = Qm(1456),
-             Um = Qm(1460),
-             Nm = Qm(1698),
-             wm = Qm(1711),
-             Im = Qm(1733);
-           var Em = Qm(2651),
-             Bm = Qm(1805),
-             pm = Qm(1485),
-             lm = Qm(447),
-             Mm = Qm(1501),
-             im = Qm(2397),
-             Wm = Qm(1469),
- ... (6 more removed lines; see GitHub link above)
+             KD = aD(44),
+             HD = (aD(1488), aD(1490)),
+             QD = aD(1508),
+             rD = aD(1502),
+             qD = aD(1511),
+             BD = aD(1518),
+             JD = aD(1753),
+             RD = aD(1773),
+             XD = aD(1803);
+           var oD = aD(2722),
+             LD = aD(1870),
+             xD = aD(1530),
+             iD = aD(433),
+             zD = aD(1559),
+             fD = aD(2475),
+             lD = aD(1522),
+ ... (6 more added lines; see GitHub link above)
```

#### 1661. `bundles/bloxd.io/main.js` (Changed code · before: `L26862` → after: `L26872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26872) · [Before (L26862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26862)

```diff
-               return am = !0 === Qm.deleted ? this.deletedReplacement(mm) : null, null === am ? Qm : await xm(am, (() => {}))
+               return cD = !0 === aD.deleted ? this.deletedReplacement(DD) : null, null === cD ? aD : await ED(cD, (() => {}))
```

#### 1662. `bundles/bloxd.io/main.js` (Changed code · before: `L26865-L26866` → after: `L26875-L26876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26875-L26876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26875-L26876) · [Before (L26865-L26866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26865-L26866)

```diff
-               if (!(mm instanceof nm.d && 401 === mm.httpCode)) return null;
-               const Qm = (0, Cm.e)();
+               if (!(DD instanceof TD.e && 401 === DD.httpCode)) return null;
+               const aD = (0, gD.f)();
```

#### 1663. `bundles/bloxd.io/main.js` (Changed code · before: `L26868` → after: `L26878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26878) · [Before (L26868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26868)

```diff
-               const am = (0, Cm.m)(xm),
+               const cD = (0, gD.t)(ED),
```

#### 1664. `bundles/bloxd.io/main.js` (Changed code · before: `L26870` → after: `L26880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26880) · [Before (L26870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26870)

```diff
-               return null !== Xm && (console.error(`guest_token_fallback: the index refused recovered guest ${am}'s token, so the page plays as a fresh guest`), (0, Rm.e)((0, Cm.f)(Xm))), Xm
+               return null !== mD && (console.error(`guest_token_fallback: the index refused recovered guest ${cD}'s token, so the page plays as a fresh guest`), (0, ZD.g)((0, gD.i)(mD))), mD
```

#### 1665. `bundles/bloxd.io/main.js` (Changed code · before: `L26873` → after: `L26883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26883) · [Before (L26873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26873)

```diff
-               const xm = (0, Cm.e)();
+               const ED = (0, gD.f)();
```

#### 1666. `bundles/bloxd.io/main.js` (Changed code · before: `L26876` → after: `L26886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26886) · [Before (L26876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26876)

```diff
-               return null !== Qm && console.warn(`guest_token_fallback: the page's guest ${(0,Cm.f)(mm)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), Qm
+               return null !== aD && console.warn(`guest_token_fallback: the page's guest ${(0,gD.i)(DD)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), aD
```

#### 1667. `bundles/bloxd.io/main.js` (Changed code · before: `L26879` → after: `L26889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26889) · [Before (L26879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26879)

```diff
-               return this.fellBack.has(mm) ? null : (this.fellBack.add(mm), (0, Cm.A)())
+               return this.fellBack.has(DD) ? null : (this.fellBack.add(DD), (0, gD.G)())
```

#### 1668. `bundles/bloxd.io/main.js` (Changed code · before: `L26882-L26883` → after: `L26892-L26893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26892-L26893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26892-L26893) · [Before (L26882-L26883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26882-L26883)

```diff
-           var mx = Qm(2457),
-             xx = Qm(1685);
+           var dD = aD(2523),
+             DE = aD(1740);
```

#### 1669. `bundles/bloxd.io/main.js` (Changed code · before: `L26885-L26888` → after: `L26895-L26898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26895-L26898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26895-L26898) · [Before (L26885-L26888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26885-L26888)

```diff
-           var ax = Qm(1518),
-             Xx = Qm(2272),
-             Ox = Qm(2466),
-             nx = Qm(2244);
+           var aE = aD(1574),
+             cE = aD(2335),
+             mE = aD(2529),
+             kE = aD(2315);
```

#### 1670. `bundles/bloxd.io/main.js` (Changed code · before: `L26892` → after: `L26902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26902) · [Before (L26892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26892)

```diff
-             return mm instanceof nm.d && 435 === mm.httpCode ? mm.responseBody : null
+             return DD instanceof TD.e && 435 === DD.httpCode ? DD.responseBody : null
```

#### 1671. `bundles/bloxd.io/main.js` (Changed code · before: `L26923` → after: `L26933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26933) · [Before (L26923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26923)

```diff
-             const xm = (0, ax.b)(mm.name, !Lm.featureFlags.canSeeRealPlayerNames),
+             const ED = (0, aE.e)(DD.name, !pD.featureFlags.canSeeRealPlayerNames),
```

#### 1672. `bundles/bloxd.io/main.js` (Changed code · before: `L26957` → after: `L26967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26967) · [Before (L26957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26957)

```diff
-                   typedConfirm: (0, Wm.u)(Mm.g.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
+                   typedConfirm: (0, lD.z)(zD.g.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
```

#### 1673. `bundles/bloxd.io/main.js` (Changed code · before: `L26969` → after: `L26979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26979) · [Before (L26969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26969)

```diff
-                 const Qm = await (0, Xx.g)(`${pm.clientSideServerUrls.indexUrl}${mm}`, {
+                 const aD = await (0, cE.g)(`${xD.clientSideServerUrls.indexUrl}${DD}`, {
```

#### 1674. `bundles/bloxd.io/main.js` (Changed code · before: `L26972` → after: `L26982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26982) · [Before (L26972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26972)

```diff
-                 if (Qm.status >= 500) throw new nm.d(Qm.status, `${Qm.status} ${mm}`, null, null, null, (0, nx.e)(Qm));
+                 if (aD.status >= 500) throw new TD.e(aD.status, `${aD.status} ${DD}`, null, null, null, (0, kE.h)(aD));
```

#### 1675. `bundles/bloxd.io/main.js` (Changed code · before: `L26978` → after: `L26988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26988) · [Before (L26978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26978)

```diff
-               console.error(`Failed to post ${mm}:`, am), Qm = "accountDeletion:failed"
+               console.error(`Failed to post ${DD}:`, cD), aD = "accountDeletion:failed"
```

#### 1676. `bundles/bloxd.io/main.js` (Changed code · before: `L26985-L26996` → after: `L26995-L27006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26995-L27006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L26995-L27006) · [Before (L26985-L26996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L26985-L26996)

```diff
-           var ex = Qm(2345),
-             Fx = Qm(16),
-             bx = Qm(873),
-             Vx = Qm(2350),
-             Dx = Qm(2358),
-             ux = Qm(2469),
-             Px = Qm(2507),
-             tx = Qm(2547),
-             Jx = Qm(2552),
-             Ax = Qm(1493),
-             Zx = Qm(1700);
-           const kx = Vx.c.requests["appCheck.getToken"].timeoutMs;
+           var yE = aD(2388),
+             SE = aD(25),
+             CE = aD(845),
+             FE = aD(2405),
+             jE = aD(2429),
+             VE = aD(2536),
+             eE = aD(2571),
+             bE = aD(2599),
+             WE = aD(2606),
+             wE = aD(1546),
+             ME = aD(1762);
+           const AE = FE.d.requests["appCheck.getToken"].timeoutMs;
```

#### 1677. `bundles/bloxd.io/main.js` (Changed code · before: `L27001-L27002` → after: `L27011-L27012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27011-L27012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L27011-L27012) · [Before (L27001-L27002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L27001-L27002)

```diff
-               if (mm instanceof nm.d) return String(mm.httpCode);
-               if (mm instanceof Dx.c && "timeout" === mm.code) return;
+               if (DD instanceof TD.e) return String(DD.httpCode);
+               if (DD instanceof jE.e && "timeout" === DD.code) return;
```

#### 1678. `bundles/bloxd.io/main.js` (Changed code · before: `L27005` → after: `L27015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L27015) · [Before (L27005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L27005)

```diff
-             (0, ux.reportClientError)("app_check", xm, void 0 === Qm ? mm : `${mm}_${Qm}`)
+             (0, VE.reportClientError)("app_check", ED, void 0 === aD ? DD : `${DD}_${aD}`)
```

#### 1679. `bundles/bloxd.io/main.js` (Changed code · before: `L27018` → after: `L27028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L27028) · [Before (L27018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L27018)

```diff
-                 return mm instanceof Dx.c && "failed" === mm.code ? "failed" : mm instanceof Dx.c && "timeout" === mm.code ? "timeout" : "error"
+                 return DD instanceof jE.e && "failed" === DD.code ? "failed" : DD instanceof jE.e && "timeout" === DD.code ? "timeout" : "error"
```

#### 1680. `bundles/bloxd.io/main.js` (Changed code · before: `L27046` → after: `L27056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L27056) · [Before (L27046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L27046)

```diff
-             return mm >= 0 && mm < 18e4 ? Tx : null
+             return DD >= 0 && DD < 18e4 ? GE : null
```

#### 1681. `bundles/bloxd.io/main.js` (Changed code · before: `L27050` → after: `L27060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L27060) · [Before (L27050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L27050)

```diff
-             const am = () => (null === Qm && ((0, xx.i)("appCheck_b"), Qm = async function() {
+             const cD = () => (null === aD && ((0, DE.g)("appCheck_b"), aD = async function() {
```

#### 1682. `bundles/bloxd.io/main.js` (Changed code · before: `L27064` → after: `L27074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L27074) · [Before (L27064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L27064)

```diff
-                 const mm = await (0, Zx.k)("app_check_ask_reuse_v1", {
+                 const DD = await (0, ME.n)("app_check_ask_reuse_v1", {
```

#### 1683. `bundles/bloxd.io/main.js` (Changed code · before: `L27069` → after: `L27079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L27079) · [Before (L27069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L27069)

```diff
-               dx || null !== xm.ask || null === sx() || (Xm = null !== await (0, Ax.t)(mm, 1e3))
+               KE || null !== ED.ask || null === HE() || (mD = null !== await (0, wE.y)(DD, 1e3))
```

#### 1684. `bundles/bloxd.io/main.js` (Changed code · before: `L27075` → after: `L27085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/main.js#L27085) · [Before (L27075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/main.js#L27075)

```diff
-               if (null === xm.ask) xm.ask = null !== (gm = Xm ? sx() : null) && void 0 !== gm ? gm : function() {
+               if (null === ED.ask) ED.ask = null !== (vD = mD ? HE() : null) && void 0 !== vD ? vD : function() {
```
