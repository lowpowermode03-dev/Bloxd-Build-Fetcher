# Changed — Bundle Modifications Report (Part 048 / 142)

- **Updated at**: `2026-12-31T04:02 JST`
- **Part**: `48 / 142` (**413** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 047](part-047.md) · [Part 049 →](part-049.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (f61kqq.249dffbe → 1snwdh.321deb68 · continued)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (172 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 12. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L252) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L252)

```diff
-         return new nm.hF(mm, xm)
+         return new TD.gC(DD, ED)
```

#### 13. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L259) · [Before (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L259)

```diff
-         for (const nm in xm) xm.hasOwnProperty(nm) && (am += (am ? "&" : "") + `${nm}=${xm[nm]}`);
+         for (const TD in ED) ED.hasOwnProperty(TD) && (cD += (cD ? "&" : "") + `${TD}=${ED[TD]}`);
```

#### 14. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L261-L263` → after: `L261-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L261-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L261-L263) · [Before (L261-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L261-L263)

```diff
-         let Xm = this.settings.secure ? `${Qm}s://` : `${Qm}://`;
-         mm.publicAddress ? Xm += `${mm.publicAddress}` : Xm += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
-         const Om = `${Xm}/${mm.processId}/${mm.roomId}?${am}`;
+         let mD = this.settings.secure ? `${aD}s://` : `${aD}://`;
+         DD.publicAddress ? mD += `${DD.publicAddress}` : mD += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
+         const kD = `${mD}/${DD.processId}/${DD.roomId}?${cD}`;
```

#### 15. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L268-L269` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L268-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L268-L269) · [Before (L268-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L268-L269)

```diff
-         const xm = mm.startsWith("/") ? mm : `/${mm}`;
-         let Qm = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${xm}`;
+         const ED = DD.startsWith("/") ? DD : `/${DD}`;
+         let aD = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${ED}`;
```

#### 16. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L278-L280` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L278-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L278-L280) · [Before (L278-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L278-L280)

```diff
-   13993: (mm, xm, Qm) => {
-     var am = Qm(13995),
-       Xm = Qm(14012);
+   14139: (DD, ED, aD) => {
+     var cD = aD(14142),
+       mD = aD(14156);
```

#### 17. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L303-L304` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L303-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L303-L304) · [Before (L303-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L303-L304)

```diff
-   14060: (mm, xm, Qm) => {
-     var am = Qm(13983);
+   14191: (DD, ED, aD) => {
+     var cD = aD(14125);
```

#### 18. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L311) · [Before (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L311)

```diff
-           Object.defineProperty(xm, Qm, am.get ? am : {
+           Object.defineProperty(ED, aD, cD.get ? cD : {
```

#### 19. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L320) · [Before (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L320)

```diff
-     var Om = Xm(Qm(14063));
+     var kD = mD(aD(14199));
```

#### 20. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L358) · [Before (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L358)

```diff
-   14023: (mm, xm) => {
+   14161: (DD, ED) => {
```

#### 21. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L362-L371` → after: `L362-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L362-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L362-L371) · [Before (L362-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L362-L371)

```diff
-   13990: (mm, xm, Qm) => {
-     var am = Qm(13993),
-       Xm = Qm(14023),
-       Om = Qm(14028),
-       nm = Qm(14037),
-       gm = Qm(14045),
-       Ym = Qm(14004),
-       cm = Qm(14053),
-       Km = Qm(13983),
-       ym = Qm(14056);
+   14132: (DD, ED, aD) => {
+     var cD = aD(14139),
+       mD = aD(14161),
+       kD = aD(14167),
+       TD = aD(14171),
+       vD = aD(14174),
+       nD = aD(14151),
+       sD = aD(14177),
+       ID = aD(14125),
+       uD = aD(14185);
```

#### 22. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L374) · [Before (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L374)

```diff
-         this.onStateChange = gm.createSignal(), this.onError = gm.createSignal(), this.bJ = gm.createSignal(), this.onJoin = gm.createSignal(), this.hasJoined = !1, this.onMessageHandlers = nm.createNanoEvents(), this.roomId = null, this.name = mm, this.packr = new ym.Packr, this … [truncated]
+         this.onStateChange = vD.createSignal(), this.onError = vD.createSignal(), this.zW = vD.createSignal(), this.onJoin = vD.createSignal(), this.hasJoined = !1, this.onMessageHandlers = TD.createNanoEvents(), this.roomId = null, this.name = DD, this.packr = new uD.Packr, this … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L376-L377` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L376-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L376-L377) · [Before (L376-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L376-L377)

```diff
-           return null === (Qm = console.warn) || void 0 === Qm ? void 0 : Qm.call(console, `colyseus.js - onError => (${mm}) ${xm}`)
-         })), this.bJ((() => this.Wy()))
+           return null === (aD = console.warn) || void 0 === aD ? void 0 : aD.call(console, `colyseus.js - onError => (${DD}) ${ED}`)
+         })), this.zW((() => this.ly()))
```

#### 24. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L386-L387` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L386-L387) · [Before (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L386-L387)

```diff
-             if (!Qm.hasJoined) return null === (am = console.warn) || void 0 === am || am.call(console, `Room connection was closed unexpectedly (${mm.code}): ${mm.reason}`), void Qm.onError.invoke(mm.code, mm.reason);
-             mm.code === Km.CloseCode.DEVMODE_RESTART && xm ? xm() : (Qm.bJ.invoke(mm.code, mm.reason), Qm.destroy())
+             if (!aD.hasJoined) return null === (cD = console.warn) || void 0 === cD || cD.call(console, `Room connection was closed unexpectedly (${DD.code}): ${DD.reason}`), void aD.onError.invoke(DD.code, DD.reason);
+             DD.code === ID.CloseCode.DEVMODE_RESTART && ED ? ED() : (aD.zW.invoke(DD.code, DD.reason), aD.destroy())
```

#### 25. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L390) · [Before (L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L390)

```diff
-             null === (xm = console.warn) || void 0 === xm || xm.call(console, `Room, onError (${mm.code}): ${mm.reason}`), Qm.onError.invoke(mm.code, mm.reason)
+             null === (ED = console.warn) || void 0 === ED || ED.call(console, `Room, onError (${DD.code}): ${DD.reason}`), aD.onError.invoke(DD.code, DD.reason)
```

#### 26. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L399) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L399)

```diff
-           this.bJ((mm => xm(mm))), this.connection ? mm ? (this.packr.buffer[0] = Xm.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.bJ.invoke(Km.CloseCode.CONSENTED)
+           this.zW((DD => ED(DD))), this.connection ? DD ? (this.packr.buffer[0] = mD.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.zW.invoke(ID.CloseCode.CONSENTED)
```

#### 27. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L435` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L435) · [Before (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L435)

```diff
-         this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.bJ.clear(), this.onMessageHandlers.events = {}, this.jV instanceof cm.JN && (this.jV.Qy.root.callbacks = {})
+         this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.zW.clear(), this.onMessageHandlers.events = {}, this.jV instanceof sD.Fq && (this.jV.Ty.root.callbacks = {})
```

#### 28. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L449) · [Before (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L449)

```diff
-           xm.byteLength > Qm.offset && this.jV.handshake && this.jV.handshake(xm, Qm), this.reconnectionToken = `${this.roomId}:${mm}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Xm.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
+           ED.byteLength > aD.offset && this.jV.handshake && this.jV.handshake(ED, aD), this.reconnectionToken = `${this.roomId}:${DD}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = mD.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
```

#### 29. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L471` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L471) · [Before (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L471)

```diff
-         this.onMessageHandlers.events[am] ? this.onMessageHandlers.emit(am, xm) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", mm, xm) : null === (Qm = console.warn) || void 0 === Qm || Qm.call(console, `colyseus.js: onMessage() not registered for type '$ … [truncated]
+         this.onMessageHandlers.events[cD] ? this.onMessageHandlers.emit(cD, ED) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", DD, ED) : null === (aD = console.warn) || void 0 === aD || aD.call(console, `colyseus.js: onMessage() not registered for type '$ … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L481) · [Before (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L481)

```diff
-             return `i${mm}`;
+             return `i${DD}`;
```

#### 31. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L487) · [Before (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L487)

```diff
-     xm.hF = em
+     ED.gC = yD
```

#### 32. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L489-L490` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L489-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L489-L490) · [Before (L489-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L489-L490)

```diff
-   14077: (mm, xm, Qm) => {
-     var am = Qm(13979);
+   14212: (DD, ED, aD) => {
+     var cD = aD(14120);
```

#### 33. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L547) · [Before (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L547)

```diff
-   14037: (mm, xm) => {
+   14171: (DD, ED) => {
```

#### 34. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L564) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L564)

```diff
-   14045: (mm, xm) => {
+   14174: (DD, ED) => {
```

#### 35. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L607) · [Before (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L607)

```diff
-   13983: (mm, xm) => {
+   14125: (DD, ED) => {
```

#### 36. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L622-L632` → after: `L622-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L622-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L622-L632) · [Before (L622-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L622-L632)

```diff
-   13961: (mm, xm, Qm) => {
-     Qm(13969);
-     var am = Qm(13977),
-       Xm = Qm(14023),
-       Om = Qm(13990),
-       nm = Qm(14071),
-       gm = Qm(13983),
-       Ym = Qm(14053),
-       cm = Qm(14091),
-       Km = Qm(14028);
-     Km.registerSerializer("schema", Ym.JN), Km.registerSerializer("none", cm.NoneSerializer), xm.Client = am.Client, xm.MatchMakeError = am.MatchMakeError, Object.defineProperty(xm, "ErrorCode", {
+   14103: (DD, ED, aD) => {
+     aD(14109);
+     var cD = aD(14115),
+       mD = aD(14161),
+       kD = aD(14132),
+       TD = aD(14205),
+       vD = aD(14125),
+       nD = aD(14177),
+       sD = aD(14226),
+       ID = aD(14167);
+     ID.registerSerializer("schema", nD.Fq), ID.registerSerializer("none", sD.NoneSerializer), ED.Client = cD.Client, ED.MatchMakeError = cD.MatchMakeError, Object.defineProperty(ED, "ErrorCode", {
```

#### 37. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L642) · [Before (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L642)

```diff
-     }), xm.hF = Om.hF, xm.Auth = nm.Auth, xm.ServerError = gm.ServerError, xm.JN = Ym.JN, xm.getStateCallbacks = Ym.getStateCallbacks, xm.registerSerializer = Km.registerSerializer
+     }), ED.gC = kD.gC, ED.Auth = TD.Auth, ED.ServerError = vD.ServerError, ED.Fq = nD.Fq, ED.getStateCallbacks = nD.getStateCallbacks, ED.registerSerializer = ID.registerSerializer
```

#### 38. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L644) · [Before (L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L644)

```diff
-   13969: () => {
+   14109: () => {
```

#### 39. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L647) · [Before (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L647)

```diff
-   14091: (mm, xm) => {
+   14226: (DD, ED) => {
```

#### 40. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L658-L660` → after: `L658-L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L658-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L658-L660) · [Before (L658-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L658-L660)

```diff
-   14053: (mm, xm, Qm) => {
-     var am = Qm(14004);
-     xm.JN = class {
+   14177: (DD, ED, aD) => {
+     var cD = aD(14151);
+     ED.Fq = class {
```

#### 41. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L662) · [Before (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L662)

```diff
-         this.Qy.decode(mm, xm)
+         this.Ty.decode(DD, ED)
```

#### 42. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L668) · [Before (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L668)

```diff
-         return this.Qy.decode(mm, xm)
+         return this.Ty.decode(DD, ED)
```

#### 43. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L671` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L671) · [Before (L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L671)

```diff
-         this.Qy.root.clearRefs()
+         this.Ty.root.clearRefs()
```

#### 44. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L674` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L674) · [Before (L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L674)

```diff
-         this.state ? (am.Reflection.decode(mm, xm), this.Qy = new am.Decoder(this.state)) : (this.Qy = am.Reflection.decode(mm, xm), this.state = this.Qy.state)
+         this.state ? (cD.Reflection.decode(DD, ED), this.Ty = new cD.Decoder(this.state)) : (this.Ty = cD.Reflection.decode(DD, ED), this.state = this.Ty.state)
```

#### 45. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L678) · [Before (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L678)

```diff
-         return am.getDecoderStateCallbacks(mm.jV.Qy)
+         return cD.getDecoderStateCallbacks(DD.jV.Ty)
```

#### 46. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L684) · [Before (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L684)

```diff
-   14028: (mm, xm) => {
+   14167: (DD, ED) => {
```

#### 47. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L694-L696` → after: `L694-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L694-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L694-L696) · [Before (L694-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L694-L696)

```diff
-   13995: (mm, xm, Qm) => {
-     var am = Qm(13979),
-       Xm = Qm(14004);
+   14142: (DD, ED, aD) => {
+     var cD = aD(14120),
+       mD = aD(14151);
```

#### 48. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L816-L817` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L816-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L816-L817) · [Before (L816-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L816-L817)

```diff
-   14012: (mm, xm, Qm) => {
-     var am = Qm(14016);
+   14156: (DD, ED, aD) => {
+     var cD = aD(14158);
```

#### 49. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L848` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L848) · [Before (L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L848)

```diff
-   14016: mm => {
+   14158: DD => {
```

#### 50. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L853` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L853) · [Before (L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L853)

```diff
-   14063: (mm, xm, Qm) => {
+   14199: (DD, ED, aD) => {
```

#### 51. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L874` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L874) · [Before (L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L874)

```diff
-             }(cm.status >= 400 ? Om : Xm)(cm)
+             }(sD.status >= 400 ? kD : mD)(sD)
```

#### 52. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L895` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L895) · [Before (L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L895)

```diff
-   14056: (mm, xm, Qm) => {
+   14185: (DD, ED, aD) => {
```

#### 53. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L956` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L956) · [Before (L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L956)

```diff
-         mm.buffer || mm.constructor !== ArrayBuffer || (mm = "undefined" !== typeof Buffer ? Buffer.from(mm) : new Uint8Array(mm)), "object" === typeof xm ? (Om = xm.end || mm.length, nm = xm.start || 0) : (nm = 0, Om = xm > -1 ? xm : mm.length), bm = 0, um = 0, cm = null, Fm = g … [truncated]
+         DD.buffer || DD.constructor !== ArrayBuffer || (DD = "undefined" !== typeof Buffer ? Buffer.from(DD) : new Uint8Array(DD)), "object" === typeof ED ? (kD = ED.end || DD.length, TD = ED.start || 0) : (TD = 0, kD = ED > -1 ? ED : DD.length), CD = 0, VD = 0, sD = null, SD = v … [truncated]
```

#### 54. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1020` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L1020) · [Before (L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L1020)

```diff
-               mm = JSON.stringify(xm, ((mm, xm) => "bigint" === typeof xm ? `${xm}n` : xm)).slice(0, 100)
+               DD = JSON.stringify(ED, ((DD, ED) => "bigint" === typeof ED ? `${ED}n` : ED)).slice(0, 100)
```

#### 55. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1406` → after: `L1406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L1406) · [Before (L1406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L1406)

```diff
-       return am.string = null != ym ? ym : wm(mm)
+       return cD.string = null != uD ? uD : RD(DD)
```

#### 56. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1638` → after: `L1638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L1638) · [Before (L1638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L1638)

```diff
-             xm < 16 ? ox[sx++] = 144 | xm : xm < 65536 ? (ox[sx++] = 220, ox[sx++] = xm >> 8, ox[sx++] = 255 & xm) : (ox[sx++] = 221, Tx.setUint32(sx, xm), sx += 4);
+             ED < 16 ? PE[HE++] = 144 | ED : ED < 65536 ? (PE[HE++] = 220, PE[HE++] = ED >> 8, PE[HE++] = 255 & ED) : (PE[HE++] = 221, GE.setUint32(HE, ED), HE += 4);
```

#### 57. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1652` → after: `L1652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L1652) · [Before (L1652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L1652)

```diff
-                 return Gx[Qm ? 0 : 1] += mm, ox[sx++] = 193, void tm(Qm ? -Xm : Xm)
+                 return QE[aD ? 0 : 1] += DD, PE[HE++] = 193, void bD(aD ? -mD : mD)
```

#### 58. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1658` → after: `L1658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L1658) · [Before (L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L1658)

```diff
-                 for (xm = 0; xm < Xm; xm++) Om = mm.charCodeAt(xm), Om < 128 ? ox[gm++] = Om : Om < 2048 ? (ox[gm++] = Om >> 6 | 192, ox[gm++] = 63 & Om | 128) : 55296 === (64512 & Om) && 56320 === (64512 & (nm = mm.charCodeAt(xm + 1))) ? (Om = 65536 + ((1023 & Om) << 10) + (1023 … [truncated]
+                 for (ED = 0; ED < mD; ED++) kD = DD.charCodeAt(ED), kD < 128 ? PE[vD++] = kD : kD < 2048 ? (PE[vD++] = kD >> 6 | 192, PE[vD++] = 63 & kD | 128) : 55296 === (64512 & kD) && 56320 === (64512 & (TD = DD.charCodeAt(ED + 1))) ? (kD = 65536 + ((1023 & kD) << 10) + (1023 … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1661` → after: `L1661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L1661) · [Before (L1661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L1661)

```diff
-               Qm < 32 ? ox[sx++] = 160 | Qm : Qm < 256 ? (am < 2 && ox.copyWithin(sx + 2, sx + 1, sx + 1 + Qm), ox[sx++] = 217, ox[sx++] = Qm) : Qm < 65536 ? (am < 3 && ox.copyWithin(sx + 3, sx + 2, sx + 2 + Qm), ox[sx++] = 218, ox[sx++] = Qm >> 8, ox[sx++] = 255 & Qm) : (am < 5  … [truncated]
+               aD < 32 ? PE[HE++] = 160 | aD : aD < 256 ? (cD < 2 && PE.copyWithin(HE + 2, HE + 1, HE + 1 + aD), PE[HE++] = 217, PE[HE++] = aD) : aD < 65536 ? (cD < 3 && PE.copyWithin(HE + 3, HE + 2, HE + 2 + aD), PE[HE++] = 218, PE[HE++] = aD >> 8, PE[HE++] = 255 & aD) : (cD < 5  … [truncated]
```

#### 60. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1663-L1664` → after: `L1663-L1664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1663-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L1663-L1664) · [Before (L1663-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L1663-L1664)

```diff
-               if (mm >>> 0 === mm) mm < 32 || mm < 128 && !1 === this.useRecords || mm < 64 && !this.randomAccessStructure ? ox[sx++] = mm : mm < 256 ? (ox[sx++] = 204, ox[sx++] = mm) : mm < 65536 ? (ox[sx++] = 205, ox[sx++] = mm >> 8, ox[sx++] = 255 & mm) : (ox[sx++] = 206, Tx.s … [truncated]
-               else if ((mm | 0) === mm) mm >= -32 ? ox[sx++] = 256 + mm : mm >= -128 ? (ox[sx++] = 208, ox[sx++] = mm + 256) : mm >= -32768 ? (ox[sx++] = 209, Tx.setInt16(sx, mm), sx += 2) : (ox[sx++] = 210, Tx.setInt32(sx, mm), sx += 4);
+               if (DD >>> 0 === DD) DD < 32 || DD < 128 && !1 === this.useRecords || DD < 64 && !this.randomAccessStructure ? PE[HE++] = DD : DD < 256 ? (PE[HE++] = 204, PE[HE++] = DD) : DD < 65536 ? (PE[HE++] = 205, PE[HE++] = DD >> 8, PE[HE++] = 255 & DD) : (PE[HE++] = 206, GE.s … [truncated]
+               else if ((DD | 0) === DD) DD >= -32 ? PE[HE++] = 256 + DD : DD >= -128 ? (PE[HE++] = 208, PE[HE++] = DD + 256) : DD >= -32768 ? (PE[HE++] = 209, GE.setInt16(HE, DD), HE += 2) : (PE[HE++] = 210, GE.setInt32(HE, DD), HE += 4);
```

#### 61. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1694` → after: `L1694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L1694) · [Before (L1694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L1694)

```diff
-                     (Qm = mm.size) < 16 ? ox[sx++] = 128 | Qm : Qm < 65536 ? (ox[sx++] = 222, ox[sx++] = Qm >> 8, ox[sx++] = 255 & Qm) : (ox[sx++] = 223, Tx.setUint32(sx, Qm), sx += 4);
+                     (aD = DD.size) < 16 ? PE[HE++] = 128 | aD : aD < 65536 ? (PE[HE++] = 222, PE[HE++] = aD >> 8, PE[HE++] = 255 & aD) : (PE[HE++] = 223, GE.setUint32(HE, aD), HE += 4);
```

#### 62. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1768` → after: `L1768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L1768) · [Before (L1768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L1768)

```diff
-             if (am < 16 ? ox[sx++] = 128 | am : am < 65536 ? (ox[sx++] = 222, ox[sx++] = am >> 8, ox[sx++] = 255 & am) : (ox[sx++] = 223, Tx.setUint32(sx, am), sx += 4), this.coercibleKeyAsNumber)
+             if (cD < 16 ? PE[HE++] = 128 | cD : cD < 65536 ? (PE[HE++] = 222, PE[HE++] = cD >> 8, PE[HE++] = 255 & cD) : (PE[HE++] = 223, GE.setUint32(HE, cD), HE += 4), this.coercibleKeyAsNumber)
```

#### 63. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1772` → after: `L1772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L1772) · [Before (L1772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L1772)

```diff
-                 tm(isNaN(am) ? Qm : am), tm(mm[Qm])
+                 bD(isNaN(cD) ? aD : cD), bD(DD[aD])
```

#### 64. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1784` → after: `L1784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L1784) · [Before (L1784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L1784)

```diff
-           Am = !1 === this.useRecords ? Jm : mm.progressiveRecords && !ym ? mm => {
+           wD = !1 === this.useRecords ? WD : DD.progressiveRecords && !uD ? DD => {
```

#### 65. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1804` → after: `L1804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L1804) · [Before (L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L1804)

```diff
-               Qm ? ox[nm + xm] = Qm : Tm(Om, Object.keys(mm), nm, 0)
+               aD ? PE[TD + ED] = aD : GD(kD, Object.keys(DD), TD, 0)
```

#### 66. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1811` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L1811) · [Before (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L1811)

```diff
-             Om ? Om >= 96 && ym ? (ox[sx++] = 96 + (31 & (Om -= 96)), ox[sx++] = Om >> 5) : ox[sx++] = Om : Sm(Qm, Qm.__keys__ || Object.keys(mm), Xm);
+             kD ? kD >= 96 && uD ? (PE[HE++] = 96 + (31 & (kD -= 96)), PE[HE++] = kD >> 5) : PE[HE++] = kD : ND(aD, aD.__keys__ || Object.keys(DD), mD);
```

#### 67. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2114` → after: `L2114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2114) · [Before (L2114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2114)

```diff
-   14004: (mm, xm, Qm) => {
+   14151: (DD, ED, aD) => {
```

#### 68. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2161` → after: `L2161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2161) · [Before (L2161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2161)

```diff
-       jy: () => Va,
+       hy: () => Fc,
```

#### 69. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2243` → after: `L2243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2243) · [Before (L2243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2243)

```diff
-       for (var am = 0, Xm = 0, Om = xm.length; Xm < Om; Xm++)(am = xm.charCodeAt(Xm)) < 128 ? mm[Qm.offset++] = am : am < 2048 ? (mm[Qm.offset] = 192 | am >> 6, mm[Qm.offset + 1] = 128 | 63 & am, Qm.offset += 2) : am < 55296 || am >= 57344 ? (mm[Qm.offset] = 224 | am >> 12, mm[Qm … [truncated]
+       for (var cD = 0, mD = 0, kD = ED.length; mD < kD; mD++)(cD = ED.charCodeAt(mD)) < 128 ? DD[aD.offset++] = cD : cD < 2048 ? (DD[aD.offset] = 192 | cD >> 6, DD[aD.offset + 1] = 128 | 63 & cD, aD.offset += 2) : cD < 55296 || cD >= 57344 ? (DD[aD.offset] = 224 | cD >> 12, DD[aD … [truncated]
```

#### 70. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2418` → after: `L2418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2418) · [Before (L2418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2418)

```diff
-           return Qm < 192 ? am = 31 & Qm : 217 === Qm ? am = Kx(mm, xm) : 218 === Qm ? am = ex(mm, xm) : 219 === Qm && (am = bx(mm, xm)), vx(mm, xm, am)
+           return aD < 192 ? cD = 31 & aD : 217 === aD ? cD = IE(DD, ED) : 218 === aD ? cD = yE(DD, ED) : 219 === aD && (cD = CE(DD, ED)), nE(DD, ED, cD)
```

#### 71. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2422` → after: `L2422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2422) · [Before (L2422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2422)

```diff
-           return Qm < 128 ? Qm : 202 === Qm ? Vx(mm, xm) : 203 === Qm ? Dx(mm, xm) : 204 === Qm ? Kx(mm, xm) : 205 === Qm ? ex(mm, xm) : 206 === Qm ? bx(mm, xm) : 207 === Qm ? Px(mm, xm) : 208 === Qm ? cx(mm, xm) : 209 === Qm ? yx(mm, xm) : 210 === Qm ? Fx(mm, xm) : 211 === Qm ?  … [truncated]
+           return aD < 128 ? aD : 202 === aD ? FE(DD, ED) : 203 === aD ? jE(DD, ED) : 204 === aD ? IE(DD, ED) : 205 === aD ? yE(DD, ED) : 206 === aD ? CE(DD, ED) : 207 === aD ? eE(DD, ED) : 208 === aD ? sE(DD, ED) : 209 === aD ? uE(DD, ED) : 210 === aD ? SE(DD, ED) : 211 === aD ?  … [truncated]
```

#### 72. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2512` → after: `L2512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2512) · [Before (L2512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2512)

```diff
-       if ("number" !== typeof xm || "number" !== typeof Qm || !(Qm > xm) || !Number.isFinite(xm) || !Number.isFinite(Qm)) throw new Error(`t.quantized(): require finite min < max (got min=${xm}, max=${Qm}).`);
+       if ("number" !== typeof ED || "number" !== typeof aD || !(aD > ED) || !Number.isFinite(ED) || !Number.isFinite(aD)) throw new Error(`t.quantized(): require finite min < max (got min=${ED}, max=${aD}).`);
```

#### 73. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2514` → after: `L2514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2514) · [Before (L2514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2514)

```diff
-       if (8 !== am && 16 !== am && 32 !== am) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${am}).`);
+       if (8 !== cD && 16 !== cD && 32 !== cD) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${cD}).`);
```

#### 74. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2516` → after: `L2516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2516) · [Before (L2516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2516)

```diff
-       if ("clamp" !== Xm && "wrap" !== Xm) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Xm)}).`);
+       if ("clamp" !== mD && "wrap" !== mD) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(mD)}).`);
```

#### 75. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2526` → after: `L2526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2526) · [Before (L2526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2526)

```diff
-         span: Om ? nm : xm === -Qm ? nm - 2 : nm - 1
+         span: kD ? TD : ED === -aD ? TD - 2 : TD - 1
```

#### 76. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2630` → after: `L2630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2630) · [Before (L2630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2630)

```diff
-       if (Xm) throw new Error(`${xm?`${xm}: `:""}@colyseus/schema: nested collections are not supported ("${am}" of "${Xm}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Xm} in a Schema class.`);
+       if (mD) throw new Error(`${ED?`${ED}: `:""}@colyseus/schema: nested collections are not supported ("${cD}" of "${mD}"). Collections can only hold primitive types or Schema classes, wrap the inner ${mD} in a Schema class.`);
```

#### 77. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2650` → after: `L2650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2650) · [Before (L2650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2650)

```diff
-       if (wx(mm)) return "string" === typeof mm.quantized.wire ? mm : {
+       if (RE(DD)) return "string" === typeof DD.quantized.wire ? DD : {
```

#### 78. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2669` → after: `L2669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2669) · [Before (L2669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2669)

```diff
-           if (xm >= 63) throw new Error(`Can't define field '${Qm}'.\nSchema instances may only have up to 63 fields.`);
+           if (ED >= 63) throw new Error(`Can't define field '${aD}'.\nSchema instances may only have up to 63 fields.`);
```

#### 79. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2728` → after: `L2728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2728) · [Before (L2728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2728)

```diff
-           if ("string" !== typeof mm[Qm].type) throw new Error(`@unreliable cannot be applied to ref-type field "${xm}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
+           if ("string" !== typeof DD[aD].type) throw new Error(`@unreliable cannot be applied to ref-type field "${ED}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
```

#### 80. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2738` → after: `L2738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2738) · [Before (L2738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2738)

```diff
-           if (mm[Qm].fullStateOnly) throw new Error(`field "${xm}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
+           if (DD[aD].fullStateOnly) throw new Error(`field "${ED}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
```

#### 81. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2751` → after: `L2751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2751) · [Before (L2751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2751)

```diff
-           if (mm[Qm].patchOnly) throw new Error(`field "${xm}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
+           if (DD[aD].patchOnly) throw new Error(`field "${ED}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
```

#### 82. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2774` → after: `L2774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2774) · [Before (L2774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2774)

```diff
-           const Om = Mx(Xm, `${mm.name}.${am}`),
+           const kD = zE(mD, `${DD.name}.${cD}`),
```

#### 83. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2801` → after: `L2801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2801) · [Before (L2801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2801)

```diff
-             if (void 0 !== Om[gm]) throw new Error(`@colyseus/schema: Duplicate '${gm}' definition on '${Qm.name||"(anonymous)"}'.`);
+             if (void 0 !== kD[vD]) throw new Error(`@colyseus/schema: Duplicate '${vD}' definition on '${aD.name||"(anonymous)"}'.`);
```

#### 84. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2877` → after: `L2877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2877) · [Before (L2877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2877)

```diff
-         0 === Qm ? this.ops[mm] = xm : (Qm === Xm.DELETE || Qm === Xm.ADD && xm === Xm.DELETE_AND_ADD) && (this.ops[mm] = Xm.DELETE_AND_ADD), mm < 32 ? this.dirtyLow |= 1 << mm : this.dirtyHigh |= 1 << mm - 32
+         0 === aD ? this.ops[DD] = ED : (aD === mD.DELETE || aD === mD.ADD && ED === mD.DELETE_AND_ADD) && (this.ops[DD] = mD.DELETE_AND_ADD), DD < 32 ? this.dirtyLow |= 1 << DD : this.dirtyHigh |= 1 << DD - 32
```

#### 85. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2880` → after: `L2880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2880) · [Before (L2880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2880)

```diff
-         this.ops[mm] = xm, mm < 32 ? this.dirtyLow |= 1 << mm : this.dirtyHigh |= 1 << mm - 32
+         this.ops[DD] = ED, DD < 32 ? this.dirtyLow |= 1 << DD : this.dirtyHigh |= 1 << DD - 32
```

#### 86. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2924-L2925` → after: `L2924-L2925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2924-L2925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2924-L2925) · [Before (L2924-L2925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2924-L2925)

```diff
-         const Qm = this.iG.get(mm);
-         void 0 === Qm ? this.iG.set(mm, xm) : (Qm === Xm.DELETE || Qm === Xm.ADD && xm === Xm.DELETE_AND_ADD) && this.iG.set(mm, Xm.DELETE_AND_ADD)
+         const aD = this.nH.get(DD);
+         void 0 === aD ? this.nH.set(DD, ED) : (aD === mD.DELETE || aD === mD.ADD && ED === mD.DELETE_AND_ADD) && this.nH.set(DD, mD.DELETE_AND_ADD)
```

#### 87. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2928` → after: `L2928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2928) · [Before (L2928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2928)

```diff
-         this.iG.set(mm, xm)
+         this.nH.set(DD, ED)
```

#### 88. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2931` → after: `L2931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2931) · [Before (L2931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2931)

```diff
-         this.iG.set(mm, xm)
+         this.nH.set(DD, ED)
```

#### 89. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2934` → after: `L2934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2934) · [Before (L2934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2934)

```diff
-         this.pureOps.push([this.iG.size, mm])
+         this.pureOps.push([this.nH.size, DD])
```

#### 90. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2937` → after: `L2937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2937) · [Before (L2937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2937)

```diff
-         return this.iG.get(mm)
+         return this.nH.get(DD)
```

#### 91. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2940` → after: `L2940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2940) · [Before (L2940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2940)

```diff
-         this.iG.has(mm) && this.iG.set(mm, xm)
+         this.nH.has(DD) && this.nH.set(DD, ED)
```

#### 92. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2950` → after: `L2950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2950) · [Before (L2950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2950)

```diff
-           for (const [Om, nm] of this.iG) {
+           for (const [kD, TD] of this.nH) {
```

#### 93. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2962` → after: `L2962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2962) · [Before (L2962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2962)

```diff
-           for (const [am, Xm] of this.iG) xm(mm, am, Xm)
+           for (const [cD, mD] of this.nH) ED(DD, cD, mD)
```

#### 94. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2965` → after: `L2965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2965) · [Before (L2965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2965)

```diff
-         return this.iG.size + this.pureOps.length
+         return this.nH.size + this.pureOps.length
```

#### 95. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2968` → after: `L2968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2968) · [Before (L2968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2968)

```diff
-         return this.iG.size > 0 || this.pureOps.length > 0
+         return this.nH.size > 0 || this.pureOps.length > 0
```

#### 96. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2971` → after: `L2971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2971) · [Before (L2971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2971)

```diff
-         this.iG.clear(), this.pureOps.length = 0
+         this.nH.clear(), this.pureOps.length = 0
```

#### 97. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2975-L2976` → after: `L2975-L2976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2975-L2976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L2975-L2976) · [Before (L2975-L2976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L2975-L2976)

```diff
-         for (const [Qm, am] of this.iG) xm.set(Qm + mm, am);
-         this.iG = xm
+         for (const [aD, cD] of this.nH) ED.set(aD + DD, cD);
+         this.nH = ED
```

#### 98. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3096` → after: `L3096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R3096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L3096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L3096) · [Before (L3096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L3096)

```diff
-         const nm = (Om?.[fm]?.includes(Qm) ? oQ : 0) | (Om?.[Um]?.includes(Qm) ? SQ : 0),
+         const TD = (kD?.[rD]?.includes(aD) ? Pa : 0) | (kD?.[BD]?.includes(aD) ? Na : 0),
```

#### 99. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3330` → after: `L3330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R3330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L3330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L3330) · [Before (L3330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L3330)

```diff
-         this.flags = mm ? this.flags | oQ : this.flags & ~oQ
+         this.flags = DD ? this.flags | Pa : this.flags & ~Pa
```

#### 100. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3336` → after: `L3336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R3336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L3336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L3336) · [Before (L3336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L3336)

```diff
-         this.flags = mm ? this.flags | SQ : this.flags & ~SQ
+         this.flags = DD ? this.flags | Na : this.flags & ~Na
```

#### 101. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3348` → after: `L3348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R3348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L3348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L3348) · [Before (L3348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L3348)

```diff
-         this.flags = mm ? this.flags | TQ : -129 & this.flags
+         this.flags = DD ? this.flags | Ga : -129 & this.flags
```

#### 102. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3391` → after: `L3391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R3391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L3391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L3391) · [Before (L3391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L3391)

```diff
-         mm < 4 ? this.opsLow = this.opsLow & Xm | xm << am : this.opsHigh = this.opsHigh & Xm | xm << am
+         DD < 4 ? this.opsLow = this.opsLow & mD | ED << cD : this.opsHigh = this.opsHigh & mD | ED << cD
```

#### 103. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3394` → after: `L3394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R3394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L3394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L3394) · [Before (L3394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L3394)

```diff
-         mm < 32 ? this.dirtyLow |= 1 << mm : this.dirtyHigh |= 1 << mm - 32
+         DD < 32 ? this.dirtyLow |= 1 << DD : this.dirtyHigh |= 1 << DD - 32
```

#### 104. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3404` → after: `L3404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R3404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L3404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L3404) · [Before (L3404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L3404)

```diff
-           Om = void 0 === am ? xm : am === Xm.DELETE || am === Xm.ADD && xm === Xm.DELETE_AND_ADD ? Xm.DELETE_AND_ADD : am, Qm.set(mm, Om)
+           kD = void 0 === cD ? ED : cD === mD.DELETE || cD === mD.ADD && ED === mD.DELETE_AND_ADD ? mD.DELETE_AND_ADD : cD, aD.set(DD, kD)
```

#### 105. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3602` → after: `L3602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R3602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L3602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L3602) · [Before (L3602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L3602)

```diff
-             throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${mm}'`)
+             throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${DD}'`)
```

#### 106. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3972` → after: `L3972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R3972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L3972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L3972) · [Before (L3972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L3972)

```diff
-         (gm & Xm.ADD) === Xm.ADD ? Km === MQ ? (ym = tx.string(xm, Qm), nm.setIndex(Ym, ym)) : ym = Ym : ym = nm.getIndex(Ym);
+         (vD & mD.ADD) === mD.ADD ? ID === za ? (uD = bE.string(ED, aD), TD.setIndex(nD, uD)) : uD = nD : uD = TD.getIndex(nD);
```

#### 107. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3976` → after: `L3976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R3976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L3976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L3976) · [Before (L3976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L3976)

```diff
-           case MQ:
+           case za:
```

#### 108. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3979` → after: `L3979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R3979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L3979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L3979) · [Before (L3979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L3979)

```diff
-           case iQ:
+           case fa:
```

#### 109. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3982-L3984` → after: `L3982-L3984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R3982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L3982-L3984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L3982-L3984) · [Before (L3982-L3984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L3982-L3984)

```diff
-           case WQ:
-           case jQ:
-           case qQ:
+           case la:
+           case ha:
+           case Ya:
```

#### 110. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L3988` → after: `L3988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R3988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L3988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L3988) · [Before (L3988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L3988)

```diff
-             console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${nm.constructor?.name} \u2014 item at index ${Ym} was not stored.`)
+             console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${TD.constructor?.name} \u2014 item at index ${nD} was not stored.`)
```

#### 111. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4039` → after: `L4039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L4039) · [Before (L4039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L4039)

```diff
-       if (!(mm instanceof xm)) throw new HQ(`a '${xm.name}' was expected, but '${mm&&mm.constructor.name}' was provided in ${Qm.constructor.name}#${am}`)
+       if (!(DD instanceof ED)) throw new Oa(`a '${ED.name}' was expected, but '${DD&&DD.constructor.name}' was provided in ${aD.constructor.name}#${cD}`)
```

#### 112. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4543` → after: `L4543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L4543) · [Before (L4543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L4543)

```diff
-         if (void 0 === xm || null === xm) throw new Error(`MapSchema#set('${mm}', ${xm}): trying to set ${xm} value on '${mm}'.`);
+         if (void 0 === ED || null === ED) throw new Error(`MapSchema#set('${DD}', ${ED}): trying to set ${ED} value on '${DD}'.`);
```

#### 113. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5175` → after: `L5175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5175) · [Before (L5175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5175)

```diff
-         throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof xm?`use the type name instead: t.array("${xm}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
+         throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof ED?`use the type name instead: t.array("${ED}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
```

#### 114. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5260-L5261` → after: `L5260-L5261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5260-L5261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5260-L5261) · [Before (L5260-L5261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5260-L5261)

```diff
-         if (!mm) throw new Error(`${Xm.name}: @type() reference provided for "${am}" is undefined. Make sure you don't have any circular dependencies.`);
-         mm = Mx(mm, `${Xm.name}.${am}`), px.register(Xm);
+         if (!DD) throw new Error(`${mD.name}: @type() reference provided for "${cD}" is undefined. Make sure you don't have any circular dependencies.`);
+         DD = zE(DD, `${mD.name}.${cD}`), xE.register(mD);
```

#### 115. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5268-L5269` → after: `L5268-L5269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5268-L5269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5268-L5269) · [Before (L5268-L5269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5268-L5269)

```diff
-             const mm = new Error(`@colyseus/schema: Duplicate '${am}' definition on '${Xm.name}'.\nCheck @type() annotation`);
-             throw new Error(`${mm.message} ${mm.stack.split("\n")[4].trim()}`)
+             const DD = new Error(`@colyseus/schema: Duplicate '${cD}' definition on '${mD.name}'.\nCheck @type() annotation`);
+             throw new Error(`${DD.message} ${DD.stack.split("\n")[4].trim()}`)
```

#### 116. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5350-L5351` → after: `L5350-L5351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5350-L5351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5350-L5351) · [Before (L5350-L5351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5350-L5351)

```diff
-                 const xm = Qm && Qm.constructor ? ` (${Qm.constructor.name})` : "";
-                 throw new HQ(`a '${am}' was expected, but '${JSON.stringify(Qm)}'${xm} was provided in ${this.constructor.name}#${mm}`)
+                 const ED = aD && aD.constructor ? ` (${aD.constructor.name})` : "";
+                 throw new Oa(`a '${cD}' was expected, but '${JSON.stringify(aD)}'${ED} was provided in ${this.constructor.name}#${DD}`)
```

#### 117. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5363` → after: `L5363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5363) · [Before (L5363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5363)

```diff
-             if ("number" !== typeof am) throw new HQ(`a 'number' was expected, but '${JSON.stringify(am)}' was provided in ${this.constructor.name}#${mm}`);
+             if ("number" !== typeof cD) throw new Oa(`a 'number' was expected, but '${JSON.stringify(cD)}' was provided in ${this.constructor.name}#${DD}`);
```

#### 118. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5402` → after: `L5402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5402) · [Before (L5402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5402)

```diff
-             throw new Error(`${Qm} is deprecated.`)
+             throw new Error(`${aD} is deprecated.`)
```

#### 119. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5420` → after: `L5420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5420) · [Before (L5420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5420)

```diff
-       if (null == mm || "object" !== typeof mm) throw new Error(`schema(): first argument must be a fields object (got ${typeof mm}).`);
+       if (null == DD || "object" !== typeof DD) throw new Error(`schema(): first argument must be a fields object (got ${typeof DD}).`);
```

#### 120. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5427` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5427) · [Before (L5427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5427)

```diff
-             "function" === typeof xm ? nm[mm] = xm : xm && "function" === typeof xm.clone ? nm[mm] = () => xm.clone() : Om[mm] = xm
+             "function" === typeof ED ? TD[DD] = ED : ED && "function" === typeof ED.clone ? TD[DD] = () => ED.clone() : kD[DD] = ED
```

#### 121. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5452` → after: `L5452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5452) · [Before (L5452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5452)

```diff
-           Om = `schema(${xm?`'${xm}'`:""}): field '${Am}'`;
+           kD = `schema(${ED?`'${ED}'`:""}): field '${wD}'`;
```

#### 122. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5456` → after: `L5456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5456) · [Before (L5456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5456)

```diff
-             if (void 0 !== mm.view || mm.unreliable || mm.patchOnly || mm.fullStateOnly || mm.stream) throw new Error(`${Om} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
+             if (void 0 !== DD.view || DD.unreliable || DD.patchOnly || DD.fullStateOnly || DD.stream) throw new Error(`${kD} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
```

#### 123. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5460` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5460) · [Before (L5460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5460)

```diff
-           if (mm.patchOnly && mm.fullStateOnly) throw new Error(`${Om} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
+           if (DD.patchOnly && DD.fullStateOnly) throw new Error(`${kD} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
```

#### 124. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5462` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5462) · [Before (L5462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5462)

```diff
-           if ("function" === typeof xm && !da.is(xm)) throw new Error(`${Om} is a synced ref to non-Schema class '${xm.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
+           if ("function" === typeof ED && !Kc.is(ED)) throw new Error(`${kD} is a synced ref to non-Schema class '${ED.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
```

#### 125. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5465` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5465) · [Before (L5465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5465)

```diff
-           if ("function" !== typeof Qm) throw new Error(`${Om} must be a t.* builder, Schema subclass, or method (got ${typeof Qm}).`);
+           if ("function" !== typeof aD) throw new Error(`${kD} must be a t.* builder, Schema subclass, or method (got ${typeof aD}).`);
```

#### 126. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5520` → after: `L5520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5520) · [Before (L5520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5520)

```diff
-         void 0 !== mm ? (Qm.refs.push(`refId#${mm.ref[gm]}`), mm.forEach(((mm, xm) => {
+         void 0 !== DD ? (aD.refs.push(`refId#${DD.ref[vD]}`), DD.forEach(((DD, ED) => {
```

#### 127. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5547` → after: `L5547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5547) · [Before (L5547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5547)

```diff
-         if (void 0 !== xm.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${mm.constructor.name}) with multiple parents.`);
+         if (void 0 !== ED.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${DD.constructor.name}) with multiple parents.`);
```

#### 128. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5573` → after: `L5573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5573) · [Before (L5573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5573)

```diff
-         return void 0 === Qm ? void 0 === Xm : void 0 === Xm || (Xm === ba ? Qm.isChangeTreeVisible(mm[Vm]) : Qm.hasTagOnTree(mm[Vm], Xm))
+         return void 0 === aD ? void 0 === mD : void 0 === mD || (mD === Cc ? aD.isChangeTreeVisible(DD[FD]) : aD.hasTagOnTree(DD[FD], mD))
```

#### 129. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5678` → after: `L5678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5678) · [Before (L5678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5678)

```diff
-         const Om = xm ? ` - ${JSON.stringify(mm.toJSON())}` : "",
+         const kD = ED ? ` - ${JSON.stringify(DD.toJSON())}` : "",
```

#### 130. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5682-L5683` → after: `L5682-L5683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5682-L5683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5682-L5683) · [Before (L5682-L5683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5682-L5683)

```diff
-           Km = cm > 1 ? ` [\xd7${cm}]` : "";
-         let ym = `${function(mm){return new Array(mm).fill(0).map(((xm,Qm)=>Qm===mm-1?"\u2514\u2500 ":"   ")).join("")}(Qm)}${Xm}${mm.constructor.name} (refId: ${Ym})${Km}${Om}\n`;
+           ID = sD > 1 ? ` [\xd7${sD}]` : "";
+         let uD = `${function(DD){return new Array(DD).fill(0).map(((ED,aD)=>aD===DD-1?"\u2514\u2500 ":"   ")).join("")}(aD)}${mD}${DD.constructor.name} (refId: ${nD})${ID}${kD}\n`;
```

#### 131. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5687` → after: `L5687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5687) · [Before (L5687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5687)

```diff
-           const gm = void 0 !== mm.forEach && void 0 !== nm ? `["${nm}"]: ` : "";
+           const vD = void 0 !== DD.forEach && void 0 !== TD ? `["${TD}"]: ` : "";
```

#### 132. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5714` → after: `L5714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5714) · [Before (L5714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5714)

```diff
-         let Om = `${mm.constructor.name} (${mm[gm]}) -> .${am}:\n`;
+         let kD = `${DD.constructor.name} (${DD[vD]}) -> .${cD}:\n`;
```

#### 133. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5716` → after: `L5716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5716) · [Before (L5716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5716)

```diff
-           Om += `- [${mm}]: ADD (${JSON.stringify(Qm.getValue(Number(mm),!0))})\n`
+           kD += `- [${DD}]: ADD (${JSON.stringify(aD.getValue(Number(DD),!0))})\n`
```

#### 134. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5718` → after: `L5718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5718) · [Before (L5718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5718)

```diff
-           mm < 0 || !xm || (Om += `- [${mm}]: ${Xm[xm]} (${JSON.stringify(Qm.getValue(Number(mm),!1))})\n`)
+           DD < 0 || !ED || (kD += `- [${DD}]: ${mD[ED]} (${JSON.stringify(aD.getValue(Number(DD),!1))})\n`)
```

#### 135. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L5892` → after: `L5892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L5892) · [Before (L5892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L5892)

```diff
-       return "string" === xm ? JSON.stringify(mm.length > 30 ? `${mm.slice(0,30)}\u2026` : mm) : "object" !== xm && "function" !== xm ? `${xm} ${String(mm)}` : Array.isArray(mm) ? `Array(${mm.length})` : mm.constructor?.name ?? "Object"
+       return "string" === ED ? JSON.stringify(DD.length > 30 ? `${DD.slice(0,30)}\u2026` : DD) : "object" !== ED && "function" !== ED ? `${ED} ${String(DD)}` : Array.isArray(DD) ? `Array(${DD.length})` : DD.constructor?.name ?? "Object"
```

#### 136. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6006` → after: `L6006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6006) · [Before (L6006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6006)

```diff
-         if (!Om) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${Na(mm)}`), !1;
+         if (!kD) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${Jc(DD)}`), !1;
```

#### 137. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6008` → after: `L6008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6008) · [Before (L6008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6008)

```diff
-         if (!nm && 0 !== mm[gm]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Om.ref.constructor.name}" instance to the state before calling view.add()`);
+         if (!TD && 0 !== DD[vD]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${kD.ref.constructor.name}" instance to the state before calling view.add()`);
```

#### 138. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6063` → after: `L6063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6063) · [Before (L6063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6063)

```diff
-           void 0 !== nm && nm !== ba && 0 !== (nm & xm) && this.addTag(Qm, xm), Om.set(Qm.isArray ? mm : am, Xm.ADD)
+           void 0 !== TD && TD !== Cc && 0 !== (TD & ED) && this.addTag(aD, ED), kD.set(aD.isArray ? DD : cD, mD.ADD)
```

#### 139. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6084` → after: `L6084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6084) · [Before (L6084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6084)

```diff
-         if (!am) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${Na(mm)}`), this;
+         if (!cD) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${Jc(DD)}`), this;
```

#### 140. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6125` → after: `L6125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6125) · [Before (L6125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6125)

```diff
-             const xm = Om.isArray ? am : am.parentIndex,
+             const ED = kD.isArray ? cD : cD.parentIndex,
```

#### 141. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6146` → after: `L6146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6146) · [Before (L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6146)

```diff
-         if (!Qm) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${Na(mm)}`), this;
+         if (!aD) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${Jc(DD)}`), this;
```

#### 142. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6154` → after: `L6154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6154) · [Before (L6154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6154)

```diff
-             if (void 0 === am) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${xm} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
+             if (void 0 === cD) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${ED} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
```

#### 143. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6157-L6158` → after: `L6157-L6158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6157-L6158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6157-L6158) · [Before (L6157-L6158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6157-L6158)

```diff
-                 Xm = mm ? `${am.constructor.name}#${mm}` : xm;
-               console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Xm} is a ${xm}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
+                 mD = DD ? `${cD.constructor.name}#${DD}` : ED;
+               console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${mD} is a ${ED}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
```

#### 144. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6174` → after: `L6174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6174) · [Before (L6174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6174)

```diff
-         if (!xm) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${Na(mm)}`), this;
+         if (!ED) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${Jc(DD)}`), this;
```

#### 145. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6194` → after: `L6194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6194) · [Before (L6194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6194)

```diff
-             void 0 === am && (am = new Map, this.changes.set(Qm, am)), am.set(mm ? xm : Om, Xm.DELETE), this.unmarkVisible(xm)
+             void 0 === cD && (cD = new Map, this.changes.set(aD, cD)), cD.set(DD ? ED : kD, mD.DELETE), this.unmarkVisible(ED)
```

#### 146. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6573` → after: `L6573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6573) · [Before (L6573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6573)

```diff
-         void 0 !== Om ? Xm !== Om && (mm[am.offset++] = 213, Qx.number(mm, Om, am)) : console.warn(`@colyseus/schema WARNING: Class "${Qm.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
+         void 0 !== kD ? mD !== kD && (DD[cD.offset++] = 213, EE.number(DD, kD, cD)) : console.warn(`@colyseus/schema WARNING: Class "${aD.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
```

#### 147. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6622` → after: `L6622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6622) · [Before (L6622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6622)

```diff
-             throw new Wa(`trying to remove refId '${mm}' with 0 refCount (${xm.constructor.name}: ${JSON.stringify(xm)})`)
+             throw new lc(`trying to remove refId '${DD}' with 0 refCount (${ED.constructor.name}: ${JSON.stringify(ED)})`)
```

#### 148. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6656` → after: `L6656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6656) · [Before (L6656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6656)

```diff
-           throw new Error(`Can't addCallback on '${mm}' (refId is undefined)`)
+           throw new Error(`Can't addCallback on '${DD}' (refId is undefined)`)
```

#### 149. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6684` → after: `L6684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6684) · [Before (L6684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6684)

```diff
-         const Xm = void 0 !== this.kN ? [] : null,
+         const mD = void 0 !== this.Mq ? [] : null,
```

#### 150. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6693` → after: `L6693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6693) · [Before (L6693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6693)

```diff
-             Xm ? (Qm = Xm, gm = Qm.constructor[Km], this.currentRefId = am) : (console.error(`"refId" not found: ${am}`, {
+             mD ? (aD = mD, vD = aD.constructor[ID], this.currentRefId = cD) : (console.error(`"refId" not found: ${cD}`, {
```

#### 151. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6702` → after: `L6702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6702) · [Before (L6702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6702)

```diff
-         }(this, Xm), null !== Xm && this.kN?.(Xm), Om.garbageCollectDeletedRefs(), Xm
+         }(this, mD), null !== mD && this.Mq?.(mD), kD.garbageCollectDeletedRefs(), mD
```

#### 152. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6844` → after: `L6844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6844) · [Before (L6844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6844)

```diff
-             hG: function(xm) {
+             iK: function(ED) {
```

#### 153. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6854` → after: `L6854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6854) · [Before (L6854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6854)

```diff
-             rU: function(mm) {
+             RH: function(DD) {
```

#### 154. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6874` → after: `L6874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6874) · [Before (L6874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6874)

```diff
-               if (!mm[xm]) throw new Error(`Can't access '${xm}' through callback proxy. access the instance directly.`);
+               if (!DD[ED]) throw new Error(`Can't access '${ED}' through callback proxy. access the instance directly.`);
```

#### 155. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6893` → after: `L6893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6893) · [Before (L6893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6893)

```diff
-       return mm.kN = function(mm) {
+       return DD.Mq = function(DD) {
```

#### 156. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6940` → after: `L6940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L6940) · [Before (L6940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L6940)

```diff
-       mm.kN = xm
+       DD.Mq = ED
```

#### 157. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7053` → after: `L7053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7053) · [Before (L7053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7053)

```diff
-         this.Qy = mm, this.Qy.kN = this.kN.bind(this)
+         this.Ty = DD, this.Ty.Mq = this.Mq.bind(this)
```

#### 158. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7056` → after: `L7056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7056) · [Before (L7056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7056)

```diff
-         return this.Qy.root.callbacks
+         return this.Ty.root.callbacks
```

#### 159. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7059` → after: `L7059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7059) · [Before (L7059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7059)

```diff
-         return this.Qy.state
+         return this.Ty.state
```

#### 160. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7062` → after: `L7062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7062) · [Before (L7062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7062)

```diff
-         return this.Qy.root.addCallback(mm, xm, Qm)
+         return this.Ty.root.addCallback(DD, ED, aD)
```

#### 161. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7198` → after: `L7198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7198) · [Before (L7198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7198)

```diff
-         if ("Qy" in mm.jV) return new QX(mm.jV.Qy);
+         if ("Ty" in DD.jV) return new Em(DD.jV.Ty);
```

#### 162. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7203` → after: `L7203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7203) · [Before (L7203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7203)

```diff
-         if ("Qy" in mm.jV) return mX(mm.jV.Qy);
+         if ("Ty" in DD.jV) return dc(DD.jV.Ty);
```

#### 163. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7242` → after: `L7242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7242) · [Before (L7242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7242)

```diff
-   13979: (mm, xm, Qm) => {
+   14120: (DD, ED, aD) => {
```

#### 164. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7317` → after: `L7317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7317) · [Before (L7317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7317)

```diff
-         nm = Om < 3 ? xm : null === am ? am = Object.getOwnPropertyDescriptor(xm, Qm) : am;
+         TD = kD < 3 ? ED : null === cD ? cD = Object.getOwnPropertyDescriptor(ED, aD) : cD;
```

#### 165. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7335` → after: `L7335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7335) · [Before (L7335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7335)

```diff
-       for (var gm, Ym = am.kind, cm = "getter" === Ym ? "get" : "setter" === Ym ? "set" : "value", Km = !xm && mm ? am.static ? mm : mm.prototype : null, ym = xm || (Km ? Object.getOwnPropertyDescriptor(Km, am.name) : {}), em = !1, Fm = Qm.length - 1; Fm >= 0; Fm--) {
+       for (var vD, nD = cD.kind, sD = "getter" === nD ? "get" : "setter" === nD ? "set" : "value", ID = !ED && DD ? cD.static ? DD : DD.prototype : null, uD = ED || (ID ? Object.getOwnPropertyDescriptor(ID, cD.name) : {}), yD = !1, SD = aD.length - 1; SD >= 0; SD--) {
```

#### 166. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7358` → after: `L7358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7358) · [Before (L7358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7358)

```diff
-       return am ? Qm : void 0
+       return cD ? aD : void 0
```

#### 167. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7362` → after: `L7362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7362) · [Before (L7362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7362)

```diff
-       return "symbol" === typeof mm ? mm : "".concat(mm)
+       return "symbol" === typeof DD ? DD : "".concat(DD)
```

#### 168. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7396` → after: `L7396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7396) · [Before (L7396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7396)

```diff
-           mm.done ? Xm(mm.value) : (xm = mm.value, xm instanceof Qm ? xm : new Qm((function(mm) {
+           DD.done ? mD(DD.value) : (ED = DD.value, ED instanceof aD ? ED : new aD((function(DD) {
```

#### 169. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7668` → after: `L7668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7668) · [Before (L7668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7668)

```diff
-       return mm && mm.__esModule ? mm : {
+       return DD && DD.__esModule ? DD : {
```

#### 170. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7675-L7676` → after: `L7675-L7676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7675-L7676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7675-L7676) · [Before (L7675-L7676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7675-L7676)

```diff
-       if ("function" === typeof xm ? mm !== xm || !am : !xm.has(mm)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === Qm ? am : "a" === Qm ? am.call(mm) : am ? am.value : xm.get(mm)
+       if ("function" === typeof ED ? DD !== ED || !cD : !ED.has(DD)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === aD ? cD : "a" === aD ? cD.call(DD) : cD ? cD.value : ED.get(DD)
```

#### 171. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7682-L7683` → after: `L7682-L7683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7682-L7683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7682-L7683) · [Before (L7682-L7683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7682-L7683)

```diff
-       if ("function" === typeof xm ? mm !== xm || !Xm : !xm.has(mm)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === am ? Xm.call(mm, Qm) : Xm ? Xm.value = Qm : xm.set(mm, Qm), Qm
+       if ("function" === typeof ED ? DD !== ED || !mD : !ED.has(DD)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === cD ? mD.call(DD, aD) : mD ? mD.value = aD : ED.set(DD, aD), aD
```

#### 172. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7688` → after: `L7688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/265.js#L7688) · [Before (L7688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/265.js#L7688)

```diff
-       return "function" === typeof mm ? xm === mm : mm.has(xm)
+       return "function" === typeof DD ? ED === DD : DD.has(ED)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L4)

```diff
-   14101: (mm, xm, Qm) => {
+   14240: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L9)

```diff
-       if (!xm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${xm.status}`);
+       if (!ED.ok) throw new Error(`Fetching ${DD} failed: HTTP ${ED.status}`);
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L17)

```diff
-   14123: (mm, xm, Qm) => {
+   14260: (DD, ED, aD) => {
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L24)

```diff
-         bQ: nm = () => !1
+         ka: TD = () => !1
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L41-L46` → after: `L41-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L41-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L41-L46) · [Before (L41-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L41-L46)

```diff
-   14132: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => gm,
-       h: () => nm,
-       j: () => Om,
-       l: () => Xm
+   14273: (DD, ED, aD) => {
+     aD.d(ED, {
+       d: () => vD,
+       f: () => TD,
+       g: () => kD,
+       i: () => mD
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L99-L102` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L99-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L99-L102) · [Before (L99-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L99-L102)

```diff
-   14127: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => em,
-       f: () => Fm,
+   14264: (DD, ED, aD) => {
+     aD.d(ED, {
+       c: () => yD,
+       g: () => SD,
```

#### 7. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L105-L109` → after: `L105-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L105-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L105-L109) · [Before (L105-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L105-L109)

```diff
-     var am = Qm(16),
-       Xm = Qm(1238),
-       Om = Qm(14132),
-       nm = Qm(23),
-       gm = Qm(922);
+     var cD = aD(25),
+       mD = aD(1306),
+       kD = aD(14273),
+       TD = aD(28),
+       vD = aD(905);
```

#### 8. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L113) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L113)

```diff
-           (0, Xm.b)(xm(), (() => {
+           (0, mD.c)(ED(), (() => {
```

#### 9. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L117) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L117)

```diff
-         Om = nm.k.subscribe("appManagerUpdated|gameState", (xm => {
+         kD = TD.l.subscribe("appManagerUpdated|gameState", (ED => {
```

#### 10. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L127) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L127)

```diff
-             return (0, Xm.d)(Qm) || "inGame" === Qm && !mm.settled
+             return (0, mD.g)(aD) || "inGame" === aD && !DD.settled
```

#### 11. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L142) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L142)

```diff
-           nm.k.unsubscribe(Om)
+           TD.l.unsubscribe(kD)
```

#### 12. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L146-L148` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L146-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L146-L148) · [Before (L146-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L146-L148)

```diff
-     const cm = () => am.e.get("gameState"),
-       Km = Ym(Om.j, cm, gm.d),
-       ym = Ym(Om.l, cm, gm.d),
+     const sD = () => cD.d.get("gameState"),
+       ID = nD(kD.g, sD, vD.f),
+       uD = nD(kD.i, sD, vD.f),
```

#### 13. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L153-L155` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L153-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L153-L155) · [Before (L153-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L153-L155)

```diff
-   14111: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => gm,
+   14253: (DD, ED, aD) => {
+     aD.d(ED, {
+       b: () => vD,
```

#### 14. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L158-L161` → after: `L158-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L158-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L158-L161) · [Before (L158-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L158-L161)

```diff
-     var am = Qm(14117),
-       Xm = Qm(14101),
-       Om = Qm(8598),
-       nm = Qm(14123);
+     var cD = aD(14255),
+       mD = aD(14240),
+       kD = aD(8652),
+       TD = aD(14260);
```

#### 15. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L179) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L179)

```diff
-         const Ym = (0, am.h)(Om),
+         const nD = (0, cD.l)(kD),
```

#### 16. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L181) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L181)

```diff
-         xm.has(Ym) || (xm.add(Ym), cm.push(...Xm((0, am.l)(Ym).filter((mm => mm !== Om)))));
+         ED.has(nD) || (ED.add(nD), sD.push(...mD((0, cD.n)(nD).filter((DD => DD !== kD)))));
```

#### 17. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L185) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L185)

```diff
-         }))) && void 0 !== gm ? gm : [void 0, []];
+         }))) && void 0 !== vD ? vD : [void 0, []];
```

#### 18. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L188) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L188)

```diff
-           for (const mm of ym) xm.has(mm) || (xm.add(mm), cm.push(...Xm((0, am.l)(mm))))
+           for (const DD of uD) ED.has(DD) || (ED.add(DD), sD.push(...mD((0, cD.n)(DD))))
```

#### 19. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L193) · [Before (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L193)

```diff
-       ...Qm(14127).d,
+       ...aD(14264).c,
```

#### 20. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L198) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L198)

```diff
-   14093: (mm, xm, Qm) => {
+   14234: (DD, ED, aD) => {
```

#### 21. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L200-L208` → after: `L200-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L200-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L200-L208) · [Before (L200-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L200-L208)

```diff
-     var am = Qm(1139),
-       Xm = Qm(14101),
-       Om = Qm(8598),
-       nm = Qm(14109),
-       gm = Qm(922),
-       Ym = Qm(14111),
-       cm = Qm(7856),
-       Km = Qm(14117),
-       ym = Qm(2294);
+     var cD = aD(1178),
+       mD = aD(14240),
+       kD = aD(8652),
+       TD = aD(14245),
+       vD = aD(905),
+       nD = aD(14253),
+       sD = aD(7889),
+       ID = aD(14255),
+       uD = aD(2355);
```

#### 22. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L219-L223` → after: `L219-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L219-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L219-L223) · [Before (L219-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L219-L223)

```diff
-       if (Fm = null, (0, ym.d)(Qm)) return;
-       if (Vm = Qm, null !== bm && mm._playLock) return void(0, nm.f)(mm, .5 * xm, bm);
-       const am = (0, nm.e)(mm, .5 * xm);
-       bm = mm._playLock ? am : null, null !== bm && mm.once("resume", (() => {
-         (0, ym.d)(Vm) && (0, nm.f)(mm, 0, am)
+       if (SD = null, (0, uD.e)(aD)) return;
+       if (FD = aD, null !== CD && DD._playLock) return void(0, TD.e)(DD, .5 * ED, CD);
+       const cD = (0, TD.c)(DD, .5 * ED);
+       CD = DD._playLock ? cD : null, null !== CD && DD.once("resume", (() => {
+         (0, uD.e)(FD) && (0, TD.e)(DD, 0, cD)
```

#### 23. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L235) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L235)

```diff
-       (0, cm.h)() && "running" !== (null === (Qm = Om.howlerOutput.ctx) || void 0 === Qm ? void 0 : Qm.state) ? (0, am.b)(performance.now(), (() => {
+       (0, sD.k)() && "running" !== (null === (aD = kD.howlerOutput.ctx) || void 0 === aD ? void 0 : aD.state) ? (0, cD.b)(performance.now(), (() => {
```

#### 24. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L238-L239` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L238-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/266.js#L238-L239) · [Before (L238-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/266.js#L238-L239)

```diff
-     })), (0, gm.d)((() => {
-       const mm = (0, Ym.d)((0, Km.s)("uiClick").src, (mm => !!Om.Howler.codecs(mm)));
+     })), (0, vD.f)((() => {
+       const DD = (0, nD.b)((0, ID.s)("uiClick").src, (DD => !!kD.Howler.codecs(DD)));
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/267.js#L4)

```diff
-   14117: (mm, xm, Qm) => {
+   14255: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/267.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/267.js#L69)

```diff
-     var nx = Qm(1485);
+     var kE = aD(1530);
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/267.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/267.js#L133)

```diff
-         if (void 0 !== Qm) throw new Error(`duplicate sound name ${mm} in ${Qm.group} and ${Ax}`);
+         if (void 0 !== aD) throw new Error(`duplicate sound name ${DD} in ${aD.group} and ${wE}`);
```

#### 4. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/267.js#L150) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/267.js#L150)

```diff
-       if (void 0 === xm) throw new Error(`Invalid sound name ${mm} (not in any sound group)`);
+       if (void 0 === ED) throw new Error(`Invalid sound name ${DD} (not in any sound group)`);
```

#### 5. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/267.js#L167) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/267.js#L167)

```diff
-       if (!(mm in Yx)) throw new Error(`Invalid sound group ${mm}`);
+       if (!(DD in vE)) throw new Error(`Invalid sound group ${DD}`);
```

#### 6. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L184` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/267.js#L184) · [Before (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/267.js#L184)

```diff
-           const Qm = `${xm}\n${mm}`;
+           const aD = `${ED}\n${DD}`;
```

#### 7. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/267.js#L197) · [Before (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/267.js#L197)

```diff
-   14109: (mm, xm, Qm) => {
+   14245: (DD, ED, aD) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L4)

```diff
-   14153: (mm, xm, Qm) => {
+   14299: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L8)

```diff
-     var am = Qm(1349),
+     var cD = aD(1399),
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L10-L33` → after: `L10-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L10-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L10-L33) · [Before (L10-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L10-L33)

```diff
-       Om = Qm(54),
-       nm = Qm(414),
-       gm = Qm(2062),
-       Ym = Qm(4953),
-       cm = Qm(5591),
-       Km = Qm(1969),
-       ym = Qm(2798),
-       em = Qm(5811),
-       Fm = Qm(1469),
-       bm = Qm(1805),
-       Vm = Qm(1807),
-       Dm = Qm(4998),
-       um = Qm(1934),
-       Pm = Qm(1394),
-       tm = Qm(6151),
-       Jm = Qm(6077),
- ... (8 more removed lines; see GitHub link above)
+       kD = aD(70),
+       TD = aD(398),
+       vD = aD(2138),
+       nD = aD(4849),
+       sD = aD(5510),
+       ID = aD(2040),
+       uD = aD(2852),
+       yD = aD(5756),
+       SD = aD(1522),
+       CD = aD(1870),
+       FD = aD(1877),
+       jD = aD(4904),
+       VD = aD(2012),
+       eD = aD(1454),
+       bD = aD(6124),
+       WD = aD(6043),
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L35)

```diff
-     var Gm = Qm(1375);
+     var QD = aD(1435);
```

#### 5. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L48) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L48)

```diff
-       } = (0, Fm.A)(), {
+       } = (0, SD.H)(), {
```

#### 6. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L50)

```diff
-       } = (0, Pm.d)(), dm = (0, Am.f)(), sm = rm.getPlayerRanks().includes(nm.g.rank), fm = (0, Om.useRef)(sm), [Um, Nm] = (0, Om.useState)(ym.subscriptionsSold), wm = dm && (0, ym.subscriptionsSold)() && Um, Im = null !== (xm = am.noteKey) && void 0 !== xm ? xm : dm ? function(m … [truncated]
+       } = (0, eD.d)(), KD = (0, wD.i)(), HD = tD.getPlayerRanks().includes(TD.f.rank), rD = (0, kD.useRef)(HD), [BD, JD] = (0, kD.useState)(uD.subscriptionsSold), RD = KD && (0, uD.subscriptionsSold)() && BD, XD = null !== (ED = cD.noteKey) && void 0 !== ED ? ED : KD ? function(D … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L52-L53` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L52-L53) · [Before (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L52-L53)

```diff
-       }(am) : null, Em = dm && (0, gm.d)(nm.g.id, Date.now()), Bm = (0, Jm.j)(Em && wm), pm = (0, Jm.f)(dm), lm = function(mm, xm) {
-         return null === xm ? `rankBenefitPopup:${mm}` : `rankBenefitPopup:${mm}:${xm}`
+       }(cD) : null, oD = KD && (0, vD.d)(TD.f.id, Date.now()), LD = (0, WD.l)(oD && RD), xD = (0, WD.i)(KD), iD = function(DD, ED) {
+         return null === ED ? `rankBenefitPopup:${DD}` : `rankBenefitPopup:${DD}:${ED}`
```

#### 8. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L57-L58` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L57-L58) · [Before (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L57-L58)

```diff
-         const mm = Ym.i.id;
-         (0, Sm.d)(bm, {
+         const DD = nD.k.id;
+         (0, ND.e)(CD, {
```

#### 9. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L61)

```diff
-             (0, km.v)(am.benefit, lm), (0, em.e)(mm, xm)
+             (0, AD.t)(cD.benefit, iD), (0, yD.h)(DD, ED)
```

#### 10. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L68) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L68)

```diff
-             xm === cm.h.rankTierNotSold && (0, om.e)(mm)
+             ED === sD.h.rankTierNotSold && (0, PD.c)(DD)
```

#### 11. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L74) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L74)

```diff
-       }), [sm, bm]), (0, Gm.jsxs)(Vm.j, {
+       }), [HD, CD]), (0, QD.jsxs)(FD.k, {
```

#### 12. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L77)

```diff
-         subtitle: dm ? am.textKey : null !== (Qm = am.textKeyNoPurchase) && void 0 !== Qm ? Qm : am.textKey,
+         subtitle: KD ? cD.textKey : null !== (aD = cD.textKeyNoPurchase) && void 0 !== aD ? aD : cD.textKey,
```

#### 13. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L95) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L95)

```diff
-             bm(), (0, km.v)(am.benefit, lm)
+             CD(), (0, AD.t)(cD.benefit, iD)
```

#### 14. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L99) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L99)

```diff
-         children: [(0, Gm.jsx)(Zm.c, {
+         children: [(0, QD.jsx)(MD.e, {
```

#### 15. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L122-L124` → after: `L122-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L122-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L122-L124) · [Before (L122-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L122-L124)

```diff
-             children: (0, Gm.jsx)(Jm.b, {
-               days: Ym.i.product.days,
-               price: Ym.i.price,
+             children: (0, QD.jsx)(WD.e, {
+               days: nD.k.product.days,
+               price: nD.k.price,
```

#### 16. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L129) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L129)

```diff
-             children: (0, Gm.jsxs)(um.g, {
+             children: (0, QD.jsxs)(VD.i, {
```

#### 17. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L143) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L143)

```diff
-                   days: Ym.i.product.days
+                   days: nD.k.product.days
```

#### 18. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L147-L148` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L147-L148) · [Before (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L147-L148)

```diff
-                 children: ["\xb7", (0, Gm.jsx)(Dm.j, {
-                   amount: Ym.i.price
+                 children: ["\xb7", (0, QD.jsx)(jD.f, {
+                   amount: nD.k.price
```

#### 19. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L168) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L168)

```diff
-       }(mm, fm, Am.b);
+       }(DD, rD, wD.e);
```

#### 20. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L171) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L171)

```diff
-         dm.b.addMessage({
+         KD.d.addMessage({
```

#### 21. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L174) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L174)

```diff
-         const Qm = null !== (xm = rm.d.get("middleTextLower")) && void 0 !== xm ? xm : "";
+         const aD = null !== (ED = tD.e.get("middleTextLower")) && void 0 !== ED ? ED : "";
```

#### 22. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L176)

```diff
-         null !== sm && (clearTimeout(sm.timer), Qm === sm.line && (am = sm.replaced)), rm.d.apply({
+         null !== HD && (clearTimeout(HD.timer), aD === HD.line && (cD = HD.replaced)), tD.e.apply({
```

#### 23. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L180) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L180)

```diff
-           sm = null, rm.d.get("middleTextLower") === mm && rm.d.apply({
+           HD = null, tD.e.get("middleTextLower") === DD && tD.e.apply({
```

#### 24. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L208) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L208)

```diff
-   14155: (mm, xm, Qm) => {
+   14303: (DD, ED, aD) => {
```

#### 25. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L210) · [Before (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L210)

```diff
-       d: () => Km
+       e: () => ID
```

#### 26. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L212-L217` → after: `L212-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L212-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L212-L217) · [Before (L212-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L212-L217)

```diff
-     var am = Qm(1969),
-       Xm = Qm(1582),
-       Om = Qm(1805),
-       nm = Qm(5522),
-       gm = Qm(5597),
-       Ym = Qm(5803);
+     var cD = aD(2040),
+       mD = aD(1645),
+       kD = aD(1870),
+       TD = aD(5435),
+       vD = aD(5518),
+       nD = aD(5748);
```

#### 27. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L221) · [Before (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L221)

```diff
-       cm ? mm() : ((0, Xm.D)(xm.pointerKey), mm(), async function(mm) {
+       sD ? DD() : ((0, mD.v)(ED.pointerKey), DD(), async function(DD) {
```

#### 28. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L233) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L233)

```diff
-           const mm = await (0, gm.l)(xm, null, Qm, Km);
+           const DD = await (0, vD.g)(ED, null, aD, ID);
```

#### 29. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L244) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L244)

```diff
-           }), (0, Ym.c)(xm)
+           }), (0, nD.e)(ED)
```

#### 30. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L246) · [Before (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L246)

```diff
-           cm = !1, (0, Xm.B)(em)
+           sD = !1, (0, mD.s)(yD)
```

#### 31. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L251) · [Before (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L251)

```diff
-   14159: (mm, xm, Qm) => {
+   14312: (DD, ED, aD) => {
```

#### 32. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/268.js#L255) · [Before (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/268.js#L255)

```diff
-       g: () => am
+       f: () => cD
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L4)

```diff
-   14153: (mm, xm, Qm) => {
+   14299: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L8)

```diff
-     var am = Qm(1349),
+     var cD = aD(1399),
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L10-L33` → after: `L10-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L10-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L10-L33) · [Before (L10-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L10-L33)

```diff
-       Om = Qm(54),
-       nm = Qm(414),
-       gm = Qm(2062),
-       Ym = Qm(4953),
-       cm = Qm(5591),
-       Km = Qm(1969),
-       ym = Qm(2798),
-       em = Qm(5811),
-       Fm = Qm(1469),
-       bm = Qm(1805),
-       Vm = Qm(1807),
-       Dm = Qm(4998),
-       um = Qm(1934),
-       Pm = Qm(1394),
-       tm = Qm(6151),
-       Jm = Qm(6077),
- ... (8 more removed lines; see GitHub link above)
+       kD = aD(70),
+       TD = aD(398),
+       vD = aD(2138),
+       nD = aD(4849),
+       sD = aD(5510),
+       ID = aD(2040),
+       uD = aD(2852),
+       yD = aD(5756),
+       SD = aD(1522),
+       CD = aD(1870),
+       FD = aD(1877),
+       jD = aD(4904),
+       VD = aD(2012),
+       eD = aD(1454),
+       bD = aD(6124),
+       WD = aD(6043),
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L35)

```diff
-     var Gm = Qm(1375);
+     var QD = aD(1435);
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L48) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L48)

```diff
-       } = (0, Fm.A)(), {
+       } = (0, SD.H)(), {
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L50)

```diff
-       } = (0, Pm.d)(), dm = (0, Am.f)(), sm = rm.getPlayerRanks().includes(nm.g.rank), fm = (0, Om.useRef)(sm), [Um, Nm] = (0, Om.useState)(ym.subscriptionsSold), wm = dm && (0, ym.subscriptionsSold)() && Um, Im = null !== (xm = am.noteKey) && void 0 !== xm ? xm : dm ? function(m … [truncated]
+       } = (0, eD.d)(), KD = (0, wD.i)(), HD = tD.getPlayerRanks().includes(TD.f.rank), rD = (0, kD.useRef)(HD), [BD, JD] = (0, kD.useState)(uD.subscriptionsSold), RD = KD && (0, uD.subscriptionsSold)() && BD, XD = null !== (ED = cD.noteKey) && void 0 !== ED ? ED : KD ? function(D … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L52-L53` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L52-L53) · [Before (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L52-L53)

```diff
-       }(am) : null, Em = dm && (0, gm.d)(nm.g.id, Date.now()), Bm = (0, Jm.j)(Em && wm), pm = (0, Jm.f)(dm), lm = function(mm, xm) {
-         return null === xm ? `rankBenefitPopup:${mm}` : `rankBenefitPopup:${mm}:${xm}`
+       }(cD) : null, oD = KD && (0, vD.d)(TD.f.id, Date.now()), LD = (0, WD.l)(oD && RD), xD = (0, WD.i)(KD), iD = function(DD, ED) {
+         return null === ED ? `rankBenefitPopup:${DD}` : `rankBenefitPopup:${DD}:${ED}`
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L57-L58` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L57-L58) · [Before (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L57-L58)

```diff
-         const mm = Ym.i.id;
-         (0, Sm.d)(bm, {
+         const DD = nD.k.id;
+         (0, ND.e)(CD, {
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L61)

```diff
-             (0, km.v)(am.benefit, lm), (0, em.e)(mm, xm)
+             (0, AD.t)(cD.benefit, iD), (0, yD.h)(DD, ED)
```

#### 10. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L68) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L68)

```diff
-             xm === cm.h.rankTierNotSold && (0, om.e)(mm)
+             ED === sD.h.rankTierNotSold && (0, PD.c)(DD)
```

#### 11. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L74) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L74)

```diff
-       }), [sm, bm]), (0, Gm.jsxs)(Vm.j, {
+       }), [HD, CD]), (0, QD.jsxs)(FD.k, {
```

#### 12. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L77)

```diff
-         subtitle: dm ? am.textKey : null !== (Qm = am.textKeyNoPurchase) && void 0 !== Qm ? Qm : am.textKey,
+         subtitle: KD ? cD.textKey : null !== (aD = cD.textKeyNoPurchase) && void 0 !== aD ? aD : cD.textKey,
```

#### 13. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L95) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L95)

```diff
-             bm(), (0, km.v)(am.benefit, lm)
+             CD(), (0, AD.t)(cD.benefit, iD)
```

#### 14. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L99) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L99)

```diff
-         children: [(0, Gm.jsx)(Zm.c, {
+         children: [(0, QD.jsx)(MD.e, {
```

#### 15. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L122-L124` → after: `L122-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L122-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L122-L124) · [Before (L122-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L122-L124)

```diff
-             children: (0, Gm.jsx)(Jm.b, {
-               days: Ym.i.product.days,
-               price: Ym.i.price,
+             children: (0, QD.jsx)(WD.e, {
+               days: nD.k.product.days,
+               price: nD.k.price,
```

#### 16. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L129) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L129)

```diff
-             children: (0, Gm.jsxs)(um.g, {
+             children: (0, QD.jsxs)(VD.i, {
```

#### 17. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L143) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L143)

```diff
-                   days: Ym.i.product.days
+                   days: nD.k.product.days
```

#### 18. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L147-L148` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L147-L148) · [Before (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L147-L148)

```diff
-                 children: ["\xb7", (0, Gm.jsx)(Dm.j, {
-                   amount: Ym.i.price
+                 children: ["\xb7", (0, QD.jsx)(jD.f, {
+                   amount: nD.k.price
```

#### 19. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L168) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L168)

```diff
-       }(mm, fm, Am.b);
+       }(DD, rD, wD.e);
```

#### 20. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L171) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L171)

```diff
-         dm.b.addMessage({
+         KD.d.addMessage({
```

#### 21. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L174) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L174)

```diff
-         const Qm = null !== (xm = rm.d.get("middleTextLower")) && void 0 !== xm ? xm : "";
+         const aD = null !== (ED = tD.e.get("middleTextLower")) && void 0 !== ED ? ED : "";
```

#### 22. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L176)

```diff
-         null !== sm && (clearTimeout(sm.timer), Qm === sm.line && (am = sm.replaced)), rm.d.apply({
+         null !== HD && (clearTimeout(HD.timer), aD === HD.line && (cD = HD.replaced)), tD.e.apply({
```

#### 23. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L180) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L180)

```diff
-           sm = null, rm.d.get("middleTextLower") === mm && rm.d.apply({
+           HD = null, tD.e.get("middleTextLower") === DD && tD.e.apply({
```

#### 24. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L208) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L208)

```diff
-   14155: (mm, xm, Qm) => {
+   14303: (DD, ED, aD) => {
```

#### 25. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L210) · [Before (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L210)

```diff
-       d: () => Km
+       e: () => ID
```

#### 26. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L212-L217` → after: `L212-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L212-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L212-L217) · [Before (L212-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L212-L217)

```diff
-     var am = Qm(1969),
-       Xm = Qm(1582),
-       Om = Qm(1805),
-       nm = Qm(5522),
-       gm = Qm(5597),
-       Ym = Qm(5803);
+     var cD = aD(2040),
+       mD = aD(1645),
+       kD = aD(1870),
+       TD = aD(5435),
+       vD = aD(5518),
+       nD = aD(5748);
```

#### 27. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L221) · [Before (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L221)

```diff
-       cm ? mm() : ((0, Xm.D)(xm.pointerKey), mm(), async function(mm) {
+       sD ? DD() : ((0, mD.v)(ED.pointerKey), DD(), async function(DD) {
```

#### 28. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L233) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L233)

```diff
-           const mm = await (0, gm.l)(xm, null, Qm, Km);
+           const DD = await (0, vD.g)(ED, null, aD, ID);
```

#### 29. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L244) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L244)

```diff
-           }), (0, Ym.c)(xm)
+           }), (0, nD.e)(ED)
```

#### 30. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/269.js#L246) · [Before (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/269.js#L246)

```diff
-           cm = !1, (0, Xm.B)(em)
+           sD = !1, (0, mD.s)(yD)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L4)

```diff
-   66542: (mm, xm, Qm) => {
+   67006: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L9)

```diff
-     var am = Qm(1349),
+     var cD = aD(1399),
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L11-L27` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L11-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L11-L27) · [Before (L11-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L11-L27)

```diff
-       Om = Qm(2052),
-       nm = Qm(4953),
-       gm = Qm(4121),
-       Ym = Qm(1969),
-       cm = Qm(5811),
-       Km = Qm(1469),
-       ym = Qm(1805),
-       em = Qm(1835),
-       Fm = Qm(4998),
-       bm = Qm(1934),
-       Vm = Qm(1394),
-       Dm = Qm(5851),
-       um = Qm(4073),
-       Pm = Qm(14155),
-       tm = Qm(4068),
-       Jm = Qm(5842),
- ... (1 more removed lines; see GitHub link above)
+       kD = aD(2132),
+       TD = aD(4849),
+       vD = aD(4111),
+       nD = aD(2040),
+       sD = aD(5756),
+       ID = aD(1522),
+       uD = aD(1870),
+       yD = aD(1911),
+       SD = aD(4904),
+       CD = aD(2012),
+       FD = aD(1454),
+       jD = aD(5793),
+       VD = aD(4072),
+       eD = aD(14303),
+       bD = aD(4070),
+       WD = aD(5785),
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L38)

```diff
-       } = (0, Km.A)(), {
+       } = (0, ID.H)(), {
```

#### 5. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L40) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L40)

```diff
-       } = (0, Vm.d)(), om = Om.e[am], Sm = null !== (xm = null === (Qm = (0, nm.g)((0, nm.d)(am))) || void 0 === Qm ? void 0 : Qm.price) && void 0 !== xm ? xm : null, Tm = (0, gm.r)(am, km.getOwnedCosmeticPacks()), rm = (0, um.i)(am);
+       } = (0, FD.d)(), PD = kD.b[cD], ND = null !== (ED = null === (aD = (0, TD.i)((0, TD.c)(cD))) || void 0 === aD ? void 0 : aD.price) && void 0 !== ED ? ED : null, GD = (0, vD.w)(cD, AD.getOwnedCosmeticPacks()), tD = (0, VD.k)(cD);
```

#### 6. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L42-L43` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L42-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L42-L43) · [Before (L42-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L42-L43)

```diff
-         className: Xm()("LobbyPromo", `LobbyPromo-${om.tier}`),
-         children: [(0, Am.jsx)(bm.h, {
+         className: mD()("LobbyPromo", `LobbyPromo-${PD.tier}`),
+         children: [(0, wD.jsx)(CD.l, {
```

#### 7. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L58)

```diff
-           children: [(0, Am.jsx)(Jm.c, {
+           children: [(0, wD.jsx)(WD.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L64)

```diff
-           }), (0, Am.jsx)(Dm.h, {
+           }), (0, wD.jsx)(jD.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L70` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L70) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L70)

```diff
-             children: [(0, Am.jsx)(em.d, {
+             children: [(0, wD.jsx)(yD.e, {
```

#### 10. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L75)

```diff
-             children: (0, Am.jsxs)(bm.l, {
+             children: (0, wD.jsxs)(CD.m, {
```

#### 11. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L82-L83` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L82-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L82-L83) · [Before (L82-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L82-L83)

```diff
-                 }), (0, Pm.d)(ym, {
-                   productId: (0, nm.d)(am),
+                 }), (0, eD.e)(uD, {
+                   productId: (0, TD.c)(cD),
```

#### 12. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L85) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L85)

```diff
-                     (0, tm.t)({
+                     (0, bD.s)({
```

#### 13. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L90) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L90)

```diff
-                     }), (0, cm.e)(mm, xm)
+                     }), (0, sD.h)(DD, ED)
```

#### 14. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L93) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L93)

```diff
-                   doneValue: `self:${am}`,
+                   doneValue: `self:${cD}`,
```

#### 15. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L101)

```diff
-               }), (0, Am.jsx)(Fm.j, {
+               }), (0, wD.jsx)(SD.f, {
```

#### 16. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L135) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L135)

```diff
-   14155: (mm, xm, Qm) => {
+   14303: (DD, ED, aD) => {
```

#### 17. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L137) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L137)

```diff
-       d: () => Km
+       e: () => ID
```

#### 18. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L139-L144` → after: `L139-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L139-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L139-L144) · [Before (L139-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L139-L144)

```diff
-     var am = Qm(1969),
-       Xm = Qm(1582),
-       Om = Qm(1805),
-       nm = Qm(5522),
-       gm = Qm(5597),
-       Ym = Qm(5803);
+     var cD = aD(2040),
+       mD = aD(1645),
+       kD = aD(1870),
+       TD = aD(5435),
+       vD = aD(5518),
+       nD = aD(5748);
```

#### 19. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L148) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L148)

```diff
-       cm ? mm() : ((0, Xm.D)(xm.pointerKey), mm(), async function(mm) {
+       sD ? DD() : ((0, mD.v)(ED.pointerKey), DD(), async function(DD) {
```

#### 20. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L160) · [Before (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L160)

```diff
-           const mm = await (0, gm.l)(xm, null, Qm, Km);
+           const DD = await (0, vD.g)(ED, null, aD, ID);
```

#### 21. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L171) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L171)

```diff
-           }), (0, Ym.c)(xm)
+           }), (0, nD.e)(ED)
```

#### 22. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/270.js#L173) · [Before (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/270.js#L173)

```diff
-           cm = !1, (0, Xm.B)(em)
+           sD = !1, (0, mD.s)(yD)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L4-L7) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L4-L7)

```diff
-   42728: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Ym,
-       d: () => Vm,
+   43089: (DD, ED, aD) => {
+     aD.d(ED, {
+       e: () => nD,
+       f: () => FD,
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L10-L15` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L10-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L10-L15) · [Before (L10-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L10-L15)

```diff
-       m: () => ym,
-       n: () => bm,
-       p: () => nm,
-       t: () => Fm
-     });
-     var am = Qm(1557);
+       k: () => uD,
+       o: () => CD,
+       r: () => TD,
+       s: () => SD
+     });
+     var cD = aD(1618);
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L58-L64` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L58-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L58-L64) · [Before (L58-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L58-L64)

```diff
-       return Xm || (0, am.g)(mm)
-     }
-   },
-   42654: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Xm,
-       c: () => Om
+       return mD || (0, cD.h)(DD)
+     }
+   },
+   43025: (DD, ED, aD) => {
+     aD.d(ED, {
+       c: () => mD,
+       f: () => kD
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L81-L89` → after: `L81-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L81-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L81-L89) · [Before (L81-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L81-L89)

```diff
-   42900: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => tm,
-       e: () => Pm,
-       h: () => Dm,
-       k: () => um
-     });
-     var am = Qm(42906),
-       Xm = Qm(42914);
+   43250: (DD, ED, aD) => {
+     aD.d(ED, {
+       c: () => bD,
+       g: () => eD,
+       k: () => jD,
+       o: () => VD
+     });
+     var cD = aD(43256),
+       mD = aD(43265);
```

#### 5. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L93-L99` → after: `L93-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L93-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L93-L99) · [Before (L93-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L93-L99)

```diff
-     var Ym = Qm(14159),
-       cm = Qm(42916),
-       Km = Qm(5275),
-       ym = Qm(2695),
-       em = Qm(1747),
-       Fm = Qm(42654),
-       bm = Qm(23);
+     var nD = aD(14312),
+       sD = aD(43267),
+       ID = aD(5191),
+       uD = aD(2772),
+       yD = aD(1815),
+       SD = aD(43025),
+       CD = aD(28);
```

#### 6. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L112) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L112)

```diff
-       return "refetchCode" === mm || mm === am.e || mm === am.b || "devDownloadJson" === mm || mm.startsWith("Plugin")
+       return "refetchCode" === DD || DD === cD.e || DD === cD.d || "devDownloadJson" === DD || DD.startsWith("Plugin")
```

#### 7. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L118) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L118)

```diff
-           if (mm !== am.b)
+           if (DD !== cD.d)
```

#### 8. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L121-L122` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L121-L122) · [Before (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L121-L122)

```diff
-                 if (mm !== Xm.d && mm !== Xm.g && mm !== Xm.c)
-                   if (mm !== cm.e)
+                 if (DD !== mD.d && DD !== mD.g && DD !== mD.b)
+                   if (DD !== sD.g)
```

#### 9. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L127) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L127)

```diff
-                         return (0, Fm.b)((() => {
+                         return (0, SD.c)((() => {
```

#### 10. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L129) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L129)

```diff
-                         })), void Promise.all([Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(177)]).then((() => Qm(55472))).then((mm => {
+                         })), void Promise.all([aD.e(105), aD.e(104), aD.e(106), aD.e(101), aD.e(177)]).then((() => aD(55894))).then((DD => {
```

#### 11. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L135) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L135)

```diff
-                           console.error(`Game message ${mm} failed`, Qm);
+                           console.error(`Game message ${DD} failed`, aD);
```

#### 12. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L138)

```diff
-                             XY: Xm.cpPromptId,
+                             lv: mD.cpPromptId,
```

#### 13. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L140) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L140)

```diff
-                             OY: 0
+                             hv: 0
```

#### 14. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L144` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L144) · [Before (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L144)

```diff
-                       if (mm !== Ym.g) Promise.all([Qm.e(156), Qm.e(149), Qm.e(147)]).then((() => Qm(55474))).then((Qm => {
+                       if (DD !== nD.f) Promise.all([aD.e(156), aD.e(149), aD.e(147)]).then((() => aD(55901))).then((aD => {
```

#### 15. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L150) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L150)

```diff
-                         console.error(`Game message ${mm} failed`, xm)
+                         console.error(`Game message ${DD} failed`, ED)
```

#### 16. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L155) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L155)

```diff
-                         Qm.e(269).then((() => Qm(14153))).then((mm => {
+                         aD.e(269).then((() => aD(14299))).then((DD => {
```

#### 17. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L161) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L161)

```diff
-                           console.error(`Game message ${mm} failed`, xm)
+                           console.error(`Game message ${DD} failed`, ED)
```

#### 18. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L177)

```diff
-                         return xm.length > 0 ? xm : null
+                         return ED.length > 0 ? ED : null
```

#### 19. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L180) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L180)

```diff
-                       Qm.e(373).then((() => Qm(55466))).then((mm => {
+                       aD.e(373).then((() => aD(55886))).then((DD => {
```

#### 20. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L186) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L186)

```diff
-                         console.error(`Game message ${mm} failed`, xm)
+                         console.error(`Game message ${DD} failed`, ED)
```

#### 21. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L189) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L189)

```diff
-       else(0, Km.d)() && Promise.all([Qm.e(321), Qm.e(316), Qm.e(298)]).then((() => Qm(44834))).then((mm => {
+       else(0, ID.d)() && Promise.all([aD.e(321), aD.e(316), aD.e(298)]).then((() => aD(45266))).then((DD => {
```

#### 22. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L197) · [Before (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L197)

```diff
-       else Qm.e(372).then((() => Qm(55457))).then((Qm => {
+       else aD.e(372).then((() => aD(55881))).then((aD => {
```

#### 23. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L203) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L203)

```diff
-         console.error(`Game message ${mm} failed`, xm)
+         console.error(`Game message ${DD} failed`, ED)
```

#### 24. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L205-L214` → after: `L205-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L205-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L205-L214) · [Before (L205-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L205-L214)

```diff
-       else bm.k.LK("showPetUi", xm);
-       else bm.k.LK("WorldLinkedSchematic", xm);
-       else bm.k.LK("codeBlockRun", xm);
-       else bm.k.LK("worldCodeCallbackActivity", xm);
-       else bm.k.LK("refetchCode")
-     }
-   },
-   42914: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => nm,
+       else CD.l.Ou("showPetUi", ED);
+       else CD.l.Ou("WorldLinkedSchematic", ED);
+       else CD.l.Ou("codeBlockRun", ED);
+       else CD.l.Ou("worldCodeCallbackActivity", ED);
+       else CD.l.Ou("refetchCode")
+     }
+   },
+   43265: (DD, ED, aD) => {
+     aD.d(ED, {
+       b: () => TD,
```

#### 25. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L217-L220` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L217-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L217-L220) · [Before (L217-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L217-L220)

```diff
-       h: () => gm,
-       i: () => Ym
-     });
-     var am = Qm(729);
+       j: () => vD,
+       n: () => nD
+     });
+     var cD = aD(727);
```

#### 26. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L229) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L229)

```diff
-       return (0, am.x)(xm) ? {
+       return (0, cD.B)(ED) ? {
```

#### 27. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L234-L238` → after: `L234-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L234-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L234-L238) · [Before (L234-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L234-L238)

```diff
-   42916: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Xm,
-       e: () => am,
-       h: () => gm
+   43267: (DD, ED, aD) => {
+     aD.d(ED, {
+       c: () => mD,
+       g: () => cD,
+       k: () => vD
```

#### 28. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L249-L252` → after: `L249-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L249-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L249-L252) · [Before (L249-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L249-L252)

```diff
-       return nm(mm) && Om.includes(mm.achKind) ? mm : (console.warn("Ignored a malformed achievements message"), null)
-     }
-   },
-   14159: (mm, xm, Qm) => {
+       return TD(DD) && kD.includes(DD.achKind) ? DD : (console.warn("Ignored a malformed achievements message"), null)
+     }
+   },
+   14312: (DD, ED, aD) => {
```

#### 29. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L256) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L256)

```diff
-       g: () => am
+       f: () => cD
```

#### 30. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L308) · [Before (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L308)

```diff
-   42906: (mm, xm, Qm) => {
+   43256: (DD, ED, aD) => {
```

#### 31. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L313` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L313) · [Before (L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L313)

```diff
-       b: () => Ym,
+       d: () => nD,
```

#### 32. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L315) · [Before (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L315)

```diff
-       h: () => Om,
+       g: () => kD,
```

#### 33. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/271.js#L318) · [Before (L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/271.js#L318)

```diff
-       p: () => Xm
+       q: () => mD
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (691 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L4)

```diff
-   42701: (mm, xm, Qm) => {
+   43059: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L8-L9)

```diff
-     var am = Qm(54),
-       Xm = Qm(1349),
+     var cD = aD(70),
+       mD = aD(1399),
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L11-L28` → after: `L11-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L11-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L11-L28) · [Before (L11-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L11-L28)

```diff
-       nm = Qm(3944),
-       gm = Qm(23),
-       Ym = Qm(3284),
-       cm = Qm(3364),
-       Km = Qm(2759),
-       ym = Qm(16),
-       em = Qm(2653),
-       Fm = Qm(42703),
-       bm = Qm(3400),
-       Vm = Qm(3947),
-       Dm = Qm(3836),
-       um = Qm(3782),
-       Pm = Qm(3780),
-       tm = Qm(3858),
-       Jm = Qm(42708),
-       Am = Qm(3256),
- ... (2 more removed lines; see GitHub link above)
+       TD = aD(3972),
+       vD = aD(28),
+       nD = aD(3320),
+       sD = aD(3386),
+       ID = aD(2816),
+       uD = aD(25),
+       yD = aD(2729),
+       SD = aD(43068),
+       CD = aD(3407),
+       FD = aD(3979),
+       jD = aD(3861),
+       VD = aD(3794),
+       eD = aD(3788),
+       bD = aD(3882),
+       WD = aD(43073),
+       wD = aD(3295),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L31-L32` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L31-L32) · [Before (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L31-L32)

```diff
-     Qm(42732);
-     var Tm = Qm(1375);
+     aD(43092);
+     var GD = aD(1435);
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L36)

```diff
-         const am = "string" === typeof(xm = mm[Qm]) ? xm : "str" in xm && "string" === typeof xm.str ? xm.str : "";
+         const cD = "string" === typeof(ED = DD[aD]) ? ED : "str" in ED && "string" === typeof ED.str ? ED.str : "";
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L52)

```diff
-           if (xm) return (0, km.m)((() => {
+           if (ED) return (0, AD.k)((() => {
```

#### 7. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L61-L62` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L61-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L61-L62) · [Before (L61-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L61-L62)

```diff
-         const ym = Km > 0 ? mm[Km - 1].receivedAt + om : 1 / 0,
-           em = Math.min(ym, Ym ? Qm + Sm : 1 / 0);
+         const uD = ID > 0 ? DD[ID - 1].receivedAt + PD : 1 / 0,
+           yD = Math.min(uD, nD ? aD + ND : 1 / 0);
```

#### 8. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L71)

```diff
-         }), [xm, em, Om]), xm ? Km : void 0
+         }), [ED, yD, kD]), ED ? ID : void 0
```

#### 9. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L89) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L89)

```diff
-         [Sm] = (0, am.useState)(Am.p),
+         [ND] = (0, cD.useState)(wD.n),
```

#### 10. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L94) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L94)

```diff
-       } = Qm, Gm = null === sm || void 0 === sm ? void 0 : sm.id, fm = null !== (xm = null === sm || void 0 === sm ? void 0 : sm.name) && void 0 !== xm ? xm : void 0, hm = (0, Km.e)(fm), Um = null !== sm && void 0 !== sm && sm.profileEffect ? bm.c[sm.profileEffect] : void 0, Nm = … [truncated]
+       } = aD, QD = null === HD || void 0 === HD ? void 0 : HD.id, rD = null !== (ED = null === HD || void 0 === HD ? void 0 : HD.name) && void 0 !== ED ? ED : void 0, qD = (0, ID.e)(rD), BD = null !== HD && void 0 !== HD && HD.profileEffect ? CD.h[HD.profileEffect] : void 0, JD = … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L96) · [Before (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L96)

```diff
-       } = Qm, Im = (0, Zm.h)("hiddenPlayerNames", (mm => (0, Vm.l)(Nm, fm, mm))), Em = null === Qm.serverChatMsgId || null === sm ? null : {
+       } = aD, XD = (0, MD.h)("hiddenPlayerNames", (DD => (0, FD.j)(JD, rD, DD))), oD = null === aD.serverChatMsgId || null === HD ? null : {
```

#### 12. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L101)

```diff
-       }, Bm = (0, cm.h)(Nm && null !== fm && void 0 !== fm ? fm : null), pm = (0, Pm.j)(om);
+       }, LD = (0, sD.h)(JD && null !== rD && void 0 !== rD ? rD : null), xD = (0, eD.j)(PD);
```

#### 13. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L103) · [Before (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L103)

```diff
-         Pm.c.closeIfOwner(om)
+         eD.b.closeIfOwner(PD)
```

#### 14. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L111) · [Before (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L111)

```diff
-           gm.k.LK("OpenReportMenu", {
+           vD.l.Ou("OpenReportMenu", {
```

#### 15. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L114)

```diff
-             DK: Em,
+             eu: oD,
```

#### 16. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L122) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L122)

```diff
-           gm.k.LK("OpenReportMenu", {
+           vD.l.Ou("OpenReportMenu", {
```

#### 17. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L125-L126` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L125-L126) · [Before (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L125-L126)

```diff
-             DK: {
-               text: (0, nm.d)(Qm.content),
+             eu: {
+               text: (0, TD.e)(aD.content),
```

#### 18. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L133)

```diff
-       const im = Nm && void 0 !== fm ? (0, tm.e)(Bm, fm, Em) : [];
+       const fD = JD && void 0 !== rD ? (0, bD.d)(LD, rD, oD) : [];
```

#### 19. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L143-L144` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L143-L144) · [Before (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L143-L144)

```diff
-           (0, Dm.d)(om, mm, {
-             ...(0, Vm.i)(Gm, fm),
+           (0, jD.c)(PD, DD, {
+             ...(0, FD.h)(QD, rD),
```

#### 20. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L150) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L150)

```diff
-           }, ym.e.get("isTouchScreen"))
+           }, uD.d.get("isTouchScreen"))
```

#### 21. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L153) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L153)

```diff
-           (0, um.d)(mm, (() => (0, Vm.i)(Gm, fm).playerSocialPreview))
+           (0, VD.c)(DD, (() => (0, FD.h)(QD, rD).playerSocialPreview))
```

#### 22. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L159) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L159)

```diff
-         }), (Nm || null !== wm) && !pm && (0, Tm.jsx)(Fm.b, {
+         }), (JD || null !== RD) && !xD && (0, GD.jsx)(SD.e, {
```

#### 23. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L177)

```diff
-               (0, Ym.i)(fm, "chat")
+               (0, nD.h)(rD, "chat")
```

#### 24. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L185) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L185)

```diff
-         }), (0, Tm.jsx)(em.b, {
+         }), (0, GD.jsx)(yD.c, {
```

#### 25. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L187) · [Before (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L187)

```diff
-           friendBadgeFor: hm ? fm : void 0
+           friendBadgeFor: qD ? rD : void 0
```

#### 26. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L192` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L192) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L192)

```diff
-   42896: (mm, xm, Qm) => {
+   43242: (DD, ED, aD) => {
```

#### 27. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L196-L213` → after: `L196-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L196-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L196-L213) · [Before (L196-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L196-L213)

```diff
-     var am = Qm(54),
-       Xm = Qm(5129),
-       Om = Qm(23),
-       nm = Qm(1920),
-       gm = Qm(2695),
-       Ym = Qm(42900),
-       cm = Qm(42925),
-       Km = Qm(2762),
-       ym = Qm(4226),
-       em = Qm(1397),
-       Fm = Qm(1523),
-       bm = Qm(7663),
-       Vm = Qm(5067),
-       Dm = Qm(1934),
-       um = Qm(89),
-       Pm = Qm(2662),
- ... (2 more removed lines; see GitHub link above)
+     var cD = aD(70),
+       mD = aD(5024),
+       kD = aD(28),
+       TD = aD(2e3),
+       vD = aD(2772),
+       nD = aD(43250),
+       sD = aD(43269),
+       ID = aD(2820),
+       uD = aD(4202),
+       yD = aD(1456),
+       SD = aD(1583),
+       CD = aD(7696),
+       FD = aD(4967),
+       jD = aD(2012),
+       VD = aD(104),
+       eD = aD(2740),
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L215) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L215)

```diff
-       Zm = Qm(1469),
+       MD = aD(1522),
```

#### 29. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L217-L227` → after: `L217-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L217-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L217-L227) · [Before (L217-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L217-L227)

```diff
-       om = Qm(729),
-       Sm = Qm(5061),
-       Tm = Qm(42942),
-       rm = Qm(127),
-       dm = Qm(42073),
-       sm = Qm(135),
-       Gm = Qm(1835),
-       fm = Qm(1807),
-       hm = Qm(1805),
-       Um = Qm(3758),
-       Nm = Qm(1375);
+       PD = aD(727),
+       ND = aD(4958),
+       GD = aD(43290),
+       tD = aD(144),
+       KD = aD(42448),
+       HD = aD(148),
+       QD = aD(1911),
+       rD = aD(1877),
+       qD = aD(1870),
+       BD = aD(3769),
+       JD = aD(1435);
```

#### 30. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L233) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L233)

```diff
-       const [Qm, Xm] = (0, am.useState)(null), Om = (0, Km.k)("players"), nm = (0, am.useRef)(xm);
+       const [aD, mD] = (0, cD.useState)(null), kD = (0, ID.j)("players"), TD = (0, cD.useRef)(ED);
```

#### 31. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L240)

```diff
-           const nm = null !== (xm = null === (am = Om.byId[mm.playerId]) || void 0 === am ? void 0 : am.cosmetics) && void 0 !== xm ? xm : {};
+           const TD = null !== (ED = null === (cD = kD.byId[DD.playerId]) || void 0 === cD ? void 0 : cD.cosmetics) && void 0 !== ED ? ED : {};
```

#### 32. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L254) · [Before (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L254)

```diff
-             children: [(0, Nm.jsx)(Um.d, {
+             children: [(0, JD.jsx)(BD.e, {
```

#### 33. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L267-L270` → after: `L267-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L267-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L267-L270) · [Before (L267-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L267-L270)

```diff
-     var Im = Qm(1108),
-       Em = Qm(42927),
-       Bm = Qm(42703),
-       pm = Qm(42948);
+     var XD = aD(1135),
+       oD = aD(43275),
+       LD = aD(43068),
+       xD = aD(43299);
```

#### 34. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L282) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L282)

```diff
-     var im = Qm(42933);
+     var fD = aD(43284);
```

#### 35. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L305) · [Before (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L305)

```diff
-       } = (0, Zm.A)(), Am = null !== (xm = (0, Tm.d)(Qm)) && void 0 !== xm ? xm : om.e, km = Object.keys(Qm), [rm, sm] = (0, am.useState)((() => new Set)), fm = function(mm, xm, Qm) {
+       } = (0, MD.H)(), wD = null !== (ED = (0, GD.c)(aD)) && void 0 !== ED ? ED : PD.g, AD = Object.keys(aD), [tD, HD] = (0, cD.useState)((() => new Set)), rD = function(DD, ED, aD) {
```

#### 36. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L359` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L359) · [Before (L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L359)

```diff
-           return Qm ? xm : mm
+           return aD ? ED : DD
```

#### 37. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L362) · [Before (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L362)

```diff
-       const Um = km.length >= dm.H,
+       const BD = AD.length >= KD.I,
```

#### 38. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L364-L365` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L364-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L364-L365) · [Before (L364-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L364-L365)

```diff
-           if (mm.length > Sm.y) return `Path must be at most ${Sm.y} characters`;
-           if (!(0, Sm.u)(mm)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
+           if (DD.length > ND.t) return `Path must be at most ${ND.t} characters`;
+           if (!(0, ND.q)(DD)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
```

#### 39. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L367-L368` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L367-L368) · [Before (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L367-L368)

```diff
-           const am = !!xm && (0, Tm.h)(xm, mm);
-           if (xm && (0, Tm.l)(xm) && !am) return `Cannot rename ${xm} (only swapping ${om.e} and ${om.g} is allowed)`;
+           const cD = !!ED && (0, GD.d)(ED, DD);
+           if (ED && (0, GD.g)(ED) && !cD) return `Cannot rename ${ED} (only swapping ${PD.g} and ${PD.j} is allowed)`;
```

#### 40. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L370-L371` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L370-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L370-L371) · [Before (L370-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L370-L371)

```diff
-           if ((0, Tm.l)(mm) && !am) {
-             if ((mm === om.e ? om.g : om.e) in Qm) return `World code cannot have both ${om.e} and ${om.g}`
+           if ((0, GD.g)(DD) && !cD) {
+             if ((DD === PD.g ? PD.j : PD.g) in aD) return `World code cannot have both ${PD.g} and ${PD.j}`
```

#### 41. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L380) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L380)

```diff
-             initialValue: void 0 === mm ? void 0 : `${mm}/`,
+             initialValue: void 0 === DD ? void 0 : `${DD}/`,
```

#### 42. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L383) · [Before (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L383)

```diff
-             middleScreenPopupContainerClassName: `FileTreePathPopup ${im.b}`,
+             middleScreenPopupContainerClassName: `FileTreePathPopup ${fD.e}`,
```

#### 43. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L396) · [Before (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L396)

```diff
-             middleScreenPopupContainerClassName: `FileTreePathPopup ${im.b}`,
+             middleScreenPopupContainerClassName: `FileTreePathPopup ${fD.e}`,
```

#### 44. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L410) · [Before (L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L410)

```diff
-             middleScreenPopupContainerClassName: `FileTreePathPopup ${im.b}`,
+             middleScreenPopupContainerClassName: `FileTreePathPopup ${fD.e}`,
```

#### 45. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L414` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L414) · [Before (L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L414)

```diff
-               for (const [xm, Xm] of(0, Tm.p)(km, mm, am)) {
+               for (const [ED, mD] of(0, GD.l)(AD, DD, cD)) {
```

#### 46. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L436) · [Before (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L436)

```diff
-             middleScreenPopupContainerClassName: im.b
+             middleScreenPopupContainerClassName: fD.e
```

#### 47. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L447) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L447)

```diff
-           }), Om && !Um && (0, Nm.jsx)(Dm.t, {
+           }), kD && !BD && (0, JD.jsx)(jD.s, {
```

#### 48. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L452) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L452)

```diff
-             children: (0, Nm.jsx)(Gm.d, {
+             children: (0, JD.jsx)(QD.e, {
```

#### 49. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L476-L478` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L476-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L476-L478) · [Before (L476-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L476-L478)

```diff
-             }, `folder:${xm}`);
-             const am = (0, Tm.l)(xm),
-               nm = om.e in Qm && om.g in Qm,
+             }, `folder:${ED}`);
+             const cD = (0, GD.g)(ED),
+               TD = PD.g in aD && PD.j in aD,
```

#### 50. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L495-L496` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L495-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L495-L496) · [Before (L495-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L495-L496)

```diff
-               children: ["Schematics (", Object.keys(Pm).length, "/", pm.i, ")"]
-             }), Om && (0, Nm.jsx)(Dm.t, {
+               children: ["Schematics (", Object.keys(eD).length, "/", xD.e, ")"]
+             }), kD && (0, JD.jsx)(jD.s, {
```

#### 51. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L498) · [Before (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L498)

```diff
-               disabled: Object.keys(Pm).length >= pm.i,
+               disabled: Object.keys(eD).length >= xD.e,
```

#### 52. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L502) · [Before (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L502)

```diff
-               children: (0, Nm.jsx)(Gm.d, {
+               children: (0, JD.jsx)(QD.e, {
```

#### 53. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L521) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L521)

```diff
-                 am = Object.keys(null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.files) && void 0 !== xm ? xm : {
+                 cD = Object.keys(null !== (ED = null === aD || void 0 === aD ? void 0 : aD.files) && void 0 !== ED ? ED : {
```

#### 54. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L527) · [Before (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L527)

```diff
-                   children: (0, Tm.u)(mm)
+                   children: (0, GD.x)(DD)
```

#### 55. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L543` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L543) · [Before (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L543)

```diff
-           children: (0, Nm.jsx)(Dm.f, {
+           children: (0, JD.jsx)(jD.h, {
```

#### 56. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L617) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L617)

```diff
-           children: [(0, Nm.jsx)(Gm.d, {
+           children: [(0, JD.jsx)(QD.e, {
```

#### 57. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L620) · [Before (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L620)

```diff
-           }), (0, Nm.jsx)(Gm.d, {
+           }), (0, JD.jsx)(QD.e, {
```

#### 58. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L643-L644` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L643-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L643-L644) · [Before (L643-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L643-L644)

```diff
-           "aria-label": `Actions for ${xm}`,
-           children: (0, Nm.jsx)(Gm.d, {
+           "aria-label": `Actions for ${ED}`,
+           children: (0, JD.jsx)(QD.e, {
```

#### 59. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L647) · [Before (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L647)

```diff
-         }), (0, Nm.jsx)(Bm.b, {
+         }), (0, JD.jsx)(LD.e, {
```

#### 60. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L705) · [Before (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L705)

```diff
-       const xm = (0, Tm.d)(mm);
+       const ED = (0, GD.c)(DD);
```

#### 61. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L709-L710` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L709-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L709-L710) · [Before (L709-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L709-L710)

```diff
-       } = await Promise.all([Qm.e(369), Qm.e(370)]).then((() => Qm(55477)));
-       return (0, Em.b)(am(mm))
+       } = await Promise.all([aD.e(369), aD.e(370)]).then((() => aD(55905)));
+       return (0, oD.c)(cD(DD))
```

#### 62. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L712-L714` → after: `L712-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L712-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L712-L714) · [Before (L712-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L712-L714)

```diff
-     var Hm = Qm(42955),
-       mx = Qm(447),
-       xx = Qm(1577);
+     var OD = aD(43307),
+       dD = aD(433),
+       DE = aD(1642);
```

#### 63. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L743-L747` → after: `L743-L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L743-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L743-L747) · [Before (L743-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L743-L747)

```diff
-         Xm = (0, Tm.d)(xm),
-         Om = (0, Tm.d)(am);
-       if (om.e in am && om.g in am) {
-         const mm = null !== Xm && void 0 !== Xm ? Xm : om.g,
-           Qm = mm === om.e ? om.g : om.e;
+         mD = (0, GD.c)(ED),
+         kD = (0, GD.c)(cD);
+       if (PD.g in cD && PD.j in cD) {
+         const DD = null !== mD && void 0 !== mD ? mD : PD.j,
+           aD = DD === PD.g ? PD.j : PD.g;
```

#### 64. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L749` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L749) · [Before (L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L749)

```diff
-         if (!(mm in am)) am[mm] = null !== (nm = xm[mm]) && void 0 !== nm ? nm : "";
+         if (!(DD in cD)) cD[DD] = null !== (TD = ED[DD]) && void 0 !== TD ? TD : "";
```

#### 65. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L753` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L753) · [Before (L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L753)

```diff
-       return Xm && !(Xm in am) ? (Om || (am[Xm] = null !== (gm = xm[Xm]) && void 0 !== gm ? gm : ""), am) : (Om || Xm || (am[om.e] = null !== (Qm = am[om.e]) && void 0 !== Qm ? Qm : "", delete am[om.g]), am)
+       return mD && !(mD in cD) ? (kD || (cD[mD] = null !== (vD = ED[mD]) && void 0 !== vD ? vD : ""), cD) : (kD || mD || (cD[PD.g] = null !== (aD = cD[PD.g]) && void 0 !== aD ? aD : "", delete cD[PD.j]), cD)
```

#### 66. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L757-L759` → after: `L757-L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L757-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L757-L759) · [Before (L757-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L757-L759)

```diff
-       const Qm = (0, Tm.d)(xm),
-         am = om.e in xm && om.g in xm;
-       return mm.filter((mm => !(0, Tm.l)(mm) || (!!am || Qm !== mm)))
+       const aD = (0, GD.c)(ED),
+         cD = PD.g in ED && PD.j in ED;
+       return DD.filter((DD => !(0, GD.g)(DD) || (!!cD || aD !== DD)))
```

#### 67. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L763) · [Before (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L763)

```diff
-         Om = (0, dm.p)(am, (0, Tm.q)(Xm, xm)),
+         kD = (0, KD.n)(cD, (0, GD.m)(mD, ED)),
```

#### 68. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L765` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L765) · [Before (L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L765)

```diff
-         Ym = (0, Sm.z)(nm.docKey);
+         nD = (0, ND.x)(TD.docKey);
```

#### 69. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L769) · [Before (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L769)

```diff
-         if (Qm && (0, Sm.z)(Qm.docKey) === Ym && mm.getActivePath() === xm) {
+         if (aD && (0, ND.x)(aD.docKey) === nD && DD.getActivePath() === ED) {
```

#### 70. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L771-L772` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L771-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L771-L772) · [Before (L771-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L771-L772)

```diff
-           await (0, mx.J)(40)
-         } else await (0, mx.J)(40)
+           await (0, dD.S)(40)
+         } else await (0, dD.S)(40)
```

#### 71. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L776) · [Before (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L776)

```diff
-       } = await Qm.e(366).then((() => Qm(55085))), Km = mm.getCollabSnapshot(), Fm = Km && (0, Sm.z)(Km.docKey) === Ym ? Km : nm;
+       } = await aD.e(366).then((() => aD(55517))), ID = DD.getCollabSnapshot(), SD = ID && (0, ND.x)(ID.docKey) === nD ? ID : TD;
```

#### 72. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L787-L793` → after: `L787-L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L787-L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L787-L793) · [Before (L787-L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L787-L793)

```diff
-           nm = (0, Sm.z)(xm.docKey);
-         Om.length <= Sm.i ? gm.gameBridge.send("sendCodeCollab", {
-           tn: Sm.c.Push,
-           Jn: nm,
-           Zn: xm.version,
-           Tn: Om
-         }) : await (0, em.postJsonWithMetricsCookiesAndJsonResponse)(`${xm.httpConfig.gsUrl}/code/collab-push`, ym.m["collab-push"].toBuffer({
+           TD = (0, ND.x)(ED.docKey);
+         kD.length <= ND.k ? vD.gameBridge.send("sendCodeCollab", {
+           ST: ND.e.Push,
+           CT: TD,
+           FT: ED.version,
+           eT: kD
+         }) : await (0, yD.postJsonWithMetricsCookiesAndJsonResponse)(`${ED.httpConfig.gsUrl}/code/collab-push`, uD.k["collab-push"].toBuffer({
```

#### 73. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L825` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L825) · [Before (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L825)

```diff
-             return (0, dm.p)(am, (0, Tm.q)(Qm, xm)) === am
+             return (0, KD.n)(cD, (0, GD.m)(aD, ED)) === cD
```

#### 74. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L849` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L849) · [Before (L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L849)

```diff
-         const mm = await (0, Hm.r)(this.bridge.getStorageKey());
+         const DD = await (0, OD.x)(this.bridge.getStorageKey());
```

#### 75. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L854` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L854) · [Before (L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L854)

```diff
-         this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, Hm.d)(mm), this.bridge.onUnlinked()
+         this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, OD.e)(DD), this.bridge.onUnlinked()
```

#### 76. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L858-L859` → after: `L858-L859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L858-L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L858-L859) · [Before (L858-L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L858-L859)

```diff
-           xm = await (0, Hm.q)(mm);
-         return !!xm && (!!await (0, Hm.i)(xm, "readwrite") && (this.handle = xm, this.linked = !0, await (0, Hm.x)(mm, xm), await this.scaffoldLocalTypes(xm), !0))
+           ED = await (0, OD.t)(DD);
+         return !!ED && (!!await (0, OD.j)(ED, "readwrite") && (this.handle = ED, this.linked = !0, await (0, OD.F)(DD, ED), await this.scaffoldLocalTypes(ED), !0))
```

#### 77. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L868` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L868) · [Before (L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L868)

```diff
-                 return `${mm.name}:${Object.keys(null!==(xm=null===mm||void 0===mm?void 0:mm.files)&&void 0!==xm?xm:{}).sort().join(",")}`
+                 return `${DD.name}:${Object.keys(null!==(ED=null===DD||void 0===DD?void 0:DD.files)&&void 0!==ED?ED:{}).sort().join(",")}`
```

#### 78. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L873` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L873) · [Before (L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L873)

```diff
-             } = await Promise.all([Qm.e(121), Qm.e(367), Qm.e(374)]).then((() => Qm(55482)));
+             } = await Promise.all([aD.e(121), aD.e(367), aD.e(374)]).then((() => aD(55909)));
```

#### 79. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L905) · [Before (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L905)

```diff
-             for (const [Qm, am] of xm) this.lastSynced[Qm] !== am && (await (0, Hm.G)(mm, Qm, am), this.lastSynced = {
+             for (const [aD, cD] of ED) this.lastSynced[aD] !== cD && (await (0, OD.O)(DD, aD, cD), this.lastSynced = {
```

#### 80. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L923) · [Before (L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L923)

```diff
-             await this.onDiskFilesChanged(await (0, Hm.s)(this.handle))
+             await this.onDiskFilesChanged(await (0, OD.y)(this.handle))
```

#### 81. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L935` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L935) · [Before (L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L935)

```diff
-             if (!await (0, Hm.i)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
+             if (!await (0, OD.j)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
```

#### 82. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L938-L941` → after: `L938-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L938-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L938-L941) · [Before (L938-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L938-L941)

```diff
-               Qm = await (0, Hm.s)(this.handle);
-             for (const mm of Object.keys(xm).filter(pm.e)) {
-               if (Qm[mm] === Hm.l) return void this.bridge.setMessage(`Move ${mm} outside the linked folder before syncing its placeholder.`, "warning");
-               Qm[mm] = pm.r
+               aD = await (0, OD.y)(this.handle);
+             for (const DD of Object.keys(ED).filter(xD.b)) {
+               if (aD[DD] === OD.o) return void this.bridge.setMessage(`Move ${DD} outside the linked folder before syncing its placeholder.`, "warning");
+               aD[DD] = xD.m
```

#### 83. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L944` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L944) · [Before (L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L944)

```diff
-               for (const mm of Object.keys(xm).filter(pm.e)) await (0, Hm.G)(this.handle, mm, pm.r);
+               for (const DD of Object.keys(ED).filter(xD.b)) await (0, OD.O)(this.handle, DD, xD.m);
```

#### 84. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L950) · [Before (L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L950)

```diff
-               return null !== (0, Tm.d)(mm)
+               return null !== (0, GD.c)(DD)
```

#### 85. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L959` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L959) · [Before (L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L959)

```diff
-                 for (const mm of Object.keys(xm).filter(pm.e)) await (0, Hm.G)(this.handle, mm, pm.r);
+                 for (const DD of Object.keys(ED).filter(xD.b)) await (0, OD.O)(this.handle, DD, xD.m);
```

#### 86. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L961` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L961) · [Before (L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L961)

```diff
-                   ...await (0, Hm.s)(this.handle)
+                   ...await (0, OD.y)(this.handle)
```

#### 87. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L963` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L963) · [Before (L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L963)

```diff
-               } else await (0, Hm.K)(this.handle, xm), this.lastSynced = {
+               } else await (0, OD.P)(this.handle, ED), this.lastSynced = {
```

#### 88. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L981` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L981) · [Before (L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L981)

```diff
-               Button: Dm.f,
+               Button: jD.h,
```

#### 89. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L986` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L986) · [Before (L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L986)

```diff
-               Button: Dm.f,
+               Button: jD.h,
```

#### 90. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L991` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L991) · [Before (L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L991)

```diff
-               Button: Dm.f,
+               Button: jD.h,
```

#### 91. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L997` → after: `L997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L997) · [Before (L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L997)

```diff
-               children: [(0, Nm.jsx)(xx.c, {
+               children: [(0, JD.jsx)(DE.e, {
```

#### 92. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1020` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L1020) · [Before (L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L1020)

```diff
-                       children: this.bridge.t(`codeEditor:${Om}`)
+                       children: this.bridge.t(`codeEditor:${kD}`)
```

#### 93. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1023` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L1023) · [Before (L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L1023)

```diff
-                       children: this.bridge.t(`codeEditor:${nm}`)
+                       children: this.bridge.t(`codeEditor:${TD}`)
```

#### 94. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L1034) · [Before (L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L1034)

```diff
-               middleScreenPopupContainerClassName: im.b
+               middleScreenPopupContainerClassName: fD.e
```

#### 95. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1042` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L1042) · [Before (L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L1042)

```diff
-         this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, Hm.y)(this.handle, (mm => {
+         this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, OD.H)(this.handle, (DD => {
```

#### 96. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1061-L1062` → after: `L1061-L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1061-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L1061-L1062) · [Before (L1061-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L1061-L1062)

```diff
-           if ((0, pm.e)(Om) && Qm[Om] === Hm.l) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
-         const am = Object.keys(Qm).filter((mm => (0, pm.e)(mm) && !(mm in xm)));
+           if ((0, xD.b)(kD) && aD[kD] === OD.o) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
+         const cD = Object.keys(aD).filter((DD => (0, xD.b)(DD) && !(DD in ED)));
```

#### 97. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1064` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L1064) · [Before (L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L1064)

```diff
-         for (const Om of Object.keys(xm).filter(pm.e))(Om in Qm || am.length > 0 || !(Om in this.lastSynced)) && (Qm[Om] = pm.r);
+         for (const kD of Object.keys(ED).filter(xD.b))(kD in aD || cD.length > 0 || !(kD in this.lastSynced)) && (aD[kD] = xD.m);
```

#### 98. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1068` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L1068) · [Before (L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L1068)

```diff
-             await this.persistEntryRepair(mm, Qm), Qm = Xx(await (0, Hm.s)(this.handle), this.lastSynced)
+             await this.persistEntryRepair(DD, aD), aD = cE(await (0, OD.y)(this.handle), this.lastSynced)
```

#### 99. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1078` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L1078) · [Before (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L1078)

```diff
-               for (const Qm of [...mm.creates, ...mm.updates, ...mm.deletes])(0, pm.e)(Qm) || (Qm in xm ? this.lastLobbySeen[Qm] = xm[Qm] : delete this.lastLobbySeen[Qm]);
+               for (const aD of [...DD.creates, ...DD.updates, ...DD.deletes])(0, xD.b)(aD) || (aD in ED ? this.lastLobbySeen[aD] = ED[aD] : delete this.lastLobbySeen[aD]);
```

#### 100. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1091-L1092` → after: `L1091-L1092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1091-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L1091-L1092) · [Before (L1091-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L1091-L1092)

```diff
-           for (const Qm of Object.keys(mm)) Qm in xm || await (0, Hm.u)(this.handle, Qm);
-           for (const [Qm, am] of Object.entries(xm)) mm[Qm] !== am && await (0, Hm.G)(this.handle, Qm, am)
+           for (const aD of Object.keys(DD)) aD in ED || await (0, OD.B)(this.handle, aD);
+           for (const [aD, cD] of Object.entries(ED)) DD[aD] !== cD && await (0, OD.O)(this.handle, aD, cD)
```

#### 101. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1107` → after: `L1107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L1107) · [Before (L1107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L1107)

```diff
-               if (xm in mm) await (0, Hm.G)(this.handle, xm, mm[xm]), this.lastSynced = {
+               if (ED in DD) await (0, OD.O)(this.handle, ED, DD[ED]), this.lastSynced = {
```

#### 102. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1115` → after: `L1115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L1115) · [Before (L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L1115)

```diff
-                 await (0, Hm.u)(this.handle, xm);
+                 await (0, OD.B)(this.handle, ED);
```

#### 103. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1135-L1136` → after: `L1135-L1136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1135-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L1135-L1136) · [Before (L1135-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L1135-L1136)

```diff
-           const Qm = (0, Tm.d)(mm),
-             am = (0, Tm.d)(xm);
+           const aD = (0, GD.c)(DD),
+             cD = (0, GD.c)(ED);
```

#### 104. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR1151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/272.js#L1151) · [Before (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/272.js#L1151)

```diff
-         for (const cm of Xm.creates)(0, pm.e)(cm) || (this.bridge.createFile(cm, {
+         for (const sD of mD.creates)(0, xD.b)(sD) || (this.bridge.createFile(sD, {
```
