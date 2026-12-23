# Changed — Bundle Modifications Report (Part 025 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `25 / 199` (**319** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 19. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L677-L683` → after: `L389-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L389-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L389-L399) · [Before (L677-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L677-L683)

```diff
-     async function pI(II, LI, eI, AI, XI) {
-       !0 === await yI.NotificationProvider.showPromptPopup({
-         icon: LI,
-         title: eI,
-         confirmText: AI,
-         cancelText: II("general:cancel")
-       }).getResult() && (0, vI.navigatePreserveSearch)((0, cI.u)((0, KI.e)(XI), "manage"))
+     async function wV(VV, GV) {
+       let {
+         fromStart: FV
+       } = GV;
+       await OV({
+         bytes: VV.bytes,
+         source: FV ? {
+           ...VV.source,
+           fromStart: FV
+         } : VV.source
+       }), kV.gameBridge.send("setReplayPlaying", !0)
```

#### 20. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L686-L690` → after: `L402-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L402-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L402-L408) · [Before (L686-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L686-L690)

```diff
-       try {
-         return await uI.b.getGame(await TI.userContextManager.getCurrentUserContext(), II, !0)
-       } catch (LI) {
-         return (0, uI.c)(LI) || console.error(`Failed to get game ${II}`, LI), null
-       }
+       await OV(VV);
+       const {
+         fromStart: GV,
+         followEntityId: FV,
+         matchKey: iV
+       } = VV.source;
+       !0 !== GV && null === (null !== FV && void 0 !== FV ? FV : null) && void 0 === iV || kV.gameBridge.send("setReplayPlaying", !0)
```

#### 21. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L692-L700` → after: `L410-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L410-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L410-L415) · [Before (L692-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L692-L700)

```diff
- 
-     function dI(II, LI, eI) {
-       yI.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: LI,
-         subtitle: eI,
-         confirmText: II("general:ok"),
-         cancelText: ""
-       })
+     async function OV(VV) {
+       let {
+         bytes: GV,
+         source: FV
+       } = VV;
+       (0, KV.j)(!0), await (0, yV.g)(GV, FV), !0 === FV.fromStart && kV.gameBridge.send("playReplayFromStart", null)
```

#### 22. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L703` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L418) · [Before (L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L703)

```diff
-   9930: (II, LI, eI) => {
+   10203: (VV, GV, FV) => {
```

#### 23. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L709` → after: `L422-L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L422-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L422-L424) · [Before (L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L709)

```diff
-       i: () => yI
+       i: () => MV,
+       m: () => dV,
+       p: () => XV
```

#### 24. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L711-L716` → after: `L426-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L426-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L426-L431) · [Before (L711-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L711-L716)

```diff
-     var AI = eI(9947),
-       XI = eI(707),
-       aI = eI(1905),
-       KI = eI(131),
-       SI = eI(1374),
-       fI = eI(9938);
+     var kV = FV(10212),
+       iV = FV(453),
+       lV = FV(2019),
+       fV = FV(130),
+       KV = FV(1475),
+       yV = FV(10210);
```

#### 25. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L720` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L435) · [Before (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L720)

```diff
-       return "start" === LI.from ? II : null !== LI.followEntityId && AI.c.test(LI.followEntityId) ? `${II}${GI}~${LI.followEntityId}` : `${II}${GI}`
+       return "start" === GV.from ? VV : null !== GV.followEntityId && kV.d.test(GV.followEntityId) ? `${VV}${IV}~${GV.followEntityId}` : `${VV}${IV}`
```

#### 26. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L727-L728` → after: `L442-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L442-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L442-L443) · [Before (L727-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L727-L728)

```diff
-           eI = LI < 0 ? II : II.slice(0, LI);
-         if (!(0, AI.k)(eI)) return null;
+           FV = GV < 0 ? VV : VV.slice(0, GV);
+         if (!(0, kV.i)(FV)) return null;
```

#### 27. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L740` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L455) · [Before (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L740)

```diff
-             followEntityId: AI.c.test(XI.slice(1)) ? XI.slice(1) : null
+             followEntityId: kV.d.test(iV.slice(1)) ? iV.slice(1) : null
```

#### 28. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L757` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L472) · [Before (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L757)

```diff
-       (0, fI.f)(fI.b.matchDownloading);
+       (0, yV.g)(yV.b.matchDownloading);
```

#### 29. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L760` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L475) · [Before (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L760)

```diff
-           bytes: await aI.b.getMatchReplay(await SI.userContextManager.getCurrentUserContext(), II),
+           bytes: await lV.e.getMatchReplay(await KV.userContextManager.getCurrentUserContext(), VV),
```

#### 30. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L767` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L482) · [Before (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L767)

```diff
-         const II = LI instanceof XI.d && 435 === LI.httpCode && (0, AI.i)(LI.responseBody) ? fI.b.matchNotKept : fI.b.matchDownloadFailed;
+         const VV = GV instanceof iV.e && 435 === GV.httpCode && (0, kV.g)(GV.responseBody) ? yV.b.matchNotKept : yV.b.matchDownloadFailed;
```

#### 31. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L776` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L491) · [Before (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L776)

```diff
-   9938: (II, LI, eI) => {
+   10234: (VV, GV, FV) => {
```

#### 32. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L783-L895` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L497) · [Before (L783-L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L783-L895)

```diff
-     var AI = eI(29);
-     const XI = 1500,
-       aI = 1e3,
-       KI = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
- ... (97 more removed lines; see GitHub link above)
+     let kV = "/";
```

#### 33. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L898-L930` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L500) · [Before (L898-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L898-L930)

```diff
-       return II instanceof Error && SI.has(II.message) ? II.message : void 0
-     }
- 
-     function GI(II) {
-       AI.i.zy("hideBottomMessage", II.text)
-     }
- 
-     function uI(II) {
-       var LI;
-       const eI = null !== (LI = II.timeoutMs) && void 0 !== LI ? LI : "Error" === II.type ? XI : aI;
-       AI.i.zy("showBottomMessage", {
-         message: II.text,
-         timeoutLength: eI,
-         type: II.type
-       })
-     }
- ... (17 more removed lines; see GitHub link above)
+       kV = VV
```

#### 34. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L936-L942` → after: `L506-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L506-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L506-L528) · [Before (L936-L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L936-L942)

```diff
- 
-     function SI() {
-       XI = !0
-     }
- 
-     function fI() {
-       return XI
+     let fV = !1;
+     async function KV(VV, GV) {
+       if (!fV) {
+         fV = !0;
+         try {
+           const [{
+             reloadBloxd: kV
+           }, {
+             NotificationProvider: iV
+           }] = await Promise.all([Promise.resolve().then((() => FV(2423))), Promise.resolve().then((() => FV(1863)))]);
+           if (!VV || !0 === await iV.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               tone: "destructive",
+               cancelText: "Cancel",
+ ... (7 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L945` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L531) · [Before (L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L945)

```diff
-   12913: (II, LI, eI) => {
+   10231: (VV, GV, FV) => {
```

#### 36. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L950-L953` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L534) · [Before (L950-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L950-L953)

```diff
-       g: () => uI,
-       h: () => yI,
-       i: () => HI,
-       k: () => TI
+       i: () => fV
```

#### 37. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L955-L988` → after: `L536-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L536-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L536-L543) · [Before (L955-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L955-L988)

```diff
-     var AI = eI(896),
-       XI = eI(6925);
- 
-     function aI(II) {
-       return KI(II) === AI.e.gameOrPluginOnPlayerAuthRejected.code
-     }
- 
-     function KI(II) {
-       return "object" === typeof II && null !== II ? II.code : void 0
-     }
-     const SI = new Set([AI.e.failedConnectionArgs.code, AI.e.failedConnectionArgs2.code, AI.e.failedConnectionArgs4.code, AI.e.failedConnectionArgs5.code]);
- 
-     function fI(II) {
-       return "refused" === (null === II || void 0 === II ? void 0 : II.at) && SI.has(II.code)
-     }
-     let GI = 0;
- ... (18 more removed lines; see GitHub link above)
+     var kV = FV(2645),
+       iV = FV(1863);
+     async function lV(VV) {
+       return !0 === await iV.NotificationProvider.showPromptPopup({
+         title: VV,
+         confirmText: "general:yes",
+         cancelText: "general:no"
+       }).getResult()
```

#### 38. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L990-L1001` → after: `L545-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L545-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L545-L546) · [Before (L990-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L990-L1001)

```diff
-   },
-   12952: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => KI
-     });
-     var AI = eI(26),
-       XI = eI(1110),
-       aI = eI(121);
- 
-     function KI() {
-       const II = AI.e.get("clientEscMenuOptions");
-       return AI.e.get("isTouchScreen") || (0, aI.isMobile)() ? (0, XI.p)(II) : II.mouseSensitivity
+     async function fV(VV) {
+       return null === kV.gameBridge.latest("connectedGame").websocketUrl || lV(VV)
```

#### 39. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1004` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L549) · [Before (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L1004)

```diff
-   12907: (II, LI, eI) => {
+   10212: (VV, GV, FV) => {
```

#### 40. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1053-L1054` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L553-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L553-L554) · [Before (L1053-L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L1053-L1054)

```diff
-       i: () => XI,
-       k: () => TI
+       g: () => iV,
+       i: () => MV
```

#### 41. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1066` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L566) · [Before (L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L1066)

```diff
-       fI = new RegExp(`^${aI.replace(/\//g,"\\/")}\\d{8}\\/[${SI}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+       yV = new RegExp(`^${lV.replace(/\//g,"\\/")}\\d{8}\\/[${KV}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
```

#### 42. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1073` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/189.js#L573) · [Before (L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/189.js#L1073)

```diff
-     new RegExp(`(${fI.source})|(${yI.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
+     new RegExp(`(${yV.source})|(${XV.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L2)

```diff
- export const ids = [190, 191];
+ export const ids = [190];
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L4-L6)

```diff
-   10034: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => XI
+   13115: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => EG
```

#### 3. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L8` → after: `L8-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L8-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L8-L71) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L8)

```diff
-     var AI = eI(1336);
+     var kV = FV(2054),
+       iV = FV(21),
+       lV = FV(7277),
+       fV = FV(76),
+       KV = FV(1966);
+     var yV = FV(2645),
+       IV = FV(2043),
+       dV = FV(1863),
+       XV = FV(1565),
+       MV = FV(13123),
+       LV = FV(13126),
+       jV = FV(13133),
+       RV = FV(3108),
+       eV = FV(453),
+       gV = FV(1475),
+       YV = FV(1558),
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L12-L13` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L75-L76) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L12-L13)

```diff
-         href: LI,
-         children: eI
+         onApply: GV,
+         onSkip: FV
```

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L15-L23` → after: `L78-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L78-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L78-L101) · [Before (L15-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L15-L23)

```diff
-       return (0, AI.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: LI,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [eI, " ", (0, AI.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
+       const {
+         t: kV
+       } = (0, XV.D)();
+       return NV(), (0, sV.jsx)(HV.k, {
+         icon: "download",
+         title: "customTexturePack:downloadTitle",
+         subtitle: (0, sV.jsxs)("div", {
+           className: "CustomTexturePackDownloaderSubtitleText",
+           children: [kV("customTexturePack:downloadPrompt"), (0, sV.jsx)("div", {
+             className: "CustomTexturePackDownloaderWarningText",
+             children: kV("customTexturePack:authorWarning")
+           }), (0, sV.jsx)("div", {
+             className: "CustomTexturePackDownloaderSecondaryText",
+             children: kV("customTexturePack:existingPackSaved")
+           })]
+         }),
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L47-L58` → after: `L105-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L105-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L105-L121) · [Before (L47-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L47-L58)

```diff
-     function yI() {
-       const {
-         t: II
-       } = (0, AI.C)();
-       return (0, aI.jsxs)(aI.Fragment, {
-         children: [II("aiHelperSafetyCheck:notice"), " ", (0, aI.jsx)(XI.c, {
-           href: GI,
-           children: II("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, aI.jsx)(XI.c, {
-           href: uI,
-           children: II("aiHelperSafetyCheck:privacyPolicy")
-         })]
+     function bV(VV) {
+       let {
+         onRetry: GV,
+         onSkip: FV
+       } = VV;
+       return NV(), (0, sV.jsx)(HV.k, {
+         icon: "face-worried",
+         title: "customTexturePack:errorTitle",
+         subtitle: "customTexturePack:checkFailed",
+         confirm: {
+           text: "general:tryAgain",
+           onClick: GV
+         },
+         cancel: {
+           text: "customTexturePack:skip",
+           onClick: FV
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L63-L71` → after: `L142-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L142-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L142-L175) · [Before (L63-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L63-L71)

```diff
-       const {
-         t: II
-       } = (0, AI.C)();
-       return (0, aI.jsxs)(aI.Fragment, {
-         children: [II("superBotXd:deepSeekNotice"), " ", (0, aI.jsx)(XI.c, {
-           href: KI,
-           children: II("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+       return hV(((VV, GV) => (0, sV.jsx)(zV, {
+         onApply: VV,
+         onSkip: GV
+       })))
+     }
+     QV.failed = (VV, GV) => {
+       return (0, PV.f)(GV) ? Promise.resolve(!1) : hV(((VV, GV) => (0, sV.jsx)(bV, {
+         onRetry: VV,
+         onSkip: GV
+       })), FV);
+       var FV
+     };
+     let VG = {
+       wanted: !1
+     };
+     let GG = null;
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L75-L86` → after: `L190-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L190-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L190-L197) · [Before (L75-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L75-L86)

```diff
-       const {
-         t: II
-       } = (0, AI.C)();
-       return (0, aI.jsxs)(aI.Fragment, {
-         children: [II("aiHelperChatGpt:notice"), " ", (0, aI.jsx)(XI.c, {
-           href: SI,
-           children: II("aiHelperChatGpt:terms")
-         }), " ", (0, aI.jsx)(XI.c, {
-           href: fI,
-           children: II("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+       !(0, AG.h)("portrait_fov_v1") && (0, tG.l)() && ((0, AG.m)("portrait_fov_v1"), (0, qG.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, OG.flushClientAnalyticsEvents)())
+     }
+     var cG = FV(1173);
+ 
+     function pG(VV, GV, FV) {
+       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uV.i)();
+       const iV = (0, uV.h)((0, EV.b)(VV, GV), kV);
+       return void 0 === FV ? iV : (0, EV.n)(iV, FV)
```

#### 9. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L88-L105` → after: `L199-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L199-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L199-L203) · [Before (L88-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L88-L105)

```diff
-   },
-   10024: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => NI
-     });
-     const AI = 36;
-     var XI = eI(73),
-       aI = eI(1438),
-       KI = eI(813),
-       SI = eI(899),
-       fI = eI(1853),
-       GI = eI(1702),
-       uI = eI(26),
-       yI = eI(2225),
-       TI = eI(5570),
-       HI = eI(5577),
- ... (2 more removed lines; see GitHub link above)
+ 
+     function aG() {
+       yV.gameBridge.send("setLookSensitivity", (0, oG.c)())
+     }
+     const BG = 45e3;
```

#### 10. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L108-L223` → after: `L206-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L206-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L206-L211) · [Before (L108-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L108-L223)

```diff
-       let {
-         allowsPersonalizedAds: LI
-       } = II;
-       return (0, cI.jsxs)(cI.Fragment, {
-         children: [(0, cI.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, cI.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, cI.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, cI.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, cI.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, cI.jsxs)("table", {
-           children: [(0, cI.jsxs)("tr", {
- ... (100 more removed lines; see GitHub link above)
+       return RV.d.setupDiscordLobby(VV, "classic").then((() => ({
+         next: "matchmake",
+         discordContext: VV
+       }))).catch((VV => (console.error("Failed to setup discord lobby", VV), {
+         next: "back"
+       })))
```

#### 11. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L227-L585` → after: `L215-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L215-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L215-L226) · [Before (L227-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L227-L585)

```diff
-       let {
-         allowsPersonalizedAds: LI
-       } = II;
-       return (0, cI.jsxs)(cI.Fragment, {
-         children: [(0, cI.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, cI.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, cI.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, cI.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, cI.jsxs)("table", {
-           children: [(0, cI.jsxs)("tr", {
-             children: [(0, cI.jsx)("td", {
-               children: (0, cI.jsx)("p", {
- ... (343 more removed lines; see GitHub link above)
+       switch (VV.next) {
+         case "joinWithContext":
+           return mG(VV.discordContext);
+         case "discordLogin":
+           return {
+             next: "discordLogin"
+           };
+         case "joinByName":
+           return {
+             next: "matchmake"
+           }
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L590-L1091` → after: `L230-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L230-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L230-L232) · [Before (L590-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L590-L1091)

```diff
-       let {
-         allowsPersonalizedAds: LI
-       } = II;
-       const eI = LI ? ", personalized with your consent" : "";
-       return (0, cI.jsxs)(cI.Fragment, {
-         children: [(0, cI.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, cI.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, cI.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, cI.jsxs)("table", {
-           children: [(0, cI.jsxs)("tr", {
-             children: [(0, cI.jsx)("td", {
-               children: (0, cI.jsx)("p", {
-                 children: "Service Provider"
- ... (486 more removed lines; see GitHub link above)
+       if (null === VV || void 0 === VV || !VV.isError()) return !1;
+       const GV = VV.asError();
+       return GV.code === eV.o.REQUEST_TO_MATCHMAKING && !(0, gG.e)(GV.debugResult.error)
```

#### 13. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1531-L1532` → after: `L235-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L235-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L235-L311) · [Before (L1531-L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L1531-L1532)

```diff
-     function CI(II, LI) {
-       return II.replace(/^the /, "").localeCompare(LI.replace(/^the /, ""))
+     function UG(VV) {
+       return !0 === (null === VV || void 0 === VV ? void 0 : VV.isError()) && !0 === VV.asError().debugResult.serverWaitEnded
+     }
+     async function JG(VV, GV, FV, kV) {
+       const fV = (0, jG.J)(GV);
+       async function KV(VV, GV, FV, KV) {
+         if (KV.aborted) return null;
+         null === iV.e.get("gameEntrySource") && (0, iV.j)("directPlayUrl"), (0, nV.loadWasmPlay)().catch((() => {})), iV.e.set({
+           gameState: "findingLobby"
+         }), wV.i.wX("loadingScreenState", "loadingPage:findingLobby");
+         const IV = await gV.userContextManager.getCurrentUserContext();
+         IV.markTrafficCodeWanted(), IV.playerHasRank("admin") || yV.gameBridge.send("setRequestedReview", null), yV.gameBridge.send("setRequestedGame", {
+           gameNameWithVariation: GV,
+           discordContext: VV instanceof ZV.g ? VV.getSerialisableParams() : null
+         });
+         const dV = xV.d.playInputAt();
+ ... (61 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1540-L1564` → after: `L316-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L316-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L316-L341) · [Before (L1540-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L1540-L1564)

```diff
-         countries: II,
-         subdivisions: LI
-       } = function(II) {
-         const LI = [],
-           eI = [];
-         for (const [AI, XI] of Object.entries(zI))
-           if ("bySubdivision" === XI.status) {
-             const LI = Object.entries(dI).filter((LI => {
-               let [eI, XI] = LI;
-               return eI.startsWith(`${AI}-`) && II(XI)
-             })).map((II => {
-               let [, LI] = II;
-               return LI.name
-             }));
-             LI.length > 0 && eI.push({
-               country: XI.name,
- ... (9 more removed lines; see GitHub link above)
+         t: VV
+       } = (0, XV.D)(), GV = (0, IV.useNavigatePreserveSearch)(), FV = (0, kV.o)(), RV = (0, kV.r)(), YV = (0, fV.useRef)({
+         t: VV,
+         navigate: GV
+       });
+       YV.current = {
+         t: VV,
+         navigate: GV
+       };
+       const pV = (0, fV.useRef)("");
+       pV.current = FV.pathname + FV.search;
+       const {
+         gameState: EV,
+         clientEscMenuOptions: ZV
+       } = (0, iV.l)(["gameState", "clientEscMenuOptions"]), vV = (0, fV.useRef)(null), PV = (0, fV.useRef)(!1), HV = (0, fV.useRef)(!1), [NV, zV] = (0, fV.useState)(0);
+       (0, KV.d)(eG.d, (() => {
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1566-L1575` → after: `L343-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L343-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L343-L448) · [Before (L1566-L1575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L1566-L1575)

```diff
-       }((II => {
-         let {
-           status: LI
-         } = II;
-         return "off" === LI
-       }));
-       return (0, cI.jsxs)("ul", {
-         children: [(0, cI.jsxs)("li", {
-           children: ["Countries and territories: ", wI.format(II), "."]
-         }), LI.map((II => {
+       }), []), (0, fV.useEffect)((() => {
+         var VV, GV, kV, fV;
+         const KV = HV.current;
+         HV.current = !1;
+         const {
+           t: XV,
+           navigate: cV
+         } = YV.current, aV = (0, kG.o)(RV, FV.search);
+         if (RV.lobbyName && !new URLSearchParams(FV.search).has("lobby")) return void cV(pG(aV.gameNameWithVariation, aV.lobbyName, aV.review), {
+           replace: !0
+         });
+         let BV = Promise.resolve({
+           next: "matchmake"
+         });
+         const EV = (0, kG.g)(FV.pathname, aV.lobbyName, iV.e.get("discordContext"));
+         if (FV.pathname === kG.c) {
+ ... (90 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1577-L1578` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L450-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L450-L451) · [Before (L1577-L1578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L1577-L1578)

```diff
-             country: LI,
-             names: eI
+             next: GV,
+             discordContext: FV
```

#### 17. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1580-L1583` → after: `L453-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L453-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L453-L611) · [Before (L1580-L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L1580-L1583)

```diff
-           return (0, cI.jsxs)("li", {
-             children: ["In ", LI, ": ", wI.format(eI), "."]
-           }, LI)
-         }))]
+           OG() && (bV.mark("phase_gate"), "matchmake" === GV ? JG(null !== FV && void 0 !== FV ? FV : aV.lobbyName, FV ? "classic" : aV.gameNameWithVariation, aV.directJoinVmUrl, bV).then((VV => {
+             if (null !== VV && OG())
+               if (VV.isError()) {
+                 var GV, FV;
+                 const kV = VV.asError(),
+                   lV = null !== (GV = kV.debugResult.severity) && void 0 !== GV ? GV : "high";
+                 if (wV.i.wX("joinFailed", {
+                     step: null !== (FV = kV.code) && void 0 !== FV ? FV : null,
+                     severity: lV
+                   }), (0, gG.e)(kV.debugResult.error)) return void gG.i.reload();
+                 if (kV.code === eV.o.SHADER_PACK) return void(0, lG.b)(kV.message, cV);
+                 const fV = iV.e.get("gameEntrySource"),
+                   KV = (0, uV.i)(),
+                   IV = kV.code === eV.o.INITIALISE_WEBGL ? (0, DV.c)() : null,
+                   {
+                     error: RV
+ ... (143 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1588-L1620` → after: `L675-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L675-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L675-L699) · [Before (L1588-L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L1588-L1620)

```diff
-       return (0, cI.jsxs)(cI.Fragment, {
-         children: [(0, cI.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, cI.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, cI.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, cI.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, cI.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
-         }), (0, cI.jsx)("p", {
-           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
-         }), (0, cI.jsx)("p", {
-           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
- ... (17 more removed lines; see GitHub link above)
+       return (0, lV.v)(yV.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function wV(VV, GV, FV, kV, iV) {
+       !0 === await XV.NotificationProvider.showPromptPopup({
+         icon: GV,
+         title: FV,
+         confirmText: kV,
+         cancelText: VV("general:cancel")
+       }).getResult() && (0, jV.navigatePreserveSearch)((0, RV.q)((0, fV.c)(iV), "manage"))
+     }
+     async function oV(VV) {
+       try {
+         return await dV.e.getGame(await MV.userContextManager.getCurrentUserContext(), VV, !0)
+       } catch (GV) {
+         return (0, dV.f)(GV) || console.error(`Failed to get game ${VV}`, GV), null
+       }
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1625-L1633` → after: `L724-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L724-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L724-L743) · [Before (L1625-L1633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L1625-L1633)

```diff
-       return (0, cI.jsxs)(cI.Fragment, {
-         children: [(0, cI.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, cI.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, cI.jsx)("p", {
-           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
-         })]
-       })
+       const VV = fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM);
+       return null === VV ? null : (fV.currentUrl.removeSearchParam(fV.MATCH_REPLAY_PARAM), function(VV) {
+         const GV = VV.indexOf(IV),
+           FV = GV < 0 ? VV : VV.slice(0, GV);
+         if (!(0, kV.i)(FV)) return null;
+         if (GV < 0) return {
+           key: FV,
+           start: {
+             from: "start"
+           }
+         };
+         const iV = VV.slice(GV + IV.length);
+         return "" === iV || iV.startsWith("~") ? {
+           key: FV,
+           start: {
+             from: "playOfTheGame",
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1639-L1718` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L747) · [Before (L1639-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L1639-L1718)

```diff
-       return (0, cI.jsxs)(cI.Fragment, {
-         children: [(0, cI.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, cI.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, cI.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, cI.jsxs)("ul", {
-           children: [(0, cI.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, cI.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, cI.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, cI.jsx)("li", {
-             children: "Limit Data Collection: Request that we limit the collection or use of your data."
- ... (64 more removed lines; see GitHub link above)
+       return fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM)
```

#### 21. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1722-L1761` → after: `L751-L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L751-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L751-L773) · [Before (L1722-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L1722-L1761)

```diff
-       let {
-         section: LI
-       } = II;
-       return (0, cI.jsxs)(cI.Fragment, {
-         children: [(0, cI.jsxs)("h3", {
-           children: [LI, " The AI Helper in the Code Editor"]
-         }), (0, cI.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, cI.jsxs)("ul", {
-           children: [(0, cI.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: hI.j,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, cI.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
- ... (24 more removed lines; see GitHub link above)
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
+         }
+       } catch (GV) {
+ ... (7 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1765-L1852` → after: `L898-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L898-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L898-L911) · [Before (L1765-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L1765-L1852)

```diff
-       let {
-         section: LI
-       } = II;
-       return (0, cI.jsxs)(cI.Fragment, {
-         children: [(0, cI.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, cI.jsxs)("table", {
-           children: [(0, cI.jsxs)("tr", {
-             children: [(0, cI.jsx)("td", {
-               children: (0, cI.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, cI.jsx)("td", {
-               children: (0, cI.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (72 more removed lines; see GitHub link above)
+       return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
+     }
+ 
+     function IV(VV) {
+       kV.i.wX("hideBottomMessage", VV.text)
+     }
+ 
+     function dV(VV) {
+       var GV;
+       const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
+       kV.i.wX("showBottomMessage", {
+         message: VV.text,
+         timeoutLength: FV,
+         type: VV.type
```

#### 23. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1857-L2025` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L934) · [Before (L1857-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L1857-L2025)

```diff
-       const {
-         t: II
-       } = (0, aI.C)(), LI = !(0, SI.shouldUseUkPrivacyPolicy)(), eI = HI.c ? "2.7" : "2.5";
-       return (0, cI.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, cI.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: II("homePage:privacyPolicy")
-         }), (0, cI.jsx)("p", {
-           children: (0, cI.jsxs)("em", {
-             children: ["Last updated: ", TI.k.toLocaleDateString()]
-           })
-         }), (0, cI.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, cI.jsx)("h2", {
-           children: "1. Who We Are"
- ... (153 more removed lines; see GitHub link above)
+       return kV
```

#### 24. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2029-L2045` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L938) · [Before (L2029-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L2029-L2045)

```diff
-       const {
-         adMobPrivacyOptionsRequired: II
-       } = (0, uI.n)(["adMobPrivacyOptionsRequired"]);
-       if (!II) return null;
-       return (0, cI.jsx)(fI.f, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await yI.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (II) {
-               console.error("Failed to open AdMob privacy options:", II)
-             }
-           })()
-         },
-         children: WI
- ... (1 more removed lines; see GitHub link above)
+       iV = !0
```

#### 25. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L2049-L2064` → after: `L942-L1045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L942-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/190.js#L942-L1045) · [Before (L2049-L2064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/190.js#L2049-L2064)

```diff
-       return (0, XI.useEffect)((() => {
-         const II = window.location.hash.slice(1);
-         var LI;
-         "" !== II && (null === (LI = document.getElementById(II)) || void 0 === LI || LI.scrollIntoView())
-       }), []), (0, cI.jsxs)(cI.Fragment, {
-         children: [(0, KI.isDiscordClient)() && (0, cI.jsx)(cI.Fragment, {
-           children: (0, cI.jsx)(fI.f, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, GI.p)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, cI.jsx)(MI, {}), (0, cI.jsx)(vI.c, {
-           className: "PrivacyPolicyLinks"
-         }), (0, cI.jsx)(OI, {})]
+       return iV
+     }
+   },
+   13126: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => lV,
+       f: () => yV,
+       i: () => fV,
+       m: () => dV,
+       p: () => XV,
+       t: () => LV,
+       v: () => MV
+     });
+     var kV = FV(948),
+       iV = FV(7126);
+ 
+ ... (88 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/191.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/191.js#L2)

```diff
- export const ids = [191];
+ export const ids = [191, 192];
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/191.js#L4-L27) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/191.js#L4)

```diff
-   10030: (II, LI, eI) => {
+   10303: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => iV
+     });
+     var kV = FV(1444);
+ 
+     function iV(VV) {
+       let {
+         href: GV,
+         children: FV
+       } = VV;
+       return (0, kV.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: GV,
+         target: "_blank",
+         rel: "noreferrer noopener",
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L9` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/191.js#L32-L33) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/191.js#L9)

```diff
-       d: () => KI,
+       c: () => fV,
+       f: () => dV,
```

#### 4. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L11-L13` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/191.js#L35-L36) · [Before (L11-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/191.js#L11-L13)

```diff
-       j: () => GI,
-       l: () => fI,
-       n: () => SI
+       i: () => yV,
+       k: () => KV
```

#### 5. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L15-L17` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/191.js#L38-L40) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/191.js#L15-L17)

```diff
-     var AI = eI(1438),
-       XI = eI(10034),
-       aI = eI(1336);
+     var kV = FV(1565),
+       iV = FV(10303),
+       lV = FV(1444);
```

#### 6. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L27` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/191.js#L50) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/191.js#L27)

```diff
-       } = (0, AI.C)();
+       } = (0, kV.D)();
```

#### 7. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L42` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/191.js#L65) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/191.js#L42)

```diff
-       } = (0, AI.C)();
+       } = (0, kV.D)();
```

#### 8. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L54` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/191.js#L77) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/191.js#L54)

```diff
-       } = (0, AI.C)();
+       } = (0, kV.D)();
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/192.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/192.js#L2)

```diff
- export const ids = [191, 192, 707];
+ export const ids = [192];
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4-L27` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/192.js#L4) · [Before (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/192.js#L4-L27)

```diff
-   10034: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => XI
-     });
-     var AI = eI(1336);
- 
-     function XI(II) {
-       let {
-         href: LI,
-         children: eI
-       } = II;
-       return (0, AI.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: LI,
-         target: "_blank",
-         rel: "noreferrer noopener",
- ... (8 more removed lines; see GitHub link above)
+   10300: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L32` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/192.js#L9-L10) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/192.js#L32)

```diff
-       d: () => KI,
+       c: () => fV,
+       f: () => dV,
```

#### 4. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L34-L36` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/192.js#L12-L13) · [Before (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/192.js#L34-L36)

```diff
-       j: () => GI,
-       l: () => fI,
-       n: () => SI
+       i: () => yV,
+       k: () => KV
```

#### 5. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L38-L40` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/192.js#L15-L17) · [Before (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/192.js#L38-L40)

```diff
-     var AI = eI(1438),
-       XI = eI(10034),
-       aI = eI(1336);
+     var kV = FV(1565),
+       iV = FV(10303),
+       lV = FV(1444);
```

#### 6. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L50` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/192.js#L27) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/192.js#L50)

```diff
-       } = (0, AI.C)();
+       } = (0, kV.D)();
```

#### 7. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L65` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/192.js#L42) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/192.js#L65)

```diff
-       } = (0, AI.C)();
+       } = (0, kV.D)();
```

#### 8. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L77` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/192.js#L54) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/192.js#L77)

```diff
-       } = (0, AI.C)();
+       } = (0, kV.D)();
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [193];
+ export const ids = [192, 193, 706];
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/193.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/193.js#L4-L6)

```diff
-   10036: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => aI
+   10303: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => iV
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L8-L9` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L8-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/193.js#L8-L45) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/193.js#L8-L9)

```diff
-     var AI = eI(1438),
-       XI = eI(1336);
+     var kV = FV(1444);
+ 
+     function iV(VV) {
+       let {
+         href: GV,
+         children: FV
+       } = VV;
+       return (0, kV.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: GV,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [FV, " ", (0, kV.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L14-L244` → after: `L50-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L50-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/193.js#L50-L84) · [Before (L14-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/193.js#L14-L244)

```diff
-       } = (0, AI.C)();
-       return (0, XI.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, XI.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: II("homePage:termsOfService")
-         }), (0, XI.jsx)("p", {
-           children: (0, XI.jsx)("em", {
-             children: "Last updated: December 22, 2026"
-           })
-         }), (0, XI.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, XI.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, XI.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (215 more removed lines; see GitHub link above)
+       } = (0, kV.D)();
+       return (0, lV.jsxs)(lV.Fragment, {
+         children: [VV("aiHelperSafetyCheck:notice"), " ", (0, lV.jsx)(iV.c, {
+           href: IV,
+           children: VV("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, lV.jsx)(iV.c, {
+           href: dV,
+           children: VV("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function MV() {
+       const {
+         t: VV
+       } = (0, kV.D)();
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/194.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/194.js#L4)

```diff
-   10044: (II, LI, eI) => {
+   10310: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L8-L18` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/194.js#L8-L9) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/194.js#L8-L18)

```diff
-     var AI = eI(1864),
-       XI = eI(73),
-       aI = eI(131),
-       KI = eI(1929),
-       SI = eI(426),
-       fI = eI(435),
-       GI = eI(2383);
-     const uI = new URL(SI.n[fI.b.PRODUCTION]),
-       yI = uI.origin,
-       TI = [GI.c, ...[uI.hostname, ...fI.H].flatMap((II => "bloxd.dev" === II ? [II] : [II, `www.${II}`]))].map((II => `https://${II}`));
-     var HI = eI(1336);
+     var kV = FV(1565),
+       iV = FV(1444);
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L21-L42` → after: `L12-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L12-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/194.js#L12-L245) · [Before (L21-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/194.js#L21-L42)

```diff
-       const II = (0, KI.z)();
-       return (0, XI.useEffect)((() => {
-         const LI = aI.currentUrl.getSearchParam("code");
-         aI.currentUrl.removeSearchParam("code"), null === LI && (console.error("No authorization code found in the URL"), window.close());
-         const eI = {
-           type: `oauth_authentication_${II.providerName}`,
-           code: LI
-         };
-         for (const II of (XI = window.location.origin) === yI ? TI : [XI]) {
-           var AI;
-           null === (AI = window.opener) || void 0 === AI || AI.postMessage(eI, II)
-         }
-         var XI;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
- ... (6 more removed lines; see GitHub link above)
+       const {
+         t: VV
+       } = (0, kV.D)();
+       return (0, iV.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, iV.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: VV("homePage:termsOfService")
+         }), (0, iV.jsx)("p", {
+           children: (0, iV.jsx)("em", {
+             children: "Last updated: December 22, 2026"
+           })
+         }), (0, iV.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, iV.jsx)("h3", {
+           children: "1. General Information"
+ ... (218 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/195.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/195.js#L4)

```diff
-   10049: (II, LI, eI) => {
+   10316: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L8-L173` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/195.js#L8-L18) · [Before (L8-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/195.js#L8-L173)

```diff
-     var AI = eI(73),
-       XI = eI(1929),
-       aI = eI(1309),
-       KI = eI.n(aI),
-       SI = eI(435),
-       fI = eI(7750),
-       GI = eI(1771),
-       uI = eI(1921),
-       yI = eI(6863),
-       TI = eI(1853),
-       HI = eI(5136),
-       vI = eI(6867),
-       cI = eI(2203),
-       JI = eI(6855),
-       BI = eI(1367),
-       hI = eI(1315),
- ... (150 more removed lines; see GitHub link above)
+     var kV = FV(1988),
+       iV = FV(76),
+       lV = FV(130),
+       fV = FV(2054),
+       KV = FV(790),
+       yV = FV(481),
+       IV = FV(2517);
+     const dV = new URL(KV.m[yV.b.PRODUCTION]),
+       XV = dV.origin,
+       MV = [IV.e, ...[dV.hostname, ...yV.D].flatMap((VV => "bloxd.dev" === VV ? [VV] : [VV, `www.${VV}`]))].map((VV => `https://${VV}`));
+     var LV = FV(1444);
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L176-L213` → after: `L21-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L21-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/195.js#L21-L41) · [Before (L176-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/195.js#L176-L213)

```diff
-       var II, LI, eI, aI;
-       const {
-         t: wI
-       } = (0, CI.C)(), mI = (0, uI.useNavigatePreserveSearch)(), sI = (0, XI.r)(), {
-         userContext: WI,
-         isUserContextUpdating: lI
-       } = (0, BI.d)(), [OI, jI] = (0, nI.i)(), [QI, iI] = (0, nI.e)(), VI = (0, AI.useRef)(!1), [EI, xI] = (0, yI.o)(), YI = (0, UI.E)(EI), [rI, RI] = (0, AI.useState)(null !== (II = YI.searchQuery) && void 0 !== II ? II : ""), qI = (0, AI.useRef)(null), {
-         searchQuery: tI
-       } = YI;
-       (0, AI.useEffect)((() => {
-         RI(null !== tI && void 0 !== tI ? tI : ""), qI.current && (qI.current.value = null !== tI && void 0 !== tI ? tI : "")
-       }), [tI]);
-       const [gI, PI] = (0, AI.useState)(null), [bI, kI] = (0, AI.useState)(!1), [oI, IL] = (0, AI.useState)(!1), [LL, eL] = (0, AI.useState)(0), AL = (0, AI.useRef)(0), XL = JSON.stringify(YI), aL = (0, UI.n)();
- 
-       function KL() {
-         null !== aL ? (mI(aL.path), aL.onPauseMenu && hI.h.openEscMenu(), hI.h.openPage(SI.r.SETTINGS, {
- ... (22 more removed lines; see GitHub link above)
+       const VV = (0, fV.r)();
+       return (0, iV.useEffect)((() => {
+         const GV = lV.currentUrl.getSearchParam("code");
+         lV.currentUrl.removeSearchParam("code"), null === GV && (console.error("No authorization code found in the URL"), window.close());
+         const FV = {
+           type: `oauth_authentication_${VV.providerName}`,
+           code: GV
+         };
+         for (const VV of (iV = window.location.origin) === XV ? MV : [iV]) {
+           var kV;
+           null === (kV = window.opener) || void 0 === kV || kV.postMessage(FV, VV)
+         }
+         var iV;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4-L319` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L4) · [Before (L4-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L4-L319)

```diff
-   10176: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => BI,
-       g: () => wI,
-       i: () => hI,
-       j: () => CI
-     });
-     var AI = eI(73),
-       XI = eI(10184),
-       aI = eI(6636),
-       KI = eI(1745),
-       SI = eI(4953),
-       fI = eI(1309),
-       GI = eI.n(fI),
-       uI = eI(26),
-       yI = eI(2089),
- ... (300 more removed lines; see GitHub link above)
+   10318: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L323-L342` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L8-L10) · [Before (L323-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L323-L342)

```diff
-     var AI = eI(73),
-       XI = eI(1929),
-       aI = eI(7750),
-       KI = eI(424),
-       SI = eI(441),
-       fI = eI(1957),
-       GI = eI(1864),
-       uI = eI(1921),
-       yI = eI(1853),
-       TI = eI(1745),
-       HI = eI(2047),
-       vI = eI(4810),
-       cI = eI(5457),
-       JI = eI(6855),
-       BI = eI(1367),
-       hI = eI(1905),
- ... (4 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(1414),
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L344-L350` → after: `L12-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L12-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L12-L33) · [Before (L344-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L344-L350)

```diff
-       mI = eI(1771),
-       UI = eI(1736),
-       sI = eI(7748),
-       WI = eI(1336);
-     const FI = (0, AI.lazy)((() => Promise.all([eI.e(151), eI.e(104), eI.e(197), eI.e(198), eI.e(158), eI.e(709)]).then((() => eI(10083))).then((II => ({
-       default: II.ShaderPackPublishForm
-     })))));
+       KV = FV(481),
+       yV = FV(7961),
+       IV = FV(1897),
+       dV = FV(2043),
+       XV = FV(7061),
+       MV = FV(1979),
+       LV = FV(5288),
+       jV = FV(7064),
+       RV = FV(2351),
+       eV = FV(7053),
+       gV = FV(1472),
+       YV = FV(1422),
+       wV = FV(2019),
+       oV = FV(1572),
+       OV = FV(116),
+       tV = FV(1565),
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L354-L356` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L37-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L37-L40) · [Before (L354-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L354-L356)

```diff
-         details: LI,
-         owner: eI,
-         onChanged: XI
+         pack: GV,
+         view: FV,
+         favourite: kV,
+         notice: iV
```

#### 5. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L359-L365` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L43-L45) · [Before (L359-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L359-L365)

```diff
-         t: KI
-       } = (0, zI.C)(), SI = (0, uI.useNavigatePreserveSearch)(), {
-         userContext: fI
-       } = (0, BI.d)(), [TI, HI] = (0, AI.useState)(!1), [vI, cI] = (0, AI.useState)(null), [JI, pI] = (0, AI.useState)(!1), {
-         packId: dI,
-         name: CI,
-         description: lI,
+         width: lV,
+         height: KV
+       } = yV.A.thumb, {
```

#### 6. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L368-L394` → after: `L48-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L48-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L48-L99) · [Before (L368-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L368-L394)

```diff
-       async function DI(II) {
-         let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI;
-         HI(!0), cI(null);
-         try {
-           await II(), LI()
-         } catch (eI) {
-           console.error("Failed to change a shader pack", eI), cI((0, sI.x)(eI, KI, "shaderPackListing:ownerActionFailed"))
-         } finally {
-           HI(!1)
-         }
-       }
-       const OI = (0, sI.s)(fI);
-       return (0, WI.jsxs)("section", {
-         className: "ShaderPackOwnerPanel",
-         children: [(0, WI.jsx)("h2", {
-           className: "ShaderPackSectionTitle",
- ... (11 more removed lines; see GitHub link above)
+       return (0, aV.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, aV.jsx)(pV.e, {
+           level: 3,
+           size: "medium",
+           interactive: !0,
+           surface: "raised",
+           className: "ShaderPackCardTile",
+           children: (0, aV.jsxs)("div", {
+             className: "ShaderPackCardClip",
+             children: [(0, aV.jsxs)(dV.LinkPreserveSearch, {
+               to: (0, TV.T)(GV.packId),
+               className: "ShaderPackCardLink",
+               children: [XV && (0, aV.jsx)("img", {
+                 className: "ShaderPackCardImage",
+                 src: (0, yV.E)(oV.clientSideServerUrls.s3Url, XV, FV, "thumb"),
+ ... (36 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L512` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L102) · [Before (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L512)

```diff
-         })]
+         })
```

#### 8. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L515-L523` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L105) · [Before (L515-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L515-L523)

```diff
-     var nI = eI(97),
-       DI = eI(2487),
-       OI = eI(1543),
-       MI = eI(10171),
-       NI = eI(1451),
-       ZI = eI(10056),
-       jI = eI(10051),
-       QI = eI(10071),
-       iI = eI(1533);
+     var mV = FV(10331);
```

#### 9. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L527` → after: `L109-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L109-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L109-L114) · [Before (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L527)

```diff
-         item: LI
+         results: GV,
+         loading: FV,
+         failed: kV,
+         onRetry: iV,
+         view: lV,
+         previewView: KV
```

#### 10. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L531-L538` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L118) · [Before (L531-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L531-L538)

```diff
-       } = (0, zI.C)(), [XI] = (0, ZI.i)(), [KI, SI] = (0, AI.useState)(XI), [fI, GI] = (0, AI.useState)(!1), [uI, yI] = (0, AI.useState)(!1), {
-         s3Url: TI
-       } = NI.clientSideServerUrls, {
-         width: HI,
-         height: vI
-       } = aI.z.large, cI = (0, aI.D)(TI, LI, KI, "large"), {
-         renderVersion: JI
-       } = LI;
+       } = (0, tV.D)(), IV = (0, mV.m)(), dV = Date.now(), XV = null === GV ? 0 : "owned" === GV.kind ? GV.packs.length : GV.page.results.length;
```

#### 11. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L540-L592` → after: `L120-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L120-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L120-L130) · [Before (L540-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L540-L592)

```diff
-         className: "ShaderPackPreviews",
-         children: [(0, WI.jsx)(QI.c, {
-           selected: KI,
-           onSelect: II => {
-             SI(II), GI(!1)
-           },
-           imageUrl: II => (0, aI.D)(TI, LI, II, "thumb")
-         }), (0, WI.jsxs)("div", {
-           className: "ShaderPackPreviewStage",
-           children: [!fI && (0, WI.jsxs)(iI.b, {
-             as: "button",
-             level: 3,
-             surface: "raised",
-             type: "button",
-             className: "ShaderPackPreviewMain",
-             title: null === JI ? void 0 : eI("shaderPackListing:fullSize"),
- ... (37 more removed lines; see GitHub link above)
+         className: fV()("ShaderPackBrowseResults", {
+           Loading: FV && null !== GV
+         }),
+         children: [FV && null === GV && (0, aV.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, aV.jsx)(qV.c, {})
+         }), kV && (0, aV.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [yV("shaderPackListing:loadFailed"), (0, aV.jsx)(MV.d, {
+             onClick: iV,
+             children: yV("general:tryAgain")
```

#### 12. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L594-L600` → after: `L132-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L132-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L132-L160) · [Before (L594-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L594-L600)

```diff
-         }), uI && (0, WI.jsx)(EI, {
-           fullUrl: (0, aI.D)(TI, LI, KI, "full"),
-           largeUrl: cI,
-           alt: eI(sI.fb[KI]),
-           onClose: () => {
-             yI(!1)
-           }
+         }), "listing" === (null === GV || void 0 === GV ? void 0 : GV.kind) && XV > 0 && (0, aV.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+           children: GV.page.results.map((VV => (0, aV.jsx)(BV, {
+             pack: {
+               packId: VV.packId,
+               name: VV.name,
+               live: VV
+             },
+             view: KV,
+             favourite: {
+               isFavourite: IV.isFavourite(VV.packId),
+               onToggle: () => {
+                 IV.toggle(VV.packId)
+               }
+             }
+           }, VV.packId)))
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L606-L636` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L166) · [Before (L606-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L606-L636)

```diff
-       let {
-         fullUrl: LI,
-         largeUrl: eI,
-         alt: XI,
-         onClose: aI
-       } = II;
-       const KI = (0, AI.useRef)(null);
-       return (0, OI.p)("popup", KI, aI), (0, AI.useEffect)((() => {
-         function II(II) {
-           "Escape" === II.key && (II.stopPropagation(), aI())
-         }
-         return window.addEventListener("keydown", II, !0), () => {
-           window.removeEventListener("keydown", II, !0)
-         }
-       }), [aI]), (0, nI.createPortal)((0, WI.jsxs)("div", {
-         ref: KI,
- ... (15 more removed lines; see GitHub link above)
+       return "mine" === VV.section ? "shaderPackListing:noOwnPacks" : (0, TV.q)(VV) ? "general:noResults" : "favourites" === VV.section ? "shaderPackListing:noFavourites" : "general:noResults"
```

#### 14. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L638` → after: `L168-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L168-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L168-L173) · [Before (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L638)

```diff
-     const xI = 5;
+     var UV = FV(10343);
+     const JV = 24,
+       EV = {
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
+       };
```

#### 15. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L640-L645` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L175-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L175-L176) · [Before (L640-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L640-L645)

```diff
-     function YI(II) {
-       let {
-         item: LI,
-         packUrl: eI,
-         baselineUrl: XI
-       } = II;
+     function uV() {
+       var VV, GV, FV, lV;
```

#### 16. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L648-L651` → after: `L179-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L179-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L179-L188) · [Before (L648-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L648-L651)

```diff
-       } = (0, zI.C)(), [SI, fI] = (0, AI.useState)(50), GI = (0, AI.useRef)(!1), uI = (0, AI.useRef)(null), {
-         width: yI,
-         height: TI
-       } = aI.z.large;
+       } = (0, tV.D)(), AV = (0, dV.useNavigatePreserveSearch)(), cV = (0, iV.o)(), {
+         userContext: pV,
+         isUserContextUpdating: BV
+       } = (0, gV.e)(), [CV, uV] = (0, mV.i)(), [rV, ZV] = (0, mV.e)(), WV = (0, kV.useRef)(!1), [vV, SV] = (0, XV.n)(), PV = (0, TV.z)(vV), [HV, nV] = (0, kV.useState)(null !== (VV = PV.searchQuery) && void 0 !== VV ? VV : ""), xV = (0, kV.useRef)(null), {
+         searchQuery: sV
+       } = PV;
+       (0, kV.useEffect)((() => {
+         nV(null !== sV && void 0 !== sV ? sV : ""), xV.current && (xV.current.value = null !== sV && void 0 !== sV ? sV : "")
+       }), [sV]);
+       const [NV, zV] = (0, kV.useState)(null), [bV, hV] = (0, kV.useState)(!1), [QV, VG] = (0, kV.useState)(!1), [GG, FG] = (0, kV.useState)(0), kG = (0, kV.useRef)(0), iG = JSON.stringify(PV), lG = (0, TV.n)();
```

#### 17. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L653-L654` → after: `L190-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L190-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L190-L193) · [Before (L653-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L653-L654)

```diff
-       function HI(II) {
-         fI((LI => (0, DI.b)(LI + II, 0, 100)))
+       function fG() {
+         null !== lG ? (AV(lG.path), lG.onPauseMenu && YV.f.openEscMenu(), YV.f.openPage(KV.j.SETTINGS, {
+           openSettingsCategory: "DL"
+         })) : AV("/")
```

#### 18. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L658-L800` → after: `L197-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L197-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L197-L203) · [Before (L658-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L658-L800)

```diff
-         const LI = II.currentTarget.getBoundingClientRect();
-         fI((0, DI.b)((II.clientX - LI.left) / LI.width * 100, 0, 100))
-       }
-       return (0, MI.e)(uI, {
-         adjust: II => {
-           HI(II * xI)
-         },
-         setFraction: II => {
-           fI(100 * II)
-         },
-         endDrag: () => {}
-       }), (0, WI.jsxs)(iI.b, {
-         level: 3,
-         surface: "raised",
-         ref: uI,
-         className: "ShaderPackCompare",
- ... (127 more removed lines; see GitHub link above)
+         SV((GV => {
+           (0, TV.$)(GV, {
+             ...PV,
+             pageNumber: 1,
+             ...VV
+           })
+         }))
```

#### 19. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L851-L852` → after: `L207-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L207-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L207-L214) · [Before (L851-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L851-L852)

```diff
-         var II;
-         null !== (II = (0, uI.getPreviousLocation)()) && void 0 !== II && II.startsWith(sI.V) ? eI(-1) : eI(sI.V)
+         const VV = HV.trim() || null;
+         KG({
+           searchQuery: VV,
+           ...null !== VV && !WV.current && (0, TV.o)(PV) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
```

#### 20. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L854-L856` → after: `L216-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L216-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L216-L240) · [Before (L854-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L854-L856)

```diff
-         if (SI || void 0 === aI) return;
-         const II = ++wI.current;
-         pI(null), hI.b.getShaderPack(KI, aI).then((LI => {
+         if (BV) return;
+         const VV = ++kG.current,
+           GV = JSON.parse(iG);
+         hV(!0), VG(!1), async function(VV) {
+           if ("mine" === VV.section) return {
+             kind: "owned",
+             packs: await wV.e.getOwnedShaderPacks(pV)
+           };
+           const GV = "favourites" === VV.section,
+             FV = GV && (0, TV.o)(VV),
+             kV = await wV.e.getShaderPacks(pV, {
+               sort: GV ? TV.f : VV.sort,
+               features: FV ? [] : VV.withFeatures,
+               withoutFeatures: FV ? [] : VV.withoutFeatures,
+               searchQuery: VV.searchQuery,
+               pageNumber: VV.pageNumber,
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L859-L861` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L243-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L243-L245) · [Before (L859-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L859-L861)

```diff
-           wI.current === II && (console.error("Failed to get the shader pack", LI), vI(null), pI({
-             error: LI
-           }))
+           kG.current === VV && (console.error("Failed to get shader packs", GV), zV(null), VG(!0))
+         })).finally((() => {
+           kG.current === VV && hV(!1)
```

#### 22. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L864-L946` → after: `L248-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L248-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L248-L258) · [Before (L864-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L864-L946)

```diff
-       const UI = () => {
-           CI((II => II + 1))
-         },
-         FI = (null === TI || void 0 === TI ? void 0 : TI.packId) === aI ? TI : null,
-         nI = (0, ZI.j)(),
-         DI = bI(null !== (II = null === FI || void 0 === FI ? void 0 : FI.live) && void 0 !== II ? II : null),
-         OI = null !== FI && void 0 !== FI && FI.live ? (0, WI.jsx)(IL, {
-           item: FI.live,
-           favourites: nI,
-           packUse: DI
-         }) : null;
-       return (0, WI.jsxs)("article", {
-         className: "ShaderPackInformation AnimFadeIn",
-         children: [null !== FI && (0, WI.jsx)(HI.b, {
-           meta: (0, fI.T)(FI.name)
-         }), (0, WI.jsx)(yI.e, {
- ... (67 more removed lines; see GitHub link above)
+       const [IG, dG] = (0, kV.useState)(null), XG = null !== (FV = null === (lV = ("listing" === (null === NV || void 0 === NV ? void 0 : NV.kind) ? NV.page.results : (null !== (GV = null === NV || void 0 === NV ? void 0 : NV.packs) && void 0 !== GV ? GV : []).flatMap((VV => VV.l … [truncated]
+       (0, kV.useEffect)((() => {
+         null !== XG && dG(XG)
+       }), [XG]);
+       const MG = "mine" === PV.section,
+         LG = (0, TV.p)(pV),
+         jG = VV => {
+           "explore" !== PV.section && (VV.stopPropagation(), VV.preventDefault(), KG({
+             section: "explore"
+           }))
+         };
```

#### 23. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L948-L951` → after: `L260-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L260-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L260-L263) · [Before (L948-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L948-L951)

```diff
-         className: "ShaderPackFacts",
-         children: [LI.description && (0, WI.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: LI.description
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, aV.jsx)(MV.c, {
+           onClick: fG,
+           children: qV(null === lG ? "homePage:backToGames" : "shaderPackListing:backToSettings")
```

#### 24. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L953-L968` → after: `L265-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L265-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L265-L290) · [Before (L953-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L953-L968)

```diff
-           className: "ShaderPackFeatureList",
-           children: [(null !== eI || null !== GI) && (0, WI.jsx)("div", {
-             className: "ShaderPackAuthor",
-             children: null !== eI ? (0, WI.jsxs)(WI.Fragment, {
-               children: [(0, WI.jsx)(vI.h, {
-                 playerSocialPreview: eI,
-                 showLocation: !1,
-                 linkToProfile: !0
-               }), null !== GI && (0, WI.jsx)("a", {
-                 className: "ShaderPackBloxdhubLogo",
-                 href: GI,
-                 target: "_blank",
-                 rel: "noopener noreferrer",
-                 children: (0, WI.jsx)("img", {
-                   src: dI,
-                   alt: aI.d
+           className: "ShaderPackBrowseHeader",
+           children: [(0, aV.jsxs)("div", {
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, aV.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: qV("shaderPackListing:title")
+             }), (0, aV.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, aV.jsx)("div", {
+                 className: fV()("ShaderPackBrowseSort", {
+                   Active: "explore" === PV.section
+                 }),
+                 onMouseDownCapture: jG,
+                 onTouchEndCapture: jG,
+                 children: (0, aV.jsx)(LV.b, {
+                   options: yV.H.map((VV => ({
+ ... (10 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L971-L978` → after: `L322-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L322-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L322-L331) · [Before (L971-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L971-L978)

```diff
-             }) : (0, WI.jsxs)("a", {
-               className: "ShaderPackBloxdhubName",
-               href: GI,
-               target: "_blank",
-               rel: "noopener noreferrer",
-               children: [aI.d, (0, WI.jsx)("img", {
-                 src: dI,
-                 alt: ""
+             }), !MG && (0, aV.jsxs)(MV.W, {
+               className: fV()("ShaderPackBrowseFilterToggle", {
+                 Open: rV
+               }),
+               pressed: rV,
+               onClick: () => {
+                 ZV(!rV)
+               },
+               children: [qV("shaderPackListing:filter"), " ", (0, aV.jsx)(IV.e, {
+                 name: rV ? "angle-up" : "angle-down"
```

#### 26. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L980-L1008` → after: `L333-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L333-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L333-L341) · [Before (L980-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L980-L1008)

```diff
-             })
-           }), sI.y.filter((II => LI.features.includes(II))).map((II => (0, WI.jsx)(uI.LinkPreserveSearch, {
-             className: "ShaderPackFeature",
-             to: (0, sI.K)(II),
-             children: SI(sI.N[II])
-           }, II)))]
-         }), XI, (0, WI.jsxs)("dl", {
-           className: "ShaderPackFactList",
-           children: [(0, WI.jsxs)("div", {
-             children: [(0, WI.jsx)("dt", {
-               children: SI("shaderPackListing:downloads")
-             }), (0, WI.jsx)("dd", {
-               children: (0, KI.D)(LI.downloads)
-             })]
-           }), (0, WI.jsx)(eL, {
-             label: SI("shaderPackListing:updated"),
- ... (13 more removed lines; see GitHub link above)
+             }), (0, aV.jsx)("div", {
+               className: "ShaderPackBrowseSpace"
+             }), OV.featureFlags.settings.canUseShaderPacks && (0, aV.jsxs)(MV.h, {
+               onClick: () => {
+                 AV(TV.U)
+               },
+               children: [(0, aV.jsx)(IV.e, {
+                 name: "upload"
+               }), " ", qV("shaderPackListing:publish")]
```

#### 27. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1010-L1015` → after: `L343-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L343-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L343-L398) · [Before (L1010-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L1010-L1015)

```diff
-           }), (0, WI.jsxs)("div", {
-             children: [(0, WI.jsx)("dt", {
-               children: SI("shaderPackListing:size")
-             }), (0, WI.jsx)("dd", {
-               children: SI("shaderPackListing:sizeValue", {
-                 kilobytes: String((0, sI.P)(LI.sourceBytes))
+           }), !MG && rV && (0, aV.jsxs)("div", {
+             className: "ShaderPackBrowseFeatures",
+             children: [TV.v.map((VV => {
+               const GV = (0, TV.j)(PV, VV),
+                 FV = qV(TV.H[VV]);
+               return (0, aV.jsx)(MV.W, {
+                 className: fV()("ShaderPackBrowseFeature", {
+                   Without: "without" === GV
+                 }),
+                 active: "with" === GV,
+                 pressed: null !== GV,
+                 onClick: () => {
+                   WV.current = !0, KG((0, TV.Z)(PV, VV))
+                 },
+                 children: (0, aV.jsxs)("span", {
+                   className: "ShaderPackBrowseFeatureLabel",
+ ... (40 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1058` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L437) · [Before (L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L1058)

```diff
-   10051: (II, LI, eI) => {
+   10326: (VV, GV, FV) => {
```

#### 29. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1060` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L439) · [Before (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L1060)

```diff
-       e: () => SI
+       d: () => KV
```

#### 30. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1062` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L441) · [Before (L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L1062)

```diff
-     var AI = eI(1309),
+     var kV = FV(1414),
```

#### 31. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1064-L1065` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L443-L444) · [Before (L1064-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L1064-L1065)

```diff
-       aI = eI(1438),
-       KI = eI(1336);
+       lV = FV(1565),
+       fV = FV(1444);
```

#### 32. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1074` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L453) · [Before (L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L1074)

```diff
-       } = (0, aI.C)();
+       } = (0, lV.D)();
```

#### 33. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1083` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L462) · [Before (L1083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L1083)

```diff
-   10071: (II, LI, eI) => {
+   10343: (VV, GV, FV) => {
```

#### 34. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1085` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L464) · [Before (L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L1085)

```diff
-       c: () => GI
+       e: () => IV
```

#### 35. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1087` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L466) · [Before (L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L1087)

```diff
-     var AI = eI(1309),
+     var kV = FV(1414),
```

#### 36. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1089-L1092` → after: `L468-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L468-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L468-L471) · [Before (L1089-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L1089-L1092)

```diff
-       aI = eI(7750),
-       KI = eI(1438),
-       SI = eI(7748),
-       fI = eI(1336);
+       lV = FV(7961),
+       fV = FV(1565),
+       KV = FV(7957),
+       yV = FV(1444);
```

#### 37. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1102` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L481) · [Before (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L1102)

```diff
-       } = (0, KI.C)();
+       } = (0, fV.D)();
```

#### 38. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1105` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L484) · [Before (L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L1105)

```diff
-         children: aI.M.map((II => {
+         children: lV.O.map((VV => {
```

#### 39. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1123` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/196.js#L502) · [Before (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/196.js#L1123)

```diff
-               children: GI(SI.fb[II])
+               children: IV(KV.W[VV])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L2)

```diff
- export const ids = [197, 206];
+ export const ids = [197];
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4-L12` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L4-L9) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L4-L12)

```diff
-   10140: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       SHADER_PACK_PRESETS: () => fI,
-       isShaderPackPreset: () => GI,
-       loadShaderPackPreset: () => yI,
-       shippedPresetOf: () => uI,
-       toStoredPreset: () => TI,
-       turnOffFailedPreset: () => vI,
-       withCurrentPreset: () => HI
+   10440: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => gV,
+       e: () => qV,
+       g: () => YV,
+       h: () => tV
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L14-L19` → after: `L11-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L11-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L11-L24) · [Before (L14-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L14-L19)

```diff
-     var AI = eI(10098),
-       XI = eI(10144),
-       aI = eI(10150),
-       KI = eI(1204),
-       SI = eI(5717);
-     const fI = ["low", "high", "ultra"];
+     var kV = FV(76),
+       iV = FV(10446),
+       lV = FV(6816),
+       fV = FV(1878),
+       KV = FV(5086),
+       yV = FV(1414),
+       IV = FV.n(yV),
+       dV = FV(21),
+       XV = FV(2208),
+       MV = FV(1863),
+       LV = FV(2423),
+       jV = FV(10435),
+       RV = FV(10465),
+       eV = FV(1444);
```

#### 4. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L22` → after: `L27-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L27-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L27-L70) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L22)

```diff
-       return fI.includes(II)
+       let {
+         label: GV,
+         onClick: FV,
+         checked: kV,
+         circleInfoText: iV,
+         className: KV,
+         disabled: yV,
+         note: dV
+       } = VV;
+       return (0, eV.jsxs)("div", {
+         "aria-disabled": yV || void 0,
+         "data-pad-focusable": !0,
+         className: IV()("SettingBox CheckboxContainer", {
+           [KV]: KV,
+           SettingBoxDisabled: yV
+         }),
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L26-L32` → after: `L74-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L74-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L74-L145) · [Before (L26-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L26-L32)

```diff
-       return GI(II.preset) ? II.preset : void 0
-     }
-     async function yI(II) {
-       const {
-         PRESET_SOURCES: LI
-       } = await eI.e(337).then((() => eI(43830)));
-       return (0, AI.e)(LI[II])
+       let {
+         name: GV,
+         onChange: FV,
+         min: iV,
+         max: lV,
+         step: KV,
+         initValue: yV,
+         circleInfoText: dV,
+         format: XV,
+         formatLabel: MV = XV,
+         className: LV,
+         padStep: jV,
+         disabled: RV = !1,
+         selectableMax: gV,
+         cappedNote: YV,
+         cappedNoteOnPush: wV = !1,
+ ... (56 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L35-L44` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L149-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L149-L151) · [Before (L35-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L35-L44)

```diff
-     function TI(II, LI, eI) {
-       return {
-         ...(0, XI.toStoredShaderPack)(II, LI),
-         preset: eI
-       }
-     }
-     async function HI(II, LI) {
-       if (!GI(II.preset)) return II;
-       const eI = await cI(II.preset);
-       return null === eI || JI(II, eI) && !(0, SI.v)(II.validation) ? II : await (0, XI.replaceShaderPack)(II, eI, LI) ? eI : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), II)
+     function oV(VV) {
+       var GV;
+       return (null !== (GV = String(VV).split(".")[1]) && void 0 !== GV ? GV : "").length
```

#### 7. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L46-L56` → after: `L153-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L153-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L153-L196) · [Before (L46-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L46-L56)

```diff
-     async function vI(II) {
-       var LI, eI;
-       if (!GI(II.preset)) return;
-       const AI = null !== (0, SI.q)(II),
-         fI = AI ? await cI(II.preset) : null,
-         uI = await (0, aI.g)(!0);
-       if ((null === uI || void 0 === uI ? void 0 : uI.preset) !== II.preset) return;
-       if (!AI && (!0 !== (null === (LI = uI.validation) || void 0 === LI ? void 0 : LI.ok) || !JI(uI, II))) return;
-       const yI = null !== fI && void 0 !== fI ? fI : uI,
-         TI = {
-           clientBuild: (0, KI.f)()
+ 
+     function OV(VV) {
+       let {
+         value: GV,
+         min: FV,
+         max: lV,
+         step: fV,
+         onChange: KV,
+         orientation: yV,
+         reverse: IV,
+         setIsChanging: dV,
+         tooltip: XV,
+         labels: MV,
+         handleLabel: LV,
+         format: gV,
+         onChangeStart: YV,
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L58-L63` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L198-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L198-L199) · [Before (L58-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L58-L63)

```diff
-       await (0, XI.replaceShaderPack)(uI, {
-         ...yI,
-         validation: {
-           ...null !== (eI = uI.validation) && void 0 !== eI ? eI : SI.e,
-           ok: !1,
-           failedInGame: TI
+         return VV.addEventListener("keyup", GV), () => {
+           VV.removeEventListener("keyup", GV)
```

#### 9. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L65-L116` → after: `L201-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L201-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L201-L223) · [Before (L65-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L65-L116)

```diff
-       }, null)
-     }
-     async function cI(II) {
-       try {
-         return TI(await yI(II), null, II)
-       } catch (LI) {
-         return console.error(`Failed to load shader pack preset ${II}`, LI), null
-       }
-     }
- 
-     function JI(II, LI) {
-       const eI = Object.keys(II.files);
-       return JSON.stringify(II.manifest) === JSON.stringify(LI.manifest) && eI.length === Object.keys(LI.files).length && eI.every((eI => Object.hasOwn(LI.files, eI) && II.files[eI] === LI.files[eI]))
-     }
-   },
-   10098: (II, LI, eI) => {
- ... (36 more removed lines; see GitHub link above)
+       }), []);
+       const BV = (0, kV.useRef)(null),
+         mV = (0, kV.useRef)((() => {}));
+       mV.current = () => {
+         null === dV || void 0 === dV || dV(!1), null === OV || void 0 === OV || OV()
+       }, (0, kV.useLayoutEffect)((() => {
+         const VV = BV.current,
+           GV = AV.current;
+         let FV = !1;
+         const kV = () => {
+             VV.state.active && VV.handleEnd()
+           },
+           iV = VV => {
+             FV = Array.from(VV.touches).some((VV => VV.target instanceof Node && GV.contains(VV.target))), "touchcancel" !== VV.type || FV || kV()
+           },
+           lV = () => {
+ ... (7 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L118-L174` → after: `L225-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L225-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L225-L271) · [Before (L118-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L118-L174)

```diff
-       })))
-     }
-     async function yI(II) {
-       const LI = function(II) {
-           const LI = II.length > 0 ? II[0].path.indexOf("/") : -1;
-           if (-1 === LI) return II;
-           const eI = II[0].path.slice(0, LI + 1);
-           if (!II.every((II => II.path.startsWith(eI)))) return II;
-           return II.map((II => ({
-             ...II,
-             path: II.path.slice(eI.length)
-           })))
-         }(II.filter((II => !(0, aI.h)(II.path)))),
-         eI = LI.filter((II => "pack.json" === II.path.toLowerCase()));
-       if (0 === eI.length) throw new aI.d("shaderPack:loadNoManifest");
-       if (eI.length > 1) throw new aI.d("shaderPack:loadDuplicateManifest");
- ... (41 more removed lines; see GitHub link above)
+       }), []);
+       const DV = (0, kV.useRef)(!1);
+       return (0, jV.f)(TV, {
+         adjust: VV => {
+           if (qV) return;
+           const kV = null !== tV && void 0 !== tV ? tV : Math.max(fV, Math.round((lV - FV) / 20 / fV) * fV),
+             iV = pV(GV + VV * kV * (IV ? -1 : 1));
+           iV !== GV && (null === YV || void 0 === YV || YV(), KV(iV), null === OV || void 0 === OV || OV())
+         },
+         setFraction: VV => {
+           if (qV) return;
+           const kV = pV(FV + (IV ? 1 - VV : VV) * (lV - FV));
+           kV !== GV && (DV.current || (DV.current = !0, null === YV || void 0 === YV || YV()), KV(kV))
+         },
+         endDrag: () => {
+           DV.current && (DV.current = !1, null === OV || void 0 === OV || OV())
+ ... (31 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L197-L201` → after: `L274-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L274-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L274-L287) · [Before (L197-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L197-L201)

```diff
-       }
-       return {
-         manifest: GI,
-         files: HI
-       }
+       })
+     }
+     async function tV() {
+       const VV = MV.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: "",
+         unlockPointerKey: "reloadToApplyPopup",
+         padStartsOn: "inGame" !== dV.e.get("gameState") || (0, XV.n)() ? "confirm" : "cancel"
+       });
+       !0 === await VV.getResult() && (0, LV.reloadBloxd)()
```

#### 12. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L204-L215` → after: `L290-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L290-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L290-L316) · [Before (L204-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L204-L215)

```diff
-     function TI(II, LI) {
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(II)
-       } catch (eI) {
-         throw new aI.d("shaderPack:loadNotUtf8", {
-           path: LI
-         }, {
-           cause: eI
-         })
-       }
+     function qV(VV) {
+       let {
+         label: GV,
+         options: FV,
+         value: kV,
+         onChange: iV,
+         circleInfoText: lV,
+         note: yV
+       } = VV;
+       return (0, eV.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, eV.jsxs)("div", {
+           className: "SliderText",
+           children: [GV, lV && (0, eV.jsx)(fV.e, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: lV
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L218` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L319) · [Before (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L218)

```diff
-   10144: (II, LI, eI) => {
+   10425: (VV, GV, FV) => {
```

#### 14. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L220-L236` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L321) · [Before (L220-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L220-L236)

```diff
-       forgetOwnShaderPack: () => dI,
-       forgetShaderPackActiveHint: () => MI,
-       isOtherApiVersion: () => lI,
-       isShaderPackActive: () => WI,
-       loadOwnShaderPack: () => zI,
-       pageShaderPackValidationVersion: () => nI,
-       reconcileStoredShaderPackHint: () => OI,
-       removeShaderPack: () => UI,
-       removeShaderPackIf: () => sI,
-       replaceShaderPack: () => CI,
-       restoreOwnShaderPack: () => pI,
-       saveShaderPack: () => BI,
-       shaderPackNeedsCheck: () => DI,
-       storedPackOutcome: () => FI,
-       storedShaderPackFiles: () => vI,
-       switchShaderPack: () => hI,
- ... (1 more removed lines; see GitHub link above)
+       default: () => QV
```

#### 15. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L238-L247` → after: `L323-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L323-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L323-L350) · [Before (L238-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L238-L247)

```diff
-     var AI = eI(7931),
-       XI = eI(7926),
-       aI = eI(42),
-       KI = eI(5717),
-       SI = eI(1059),
-       fI = eI(5681),
-       GI = eI(10150),
-       uI = eI(10120);
-     const yI = "shaderPackOwn";
-     let TI = null;
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(7961),
+       fV = FV(786),
+       KV = FV(169),
+       yV = FV(2076),
+       IV = FV(1988),
+       dV = FV(2043),
+       XV = FV(1979),
+       MV = FV(1878),
+       LV = FV(2168),
+       jV = FV(4969),
+       RV = FV(5617),
+       eV = FV(7053),
+       gV = FV(1472),
+       YV = FV(2019),
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L249-L255` → after: `L352-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L352-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L352-L376) · [Before (L249-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L249-L255)

```diff
-     function HI(II, LI, eI) {
-       return {
-         manifest: II.manifest,
-         files: (0, AI.p)(II.files),
-         validation: LI,
-         ...eI && {
-           listing: eI
+     function BV(VV) {
+       let {
+         details: GV,
+         owner: FV,
+         onChanged: iV
+       } = VV;
+       const {
+         t: fV
+       } = (0, oV.D)(), KV = (0, dV.useNavigatePreserveSearch)(), {
+         userContext: yV
+       } = (0, gV.e)(), [MV, LV] = (0, kV.useState)(!1), [jV, RV] = (0, kV.useState)(null), [eV, wV] = (0, kV.useState)(!1), {
+         packId: OV,
+         name: tV,
+         description: BV,
+         live: mV
+       } = GV;
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L261-L264` → after: `L526-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L526-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L526-L602) · [Before (L261-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L261-L264)

```diff
-       return Object.keys(II.files).map((LI => ({
-         path: LI,
-         source: II.files[LI]
-       })))
+       let {
+         item: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, oV.D)(), [iV] = (0, EV.i)(), [fV, KV] = (0, kV.useState)(iV), [yV, IV] = (0, kV.useState)(!1), [dV, XV] = (0, kV.useState)(!1), {
+         s3Url: MV
+       } = JV.clientSideServerUrls, {
+         width: LV,
+         height: jV
+       } = lV.A.large, RV = (0, lV.E)(MV, GV, fV, "large"), {
+         renderVersion: eV
+       } = GV;
+       return (0, pV.jsxs)("div", {
+         className: "ShaderPackPreviews",
+         children: [(0, pV.jsx)(rV.e, {
+ ... (61 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L269-L284` → after: `L606-L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L606-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L606-L636) · [Before (L269-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L269-L284)

```diff
-       const LI = cI.then(II);
-       return cI = LI.catch((() => {})), LI
-     }
- 
-     function BI(II, LI) {
-       return JI((async () => {
-         const eI = await wI(II, LI);
-         return eI && void 0 === II.preset && await aI.d.removeItem(yI), eI
-       }))
-     }
- 
-     function hI(II, LI) {
-       return JI((async () => {
-         const eI = await (0, GI.g)(!0);
-         return !(null !== eI && void 0 === eI.preset && !await aI.d.setItem(yI, eI)) && (null === II ? (await mI(), !0) : wI(II, LI))
-       }))
+       let {
+         fullUrl: GV,
+         largeUrl: FV,
+         alt: iV,
+         onClose: lV
+       } = VV;
+       const fV = (0, kV.useRef)(null);
+       return (0, CV.v)("popup", fV, lV), (0, kV.useEffect)((() => {
+         function VV(VV) {
+           "Escape" === VV.key && (VV.stopPropagation(), lV())
+         }
+         return window.addEventListener("keydown", VV, !0), () => {
+           window.removeEventListener("keydown", VV, !0)
+         }
+       }), [lV]), (0, mV.createPortal)((0, pV.jsxs)("div", {
+         ref: fV,
+ ... (15 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L288-L297` → after: `L641-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L641-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L641-L651) · [Before (L288-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L288-L297)

```diff
-       return JI((async () => {
-         var LI;
-         const eI = null !== (LI = await aI.d.getItem(yI)) && void 0 !== LI ? LI : null;
-         return null !== eI && await wI(eI, II) ? (await aI.d.removeItem(yI), eI) : null
-       }))
-     }
-     async function zI() {
-       var II;
-       return null !== (II = await aI.d.getItem(yI)) && void 0 !== II ? II : null
-     }
+       let {
+         item: GV,
+         packUrl: FV,
+         baselineUrl: iV
+       } = VV;
+       const {
+         t: fV
+       } = (0, oV.D)(), [KV, yV] = (0, kV.useState)(50), IV = (0, kV.useRef)(!1), dV = (0, kV.useRef)(null), {
+         width: XV,
+         height: MV
+       } = lV.A.large;
```

#### 20. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L299-L303` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L653-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L653-L655) · [Before (L299-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L299-L303)

```diff
-     function dI() {
-       return JI((async () => {
-         await aI.d.removeItem(yI)
-       }))
-     }
+       function LV(VV) {
+         yV((GV => (0, DV.d)(GV + VV, 0, 100)))
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L305-L313` → after: `L657-L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L657-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L657-L724) · [Before (L305-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L305-L313)

```diff
-     function CI(II, LI, eI) {
-       return JI((async () => JSON.stringify(await (0, GI.g)()) === JSON.stringify(II) && (null === LI ? (await mI(), !0) : wI(LI, eI))))
-     }
-     async function wI(II, LI) {
-       const eI = await aI.d.setItem(GI.d, II);
-       return eI && NI(II, LI), eI
-     }
-     async function mI() {
-       await aI.d.removeItem(GI.d), (0, SI.h)(null)
+       function jV(VV) {
+         const GV = VV.currentTarget.getBoundingClientRect();
+         yV((0, DV.d)((VV.clientX - GV.left) / GV.width * 100, 0, 100))
+       }
+       return (0, UV.f)(dV, {
+         adjust: VV => {
+           LV(VV * SV)
+         },
+         setFraction: VV => {
+           yV(100 * VV)
+         },
+         endDrag: () => {}
+       }), (0, pV.jsxs)(ZV.e, {
+         level: 3,
+         surface: "raised",
+         ref: dV,
+ ... (52 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L316-L317` → after: `L727-L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L727-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L727-L741) · [Before (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L316-L317)

```diff
-     function UI() {
-       return JI(mI)
+     function HV(VV) {
+       let {
+         side: GV,
+         onClick: FV,
+         children: kV
+       } = VV;
+       return (0, pV.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${GV}`,
+         onClick: FV,
+         children: (0, pV.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: kV
+         })
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L321-L324` → after: `L757-L801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L757-L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L757-L801) · [Before (L321-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L321-L324)

```diff
-       return JI((async () => {
-         const LI = await (0, GI.g)(!0);
-         return !(null === LI || !II(LI)) && (await mI(), !0)
-       }))
+       const {
+         userContext: GV
+       } = (0, gV.e)(), [iV, lV] = (0, kV.useState)(null), [fV, KV] = (0, kV.useState)(!1), [yV, IV] = (0, kV.useState)(!1), [dV, XV] = (0, kV.useState)(null), MV = null === VV || void 0 === VV ? void 0 : VV.packId, LV = null === VV || void 0 === VV ? void 0 : VV.sourceHash;
+       return (0, kV.useEffect)((() => {
+         if (KV(!1), XV(null), void 0 === MV) return;
+         let VV = !1;
+         return Promise.all([(0, wV.hasUsableWebGpuAdapter)(), (0, NV.i)()]).then((GV => {
+           let [FV, kV] = GV;
+           var iV;
+           VV || (lV(FV), KV((null === kV || void 0 === kV || null === (iV = kV.listing) || void 0 === iV ? void 0 : iV.packId) === MV && kV.listing.sourceHash === LV))
+         })).catch((GV => {
+           console.error("Failed to check whether this shader pack can be used", GV), VV || lV(!1)
+         })), () => {
+           VV = !0
+         }
+       }), [MV, LV]), {
+ ... (29 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L327-L328` → after: `L804-L836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L804-L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L804-L836) · [Before (L327-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L327-L328)

```diff
-     function WI(II, LI) {
-       return "active" === FI(II, LI).kind
+     function hV(VV) {
+       let {
+         packUse: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, oV.D)(), {
+         webGpuUsable: kV,
+         inUse: iV,
+         busy: lV,
+         errorKey: fV,
+         use: KV
+       } = GV, yV = (0, sV.b)(), IV = iV && !yV;
+       return (0, pV.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, pV.jsxs)(XV.h, {
+ ... (17 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L331` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L839) · [Before (L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L331)

```diff
-     function FI(II, LI) {
+     function QV() {
```

#### 26. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L333-L361` → after: `L841-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L841-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L841-L912) · [Before (L333-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L333-L361)

```diff
-       if (null === II) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if ((0, KI.m)(II)) return {
-         kind: "active"
-       };
-       if (lI(II)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (eI = II.validation) || void 0 === eI ? void 0 : eI.ok) && (II.validation.failedInGame || !II.validation.fromRecheck)) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === LI) return {
- ... (13 more removed lines; see GitHub link above)
+       const {
+         t: GV
+       } = (0, oV.D)(), FV = (0, dV.useNavigatePreserveSearch)(), {
+         packId: lV
+       } = (0, iV.r)(), {
+         userContext: fV,
+         isUserContextUpdating: KV
+       } = (0, gV.e)(), [MV, jV] = (0, kV.useState)(null), [RV, wV] = (0, kV.useState)(null), [OV, tV] = (0, kV.useState)(0), qV = (0, kV.useRef)(0);
+ 
+       function AV() {
+         var VV;
+         null !== (VV = (0, dV.getPreviousLocation)()) && void 0 !== VV && VV.startsWith(cV.N) ? FV(-1) : FV(cV.N)
+       }(0, eV.e)(AV), (0, EV.b)(), (0, kV.useEffect)((() => {
+         if (KV || void 0 === lV) return;
+         const VV = ++qV.current;
+         wV(null), YV.e.getShaderPack(fV, lV).then((GV => {
+ ... (56 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L365` → after: `L916-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L916-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L916-L934) · [Before (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L365)

```diff
-       return !(0, XI.i)(II.manifest.apiVersion)
+       let {
+         item: GV,
+         favourites: FV,
+         packUse: kV
+       } = VV;
+       const iV = FV.isFavourite(GV.packId);
+       return (0, pV.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [wV.featureFlags.settings.canUseShaderPacks && (0, pV.jsx)(hV, {
+           packUse: kV
+         }), (0, pV.jsx)(XV.r, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             FV.toggle(GV.packId)
+           },
+           isLiked: !0 === iV,
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L369` → after: `L938-L1026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L938-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L938-L1026) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L369)

```diff
-       return TI ??= II.kN((0, uI.shaderPackTextures)()), TI
+       let {
+         item: GV,
+         ownerPreview: FV,
+         bloxdhubSlug: kV,
+         actions: iV
+       } = VV;
+       const {
+         t: KV
+       } = (0, oV.D)(), yV = (0, RV.p)(), IV = null === kV ? null : (0, lV.i)(kV);
+       return (0, pV.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [GV.description && (0, pV.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: GV.description
+         }), (0, pV.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+ ... (73 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L372-L374` → after: `L1029-L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1029-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L1029-L1055) · [Before (L372-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L372-L374)

```diff
-     function DI(II, LI) {
-       var eI;
-       return (null === (eI = II.validation) || void 0 === eI ? void 0 : eI.headerVersion) !== nI(LI)
+     function FG(VV) {
+       let {
+         label: GV,
+         time: FV,
+         now: kV
+       } = VV;
+       const {
+         t: iV,
+         selectedLanguage: lV
+       } = (0, oV.D)(), fV = new Date(FV);
+       let yV = fV.toLocaleDateString();
+       if (kV - FV <= 30 * KV.f) {
+         const VV = (0, oV.p)(lV.code, "shaderPackListing:timeAgo");
+         yV = iV("shaderPackListing:timeAgo", {
+           time: (0, KV.R)(VV, FV, kV)
+         })
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L378-L381` → after: `L1068-L1080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1068-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L1068-L1080) · [Before (L378-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L378-L381)

```diff
-       return JI((async () => {
-         const LI = await (0, GI.g)(!0);
-         (null !== II || null !== LI && null !== (0, KI.q)(LI)) && NI(LI, II)
-       }))
+       let {
+         item: GV,
+         className: FV
+       } = VV;
+       const {
+         t: kV
+       } = (0, lV.D)();
+       return null === GV.renderId || GV.previewsOutdated ? (0, fV.jsx)("div", {
+         className: iV()("ShaderPackPreviewsNotice", FV),
+         children: (0, fV.jsx)("span", {
+           children: kV(null === GV.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 31. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L384-L387` → after: `L1094-L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1094-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L1094-L1127) · [Before (L384-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L384-L387)

```diff
-     function MI() {
-       return JI((async () => {
-         (0, SI.h)(null)
-       }))
+     function IV(VV) {
+       let {
+         selected: GV,
+         onSelect: FV,
+         imageUrl: kV
+       } = VV;
+       const {
+         t: IV
+       } = (0, fV.D)();
+       return (0, yV.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: lV.O.map((VV => {
+           const lV = kV(VV);
+           return (0, yV.jsxs)("button", {
+             type: "button",
+             "aria-pressed": VV === GV,
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L390-L391` → after: `L1146-L1232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1146-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/197.js#L1146-L1232) · [Before (L390-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/197.js#L390-L391)

```diff
-     function NI(II, LI) {
-       null !== II && WI(II, LI) && !(0, fI.shaderPackPresetTestStopsForcing)(II) ? (0, SI.h)(null !== (0, KI.q)(II) ? "builtIn" : "active") : (0, SI.h)(null)
+     function XV(VV, GV, FV) {
+       const iV = (0, kV.useRef)(FV);
+       iV.current = FV, (0, kV.useEffect)((() => {
+         const FV = VV.current;
+         if (!GV || null === FV) return;
+         let kV = null;
+         const lV = VV => {
+             kV = null;
+             const GV = VV.touches[0];
+             1 !== VV.touches.length || !(VV.target instanceof Element) || GV.clientX < IV || GV.clientX > window.innerWidth - IV || null !== VV.target.closest(dV) || (kV = {
+               x: GV.clientX,
+               y: GV.clientY,
+               time: VV.timeStamp,
+               target: VV.target
+             })
+           },
+ ... (71 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 1. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/198.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/198.js#L2)

```diff
- export const ids = [198];
+ export const ids = [198, 207];
```

#### 2. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/198.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/198.js#L4)

```diff
-   10102: (II, LI, eI) => {
+   10409: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/198.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/198.js#L6)

```diff
-       loadPageShaderPackCompiler: () => vL
+       SHADER_PACK_PRESETS: () => yV,
+       isShaderPackPreset: () => IV,
+       loadShaderPackPreset: () => XV,
+       shippedPresetOf: () => dV,
+       toStoredPreset: () => MV,
+       turnOffFailedPreset: () => jV,
+       withCurrentPreset: () => LV
```

#### 4. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L8-L44` → after: `L14-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L14-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/198.js#L14-L63) · [Before (L8-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/198.js#L8-L44)

```diff
-     var AI = {};
-     eI.r(AI), eI.d(AI, {
-       fII: () => XI,
-       Bx: () => aI,
-       default: () => RI,
-       iLI: () => KI,
-       VLI: () => SI,
-       initSync: () => rI,
-       we: () => fI,
-       Cx: () => GI,
-       ELI: () => uI,
-       xLI: () => yI,
-       gM: () => TI,
-       YLI: () => HI,
-       kN: () => vI,
-       rLI: () => cI
- ... (21 more removed lines; see GitHub link above)
+     var kV = FV(10372),
+       iV = FV(10411),
+       lV = FV(10419),
+       fV = FV(1274),
+       KV = FV(5868);
+     const yV = ["low", "high", "ultra"];
+ 
+     function IV(VV) {
+       return yV.includes(VV)
+     }
+ 
+     function dV(VV) {
+       return IV(VV.preset) ? VV.preset : void 0
+     }
+     async function XV(VV) {
+       const {
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L46-L151` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L65-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/198.js#L65-L67) · [Before (L46-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/198.js#L46-L151)

```diff
-       }
-       get features() {
-         const II = EI.XbkQ(this.__wbg_ptr);
-         var LI = pI(II[0], II[1]);
-         return EI.gSld(II[0], 4 * II[1], 4), LI
-       }
-       get hooks() {
-         const II = EI.pTAb(this.__wbg_ptr);
-         var LI = zI(II[0], II[1]).slice();
-         return EI.gSld(II[0], 1 * II[1], 1), LI
-       }
-       mapValidationMessage(II, LI, eI, AI, XI) {
-         let aI, KI;
-         try {
-           const GI = EI.vgLj(this.__wbg_ptr, II, LI, eI, hI(AI), hI(XI));
-           var SI = GI[0],
- ... (90 more removed lines; see GitHub link above)
+       }, null)
+     }
+     async function RV(VV) {
```

#### 6. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L153-L510` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/198.js#L69) · [Before (L153-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/198.js#L153-L510)

```diff
-         const GI = OI(II, EI.DBgo),
-           uI = xI,
-           yI = DI(LI, EI.DBgo),
-           TI = xI,
-           HI = OI(eI, EI.DBgo),
-           vI = xI,
-           cI = DI(AI, EI.DBgo),
-           JI = xI,
-           BI = function(II, LI) {
-             const eI = LI(1 * II.length, 1) >>> 0;
-             return WI().set(II, eI / 1), xI = II.length, eI
-           }(XI, EI.DBgo),
-           hI = xI,
-           pI = EI.l8lV(GI, uI, yI, TI, HI, vI, cI, JI, BI, hI);
-         var SI = pI[0],
-           fI = pI[1];
- ... (342 more removed lines; see GitHub link above)
+         return MV(await XV(VV), null, VV)
```

#### 7. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L512-L606` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L71-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/198.js#L71-L77) · [Before (L512-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/198.js#L512-L606)

```diff
-         throw eI instanceof WebAssembly.RuntimeError && KL.add(II), eI
-       }
-     }
- 
-     function fL(II) {
-       let LI = aL.get(II);
-       if (!LI) {
-         let eI, AI;
-         LI = {
-           Bx: (LI, eI) => SL(II, (() => function(II, LI, eI) {
-             const AI = II.Bx(LI.map((II => II.path)), LI.map((II => II.source)), ...AL(eI), eI.aliases.map((II => II.name)), eI.aliases.map((II => II.texture)), eI.aliases.map((II => II.kind)));
-             let XI = !1;
-             try {
-               const II = AI.validationModuleCodes,
-                 LI = Array.from(AI.validationModuleKeys, ((LI, eI) => ({
-                   key: (0, oI.j)(LI),
- ... (79 more removed lines; see GitHub link above)
+         return console.error(`Failed to load shader pack preset ${VV}`, GV), null
+       }
+     }
+ 
+     function eV(VV, GV) {
+       const FV = Object.keys(VV.files);
+       return JSON.stringify(VV.manifest) === JSON.stringify(GV.manifest) && FV.length === Object.keys(GV.files).length && FV.every((FV => Object.hasOwn(GV.files, FV) && VV.files[FV] === GV.files[FV]))
```

#### 8. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L609-L647` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/198.js#L80) · [Before (L609-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/198.js#L609-L647)

```diff
-   10116: (II, LI, eI) => {
-     II.exports = eI.p + "static/media/bloxd_wasm_shader_pack_bg.e5a7eadbf1b8ddceb204.wasm"
-   },
-   10110: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => KI
-     });
-     var AI = eI(3263);
-     const XI = {
-       bloxd_wasm: () => "41ae748d997eb95d68b16644fe095d771e5af79406b90bcfbe0c7739217aadea",
-       bloxd_wasm_client: () => "4f05507a3163c9064c5390a99f1eed9c8e3ed6cad54e97c8366cbe58ef8eefc7",
-       bloxd_wasm_workers: () => "216cb6ea49d65edf1573b2acb70e83ac98f4893ec6d868f83766d49b97b514bc",
-       bloxd_wasm_models: () => "ce3f20827477061bd38e91919f31f69ddf5f63954c1bb5a71862be113d24ca48",
-       bloxd_wasm_webgpu: () => "215b9fce81f96f024a3e02e474d85a82191dc3d53b0a04c05587d30973d69c5e",
-       bloxd_wasm_webgl: () => "aa9b1155bcfef1821d46a4c5ed09c54531e8ce0f35fa697681ac06e0069e9498",
-       bloxd_wasm_webgl1: () => "1d97cb9a46c78d80f3988de9e33db874bbd2f7cd537f2b9410e45296355854e4",
- ... (23 more removed lines; see GitHub link above)
+   10372: (VV, GV, FV) => {
```

#### 9. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L650-L652` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/198.js#L83) · [Before (L650-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/198.js#L650-L652)

```diff
-       f: () => FI,
-       i: () => mI,
-       j: () => wI
+       c: () => dV
```

#### 10. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L654-L666` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/198.js#L85-L88) · [Before (L654-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/198.js#L654-L666)

```diff
-     var AI = eI(5735);
-     const XI = 8,
-       aI = 3,
-       KI = 1,
-       SI = 2,
-       fI = 4,
-       GI = 8,
-       uI = 16,
-       yI = 32,
-       TI = 64,
-       HI = 128,
-       vI = 256,
-       cI = 512,
+     var kV = FV(8124),
+       iV = FV(8120),
+       lV = FV(6159);
+     const fV = 33554432,
```

#### 11. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L668-L688` → after: `L90-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L90-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/198.js#L90-L197) · [Before (L668-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/198.js#L668-L688)

```diff
-       BI = 2048,
-       hI = 16384,
-       pI = 32768,
-       zI = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", AI.k, AI.g];
- 
-     function dI(II) {
-       if (!II) return 0;
-       const LI = zI.indexOf(II);
-       if (LI <= 0) throw new Error(`"${II}" is not a shader pack hook function`);
-       return LI
-     }
- 
-     function CI(II) {
-       if (0 === II) return null;
-       const LI = zI[II];
-       if (void 0 === LI) throw new Error(`${II} is not a shader pack hook function id`);
- ... (5 more removed lines; see GitHub link above)
+       yV = 65536;
+     async function IV(VV) {
+       const GV = (0, lV.k)(VV);
+       if (GV) {
+         if (GV.size > fV) throw new lV.b("shaderPack:loadZipTooBig", {
+           megabytes: String(fV / 1048576)
+         });
+         return async function(VV) {
+           return XV((0, lV.e)(VV, KV).map((GV => ({
+             path: GV.path,
+             read: FV => (0, lV.i)(VV, GV, FV)
+           }))))
+         }(new Uint8Array(await GV.arrayBuffer()))
+       }
+       return XV(VV.map((VV => ({
+         path: (0, lV.h)(VV),
+ ... (92 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L690-L764` → after: `L199-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L199-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/198.js#L199-L255) · [Before (L690-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/198.js#L690-L764)

```diff
-         strict: II >= LI,
-         program: AI.d[II % LI]
-       }
-     }
- 
-     function mI(II) {
-       return Number(II.strict) * AI.d.length + AI.d.indexOf(II.program)
-     }
- 
-     function UI(II) {
-       return "" === II ? [] : II.split(" ")
-     }
- 
-     function sI(II) {
-       if (null === II) return 0;
-       if (II === AI.k) return vI;
- ... (59 more removed lines; see GitHub link above)
+         manifest: IV,
+         files: LV
+       }
+     }
+ 
+     function MV(VV, GV) {
+       try {
+         return new TextDecoder("utf-8", {
+           fatal: !0
+         }).decode(VV)
+       } catch (FV) {
+         throw new lV.b("shaderPack:loadNotUtf8", {
+           path: GV
+         }, {
+           cause: FV
+         })
+ ... (41 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L766` → after: `L257-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L257-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/198.js#L257-L391) · [Before (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/198.js#L766)

```diff
-       }))
+       }
+     }
+ 
+     function jV(VV) {
+       return Object.keys(VV.files).map((GV => ({
+         path: GV,
+         source: VV.files[GV]
+       })))
+     }
+     let RV = Promise.resolve();
+ 
+     function eV(VV) {
+       const GV = RV.then(VV);
+       return RV = GV.catch((() => {})), GV
+     }
+ 
+ ... (119 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/199.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/199.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93)

#### 1. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L2)

```diff
- export const ids = [199, 301];
+ export const ids = [199];
```

#### 2. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L4)

```diff
-   41434: (II, LI, eI) => {
+   10375: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => aI,
-       reportCappedWasmFailure: () => fI,
-       reportUncappedWasmFailure: () => SI,
-       reportWasmCrash: () => XI,
-       reportWasmFailure: () => KI
+       loadPageShaderPackCompiler: () => jG
```

#### 4. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L12-L15` → after: `L8-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L8-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L8-L111) · [Before (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L12-L15)

```diff
-     var AI = eI(2337);
- 
-     function XI(II) {
-       (0, AI.reportClientError)("wasm_load", II.message, II.code)
+     var kV = {};
+     FV.r(kV), FV.d(kV, {
+       wVV: () => iV,
+       eW: () => lV,
+       default: () => nV,
+       zGV: () => fV,
+       bGV: () => KV,
+       initSync: () => HV,
+       EG: () => yV,
+       wW: () => IV,
+       hGV: () => dV,
+       QGV: () => XV,
+       aU: () => MV,
+       VFV: () => LV,
+       mJ: () => jV,
+       GFV: () => RV
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L19-L22` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L114-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L114-L131) · [Before (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L19-L22)

```diff
-     function KI(II, LI, eI, XI) {
-       (0, AI.reportClientError)(II, LI, eI, !1, AI.MAX_ERRORS_PER_VISIT, {
-         context: XI
-       })
+     function lV(VV, GV, FV, kV, lV, fV, KV) {
+       const yV = CV(VV, vV.QlMB),
+         IV = SV,
+         dV = CV(GV, vV.QlMB),
+         XV = SV,
+         MV = CV(FV, vV.QlMB),
+         LV = SV,
+         jV = DV(kV, vV.QlMB),
+         RV = SV,
+         eV = CV(lV, vV.QlMB),
+         gV = SV,
+         YV = CV(fV, vV.QlMB),
+         wV = SV,
+         oV = CV(KV, vV.QlMB),
+         OV = SV,
+         tV = vV.kg65(yV, IV, dV, XV, MV, LV, jV, RV, eV, gV, YV, wV, oV, OV);
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L25-L28` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L134-L137) · [Before (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L25-L28)

```diff
-     function SI(II, LI, eI, XI) {
-       (0, AI.reportClientError)(II, LI, eI, !1, 1 / 0, {
-         context: XI
-       })
+     function fV() {
+       const VV = vV.qnqa();
+       var GV = wV(VV[0], VV[1]);
+       return vV.wUum(VV[0], 4 * VV[1], 4), GV
```

#### 7. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L31-L34` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L140-L143) · [Before (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L31-L34)

```diff
-     function fI(II, LI, eI, XI) {
-       (0, AI.reportClientError)(II, LI, eI, !1, aI, {
-         context: XI
-       })
+     function KV() {
+       const VV = vV.uOV9();
+       var GV = wV(VV[0], VV[1]);
+       return vV.wUum(VV[0], 4 * VV[1], 4), GV
```

#### 8. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L47` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L147) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L47)

```diff
-       return KI()('(()=>{var II={d:(LI,eI)=>{for(var AI in eI)II.o(eI,AI)&&!II.o(LI,AI)&&Object.defineProperty(LI,AI,{enumerable:!0,get:eI[AI]})},o:(II,LI)=>Object.prototype.hasOwnProperty.call(II,LI),r:II=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(I … [truncated]
+       vV.xdOX()
```

#### 9. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L54-L61` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L150-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L150-L173) · [Before (L54-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L54-L61)

```diff
-     function TI() {
-       return yI ??= (async () => (0, GI.e)((() => (0, fI.z)(new URL(new URL(new eI.U(eI(41464)).href, globalThis.location?.href).href), (0, uI.b)("bloxd_wasm_textures", "optional")))))().catch((II => {
-         throw function(II, LI) {
-           return new Error(`${II}: ${LI instanceof Error?`${LI.name}: ${LI.message}`:String(LI)}`, {
-             cause: LI
-           })
-         }((0, fI.B)(II), II)
-       })), yI
+     function IV(VV, GV, FV, kV, iV) {
+       let lV, fV;
+       try {
+         const IV = CV(VV, vV.QlMB),
+           dV = SV,
+           XV = DV(GV, vV.QlMB),
+           MV = SV,
+           LV = CV(FV, vV.QlMB),
+           jV = SV,
+           RV = DV(kV, vV.QlMB),
+           eV = SV,
+           gV = function(VV, GV) {
+             const FV = GV(1 * VV.length, 1) >>> 0;
+             return pV().set(VV, FV / 1), SV = VV.length, FV
+           }(iV, vV.QlMB),
+           YV = SV,
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L69` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L177-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L177-L183) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L69)

```diff
-       return "undefined" === typeof WebAssembly
+       let VV, GV;
+       try {
+         const FV = vV.MqZC();
+         return VV = FV[0], GV = FV[1], qV(FV[0], FV[1])
+       } finally {
+         vV.wUum(VV, GV, 1)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L76` → after: `L187-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L187-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L187-L196) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L76)

```diff
-       return "" === II ? [] : II.split("\0")
+       let GV, FV;
+       try {
+         const lV = vV.lGIy(VV);
+         var kV = lV[0],
+           iV = lV[1];
+         if (lV[3]) throw kV = 0, iV = 0, UV(lV[2]);
+         return GV = kV, FV = iV, qV(kV, iV)
+       } finally {
+         vV.wUum(GV, FV, 1)
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L79-L81` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L199-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L199-L200) · [Before (L79-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L79-L81)

```diff
-     function zI(II) {
-       if ("" !== II)
-         for (const LI of II.split("\n")) console.error(LI)
+     function MV() {
+       return vV.Yu3P() >>> 0
```

#### 13. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L84-L129` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L203-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L203-L210) · [Before (L84-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L84-L129)

```diff
-     function dI(II, LI) {
-       return async function(II, LI) {
-         const eI = Object.keys(II),
-           AI = [],
-           XI = new Map,
-           aI = new Uint32Array(eI.length);
-         for (const [KI, SI] of eI.entries()) {
-           const {
-             url: LI
-           } = II[SI];
-           XI.has(LI) || (XI.set(LI, AI.length), AI.push(LI)), aI[KI] = XI.get(LI)
-         }
-         return {
-           sources: await LI(AI),
-           names: eI.join("\0"),
-           sourceOfName: aI
- ... (30 more removed lines; see GitHub link above)
+     function LV() {
+       let VV, GV;
+       try {
+         const FV = vV.w72j();
+         return VV = FV[0], GV = FV[1], qV(FV[0], FV[1])
+       } finally {
+         vV.wUum(VV, GV, 1)
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L133-L134` → after: `L214-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L214-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L214-L227) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L133-L134)

```diff
-       const eI = JI.n.from(II, LI ? JI.k.Optional : JI.k.Error);
-       return eI.code !== JI.k.Fetch && eI.code !== JI.k.Error && (0, vI.g)(eI.message), eI
+       let FV, kV;
+       try {
+         const fV = CV(VV, vV.QlMB),
+           KV = SV,
+           yV = DV(GV, vV.QlMB),
+           IV = SV,
+           dV = vV.HpGo(fV, KV, yV, IV);
+         var iV = dV[0],
+           lV = dV[1];
+         if (dV[3]) throw iV = 0, lV = 0, UV(dV[2]);
+         return FV = iV, kV = lV, qV(iV, lV)
+       } finally {
+         vV.wUum(FV, kV, 1)
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L138-L144` → after: `L231-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L231-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L231-L239) · [Before (L138-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L138-L144)

```diff
-       return II.message ? new Error(`the texture worker failed: ${II.message}`) : new JI.n(JI.k.Load, "the texture worker failed to start")
-     }
-     class mI {
-       constructor(II) {
-         this.worker = II, this.failure = void 0, this.abandonStep = null, II.addEventListener("error", (II => {
-           II.preventDefault(), this.failure ??= wI(II)
-         }))
+       let GV, FV;
+       try {
+         const lV = vV.fIqL(YV(VV));
+         var kV = lV[0],
+           iV = lV[1];
+         if (lV[3]) throw kV = 0, iV = 0, UV(lV[2]);
+         return GV = kV, FV = iV, qV(kV, iV)
+       } finally {
+         vV.wUum(GV, FV, 1)
```

#### 16. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L146-L185` → after: `L241-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L241-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L241-L268) · [Before (L146-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L146-L185)

```diff
-       static async generateRequired(II, LI, eI, aI) {
-         let KI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : JI.d,
-           fI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const GI = function() {
-           if (cI()) return "this browser has no WebAssembly";
-           const II = (0, HI.m)();
-           return "compile" === II || "instantiate" === II ? `the core wasm didn't load here (${(0,HI.d)()})` : null
-         }();
-         if (null !== GI) throw CI(new JI.n(JI.k.Load, GI), !1);
-         let uI;
-         const yI = new AbortController;
-         try {
-           uI = new mI(function() {
-             try {
-               return new SI
-             } catch (II) {
- ... (24 more removed lines; see GitHub link above)
+     }
+ 
+     function eV() {
+       return {
+         __proto__: null,
+         nWJT: {
+           __proto__: null,
+           K6OH: function(VV, GV) {
+             return YV(Error(qV(VV, GV)))
+           },
+           IRtz: function(VV) {
+             return null === aV(VV)
+           },
+           iYcr: function(VV) {
+             return "string" === typeof aV(VV)
+           },
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L187-L204` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L270-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L270-L273) · [Before (L187-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L187-L204)

```diff
-                 for (const HI in II) {
-                   const LI = II[HI];
-                   KI.push(aI(HI));
-                   const eI = (LI.transTex ? 1 : 0) | (LI.HT ? 2 : 0) | (LI.particlesIgnoreBlack ? 4 : 0),
-                     AI = "string" === typeof LI.itemTexture ? aI(LI.itemTexture) : 4294967295,
-                     XI = `${eI},${AI}`,
-                     yI = LI.textureInfo,
-                     TI = fI.get(yI);
-                   if ((null === TI || void 0 === TI ? void 0 : TI.fields) !== XI)
-                     if (fI.set(yI, {
-                         entry: uI++,
-                         fields: XI
-                       }), KI.push(1, eI, AI), "string" === typeof yI) KI.push(1, aI(yI));
-                     else if (Array.isArray(yI)) {
-                     KI.push(3, yI.length);
-                     for (const II of yI) "string" === typeof II ? KI.push(0, aI(II)) : "number" === typeof II ? (KI.push(2, SI.length), SI.push(II)) : (KI.push(1), GI(II, HI))
- ... (2 more removed lines; see GitHub link above)
+                 for (; fV < kV; fV++) {
+                   const GV = VV.charCodeAt(fV);
+                   if (GV > 127) break;
+                   lV[iV + fV] = GV
```

#### 18. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L206-L214` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L275-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L275-L278) · [Before (L206-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L206-L214)

```diff
-                 const yI = [];
-                 for (const HI in LI) yI.push(aI(HI), LI[HI]);
-                 const TI = new Uint32Array(eI.map(aI));
-                 return {
-                   strings: AI.join("\0"),
-                   blocks: new Uint32Array(KI),
-                   numbers: new Float64Array(SI),
-                   index: new Uint32Array(yI),
-                   armour: TI
+                 if (fV !== kV) {
+                   0 !== fV && (VV = VV.slice(fV)), iV = FV(iV, kV, kV = fV + 3 * VV.length, 1) >>> 0;
+                   const GV = pV().subarray(iV + fV, iV + kV);
+                   fV += rV.encodeInto(VV, GV).written, iV = FV(iV, kV, fV, 1) >>> 0
```

#### 19. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L216-L255` → after: `L280-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L280-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L280-L301) · [Before (L216-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L216-L255)

```diff
-               }(II, LI, AI.f.map(XI.c));
-               return {
-                 inputs: aI,
-                 sources: await dI(eI, yI.signal)
-               }
-             })(),
-             [vI, {
-               inputs: cI,
-               sources: hI
-             }] = await Promise.all([GI, HI]),
-             pI = [cI.blocks.buffer, cI.numbers.buffer, cI.index.buffer, cI.armour.buffer, hI.sourceOfName.buffer];
-           for (const II of hI.sources) pI.push(II.buffer);
-           const CI = [],
-             {
-               assets: wI,
-               layerCap: UI,
- ... (24 more removed lines; see GitHub link above)
+                 return SV = fV, iV
+               }(kV, vV.QlMB, vV.nGzW),
+               fV = SV;
+             tV().setInt32(VV + 4, fV, !0), tV().setInt32(VV + 0, lV, !0)
+           },
+           fy9Q: function(VV, GV) {
+             throw new Error(qV(VV, GV))
+           },
+           PPuh: function(VV, GV) {
+             return aV(VV).charCodeAt(GV >>> 0)
+           },
+           Cso0: function(VV, GV) {
+             console.error(qV(VV, GV))
+           },
+           e00S: function(VV) {
+             return aV(VV).length
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L340` → after: `L319-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L319-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L319-L323) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L340)

```diff
-       return LI > 0 ? `${II}, its module's memory ${Math.round(LI/2**20)} MiB` : II
+       VV >>>= 0;
+       const FV = tV(),
+         kV = [];
+       for (let iV = VV; iV < VV + 4 * GV; iV += 4) kV.push(UV(FV.getUint32(iV, !0)));
+       return kV
```

#### 21. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L352-L353` → after: `L326-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L326-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L326-L349) · [Before (L352-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L352-L353)

```diff
-     function aI(II) {
-       return (II / XI).toFixed(1)
+     function oV(VV, GV) {
+       return VV >>>= 0, pV().subarray(VV / 1, VV / 1 + GV)
+     }
+     let OV = null;
+ 
+     function tV() {
+       return null !== OV && OV.buffer === vV.memory.buffer || (OV = new DataView(vV.memory.buffer)), OV
+     }
+ 
+     function qV(VV, GV) {
+       return function(VV, GV) {
+         uV += GV, uV >= EV && (JV = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), JV.decode(), uV = GV);
+         return JV.decode(pV().subarray(VV, VV + GV))
+ ... (8 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L366-L368` → after: `L353-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L353-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L353-L368) · [Before (L366-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L366-L368)

```diff
-       if (II instanceof WebAssembly.RuntimeError) return !0;
-       const LI = II instanceof Error ? II.stack : void 0;
-       return "string" === typeof LI && XI.test(LI)
+       return BV[VV]
+     }
+     let BV = new Array(1024).fill(void 0);
+     BV.push(void 0, null, !0, !1);
+     let mV = BV.length;
+ 
+     function DV(VV, GV) {
+       const FV = GV(4 * VV.length, 4) >>> 0;
+       return (null !== TV && 0 !== TV.byteLength || (TV = new Uint32Array(vV.memory.buffer)), TV).set(VV, FV / 4), SV = VV.length, FV
+     }
+ 
+     function CV(VV, GV) {
+       const FV = GV(4 * VV.length, 4) >>> 0,
+         kV = tV();
+       for (let iV = 0; iV < VV.length; iV++) kV.setUint32(FV + 4 * iV, YV(VV[iV]), !0);
+       return SV = VV.length, FV
```

#### 23. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L373-L380` → after: `L372-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L372-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L372-L389) · [Before (L373-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L373-L380)

```diff
-       var LI;
-       let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(II instanceof Error) || !KI.test(II.message)) return {};
-       if (!("detached" in eI)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, AI.P)(null === (LI = (0, AI.J)(eI, "detached")) || void 0 === LI ? void 0 : LI.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       const GV = aV(VV);
+       return function(VV) {
+         VV < 1028 || (BV[VV] = mV, mV = VV)
+       }(VV), GV
+     }
+     let JV = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+       fatal: !0
+     });
+     JV.decode();
+     const EV = 2146435072;
+     let uV = 0;
+     const rV = new TextEncoder;
+     "encodeInto" in rV || (rV.encodeInto = function(VV, GV) {
+       const FV = rV.encode(VV);
+       return GV.set(FV), {
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L386-L396` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L399-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L399-L405) · [Before (L386-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L386-L396)

```diff
-       let LI = "[object Object]";
-       try {
-         LI = String(II)
-       } catch {}
-       if ("[object Object]" !== LI) return LI;
-       try {
-         var eI, AI;
-         return null !== (eI = null === (AI = JSON.stringify(II)) || void 0 === AI ? void 0 : AI.slice(0, fI)) && void 0 !== eI ? eI : LI
-       } catch {
-         return LI
-       }
+       if (void 0 !== vV) return vV;
+       void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
+         module: VV
+       } = VV) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const GV = eV();
+       VV instanceof WebAssembly.Module || (VV = new WebAssembly.Module(VV));
+       return PV(new WebAssembly.Instance(VV, GV), VV)
```

#### 25. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L398-L406` → after: `L407-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L407-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L407-L421) · [Before (L398-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L398-L406)

```diff
-   },
-   41428: II => {
-     II.exports = function(II, LI, eI, AI) {
-       var XI = self || window;
-       try {
-         try {
-           var aI;
-           try {
-             aI = new XI.Blob([II])
+     async function nV(VV) {
+       if (void 0 !== vV) return vV;
+       void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
+         module_or_path: VV
+       } = VV) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+       const GV = eV();
+       ("string" === typeof VV || "function" === typeof Request && VV instanceof Request || "function" === typeof URL && VV instanceof URL) && (VV = fetch(VV));
+       const {
+         instance: FV,
+         module: kV
+       } = await async function(VV, GV) {
+         if ("function" === typeof Response && VV instanceof Response) {
+           if (!VV.ok) throw new Error(`failed to fetch Wasm: ${VV.status} ${VV.statusText} fetching '${VV.url}'`);
+           if ("function" === typeof WebAssembly.instantiateStreaming) try {
+             return await WebAssembly.instantiateStreaming(VV, GV)
```

#### 26. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L408` → after: `L423-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L423-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L423-L432) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L408)

```diff
-             (aI = new(XI.BlobBuilder || XI.WebKitBlobBuilder || XI.MozBlobBuilder || XI.MSBlobBuilder)).append(II), aI = aI.getBlob()
+             if (! function(VV) {
+                 switch (VV) {
+                   case "basic":
+                   case "cors":
+                   case "default":
+                     return !0
+                 }
+                 return !1
+               }(VV.type) || "application/wasm" === VV.headers.get("Content-Type")) throw FV;
+             console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", FV)
```

#### 27. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L410-L415` → after: `L434-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L434-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L434-L441) · [Before (L410-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L410-L415)

```diff
-           var KI = XI.URL || XI.webkitURL,
-             SI = KI.createObjectURL(aI),
-             fI = new XI[LI](SI, eI);
-           return KI.revokeObjectURL(SI), fI
-         } catch (GI) {
-           return new XI[LI]("data:application/javascript,".concat(encodeURIComponent(II)), eI)
+           const kV = await VV.arrayBuffer();
+           return await WebAssembly.instantiate(kV, GV)
+         } {
+           const FV = await WebAssembly.instantiate(VV, GV);
+           return FV instanceof WebAssembly.Instance ? {
+             instance: FV,
+             module: VV
+           } : FV
```

#### 28. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L417-L419` → after: `L443-L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L443-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L443-L453) · [Before (L417-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L417-L419)

```diff
-       } catch (GI) {
-         if (!AI) throw Error("Inline worker is not supported");
-         return new XI[LI](AI, eI)
+       }(await VV, GV);
+       return PV(FV, kV)
+     }
+     var xV = FV(3376),
+       sV = FV(10381);
+     class NV extends Error {
+       stage;
+       constructor(VV, GV) {
+         super((0, xV.F)(VV, GV), {
+           cause: GV
+         }), this.name = "BloxdShaderPackWasmLoadError", this.stage = VV
```

#### 29. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L422-L434` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L456-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L456-L457) · [Before (L422-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L422-L434)

```diff
-   },
-   41464: (II, LI, eI) => {
-     II.exports = eI.p + "static/media/bloxd_wasm_textures_bg.18745d4b44e351f8b357.wasm"
-   },
-   41455: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => fI,
-       h: () => GI,
-       j: () => uI,
-       l: () => aI
-     });
-     var AI = eI(3275);
-     let XI = null;
+     let zV = null,
+       bV = null;
```

#### 30. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L437-L443` → after: `L460-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L460-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L460-L465) · [Before (L437-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L437-L443)

```diff
-       if (null === XI) {
-         const II = (0, AI.e)((II => {
-           II()
-         }));
-         XI = {
-           core: II,
-           optional: II
+       return zV ? Promise.resolve(zV) : (bV || (bV = async function() {
+         let VV;
+         try {
+           VV = await (0, xV.I)(new FV.U(FV(10384)), (0, sV.e)("bloxd_wasm_shader_pack", "optional"))
+         } catch (GV) {
+           throw new NV((0, xV.N)(GV), GV)
```

#### 31. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L445` → after: `L467-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L467-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L467-L477) · [Before (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L445)

```diff
-       }
+         try {
+           await nV({
+             module_or_path: VV
+           })
+         } catch (GV) {
+           throw new NV("instantiate", GV)
+         }
+         return zV = kV, zV
+       }(), bV.then(void 0, (() => {
+         bV = null
+       }))), bV)
```

#### 32. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L449-L454` → after: `L482-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L482-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L482-L492) · [Before (L449-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L449-L454)

```diff
-       return (0, AI.e)((LI => {
-         const eI = () => {
-           LI()
-         };
-         (0, AI.n)(II, eI, eI)
-       }))
+       let [GV, FV, kV, iV] = VV;
+       const lV = {
+         file: GV,
+         line: FV,
+         message: kV
+       };
+       return iV && (lV.variants = iV.map(QV.l)), lV
+     }
+ 
+     function GG(VV) {
+       return JSON.parse(VV).map(VG)
```

#### 33. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L458-L468` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L496-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L496-L497) · [Before (L458-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L458-L468)

```diff
-       return (0, AI.e)(((eI, XI) => {
-         const aI = () => {
-           let II;
-           try {
-             II = LI()
-           } catch (aI) {
-             return void XI(aI)
-           }(0, AI.n)(II, eI, XI)
-         };
-         (0, AI.n)(II, aI, aI)
-       }))
+       if (!Number.isInteger(VV) || VV < 0 || VV > 4294967295) throw new Error(`${GV} ${VV} is not a whole number from 0 to 4294967295`);
+       return VV
```

#### 34. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L472-L474` → after: `L501-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L501-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L501-L513) · [Before (L472-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L472-L474)

```diff
-       if (null === XI) return II();
-       const LI = SI(XI.core, II);
-       return XI.core = KI(LI), LI
+       return [VV.named.map((VV => VV.name)), Uint32Array.from(VV.named, (VV => FG(VV.id, "Texture ID")))]
+     }
+     const iG = new WeakMap;
+     const lG = new WeakMap,
+       fG = new WeakSet;
+ 
+     function KG(VV, GV) {
+       if (fG.has(VV)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return GV()
+       } catch (FV) {
+         throw FV instanceof WebAssembly.RuntimeError && fG.add(VV), FV
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L478-L492` → after: `L517-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L517-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L517-L536) · [Before (L478-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L478-L492)

```diff
-       if (null === XI) return II();
-       const LI = XI.optional,
-         eI = SI((0, AI.e)((II => {
-           const eI = () => {
-               II()
-             },
-             aI = () => {
-               (0, AI.n)((0, AI.e)((II => {
-                 const LI = () => {
-                   const eI = XI?.core;
-                   if (void 0 === eI) return void II();
-                   const aI = () => {
-                     XI?.core === eI ? II() : LI()
-                   };
-                   (0, AI.n)(eI, aI, aI)
+       let GV = lG.get(VV);
+       if (!GV) {
+         let FV, kV;
+         GV = {
+           eW: (GV, FV) => KG(VV, (() => function(VV, GV, FV) {
+             const kV = VV.eW(GV.map((VV => VV.path)), GV.map((VV => VV.source)), ...kG(FV), FV.aliases.map((VV => VV.name)), FV.aliases.map((VV => VV.texture)), FV.aliases.map((VV => VV.kind)));
+             let iV = !1;
+             try {
+               const VV = kV.validationModuleCodes,
+                 GV = Array.from(kV.validationModuleKeys, ((GV, FV) => ({
+                   key: (0, QV.l)(GV),
+                   code: VV[FV]
+                 }))),
+                 FV = {
+                   errors: GG(kV.FFV),
+                   offInStrict: GG(kV.kFV),
+ ... (4 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L494-L499` → after: `L538-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L538-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L538-L579) · [Before (L494-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L494-L499)

```diff
-                 LI()
-               })), eI, eI)
-             };
-           (0, AI.n)(LI, aI, aI)
-         })), II);
-       return XI.optional = KI(eI), eI
+               return GV.forEach(((VV, GV) => {
+                 iG.set(VV, {
+                   pack: kV,
+                   index: GV
+                 })
+               })), iV = GV.length > 0, FV
+             } finally {
+               iV || kV.free()
+             }
+           }(VV, GV, FV))),
+           mapValidationMessage: (GV, FV) => {
+             const kV = iG.get(GV);
+             if (!kV) throw new Error("mapValidationMessage takes a validation module this compiler made");
+             return VG(JSON.parse(KG(VV, (() => kV.pack.mapValidationMessage(kV.index, FV.lineNum, FV.linePos, FV.message, FV.type)))))
+           },
+           wW: GV => KG(VV, (() => function(VV, GV) {
+ ... (26 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L503` → after: `L588-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L588-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L588-L606) · [Before (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L503)

```diff
-       return null !== XI
+       return LG ??= async function() {
+         if ("undefined" === typeof WebAssembly) return RG("unsupported", "This browser has no WebAssembly"), null;
+         const VV = (0, XG.e)().then((() => !0), (VV => (console.error("Could not load the shader pack textures, so shader packs can't run", VV), !1)));
+         try {
+           await (0, dG.p)();
+           const GV = await async function() {
+             let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hV;
+             return yG(await VV())
+           }();
+           return await VV ? GV : null
+         } catch (GV) {
+           const VV = GV instanceof Error ? GV.message : String(GV);
+           return RG(IG.c[GV instanceof NV ? GV.stage : "instantiate"], VV), null
+         }
+       }(), LG
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L506` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L609-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L609-L612) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L506)

```diff
-   10110: (II, LI, eI) => {
+   10384: (VV, GV, FV) => {
+     VV.exports = FV.p + "static/media/bloxd_wasm_shader_pack_bg.934481e0116f595f5c00.wasm"
+   },
+   10381: (VV, GV, FV) => {
```

#### 39. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L508` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L614) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L508)

```diff
-       b: () => KI
+       e: () => fV
```

#### 40. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L510` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L616) · [Before (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L510)

```diff
-     var AI = eI(3263);
+     var kV = FV(3376);
```

#### 41. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L512-L523` → after: `L618-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L618-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L618-L629) · [Before (L512-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L512-L523)

```diff
-       bloxd_wasm: () => "41ae748d997eb95d68b16644fe095d771e5af79406b90bcfbe0c7739217aadea",
-       bloxd_wasm_client: () => "4f05507a3163c9064c5390a99f1eed9c8e3ed6cad54e97c8366cbe58ef8eefc7",
-       bloxd_wasm_workers: () => "216cb6ea49d65edf1573b2acb70e83ac98f4893ec6d868f83766d49b97b514bc",
-       bloxd_wasm_models: () => "ce3f20827477061bd38e91919f31f69ddf5f63954c1bb5a71862be113d24ca48",
-       bloxd_wasm_webgpu: () => "215b9fce81f96f024a3e02e474d85a82191dc3d53b0a04c05587d30973d69c5e",
-       bloxd_wasm_webgl: () => "aa9b1155bcfef1821d46a4c5ed09c54531e8ce0f35fa697681ac06e0069e9498",
-       bloxd_wasm_webgl1: () => "1d97cb9a46c78d80f3988de9e33db874bbd2f7cd537f2b9410e45296355854e4",
-       bloxd_wasm_replay: () => "d5a85dd719e2785bcaba0f10922dd299af9daf6a6b09b2f1bb256d398ae4063b",
-       bloxd_wasm_recorder: () => "9d99761186d18cc043e759de6804b6dc855cb707add0965578ad185706893632",
-       bloxd_wasm_anim: () => "6f849d9c182c0faa0be396880417f5e7c4a2bfce458771d023d8e2f35abddcd6",
-       bloxd_wasm_textures: () => "b6a16d90710ed98f0b18fdc4649b0217140e4edf8c7ece8b5e55185a590f7024",
-       bloxd_wasm_shader_pack: () => "80947b7b0efa3c4d5c4968979c77c82288f6c3c1804f29e66d000b365e44bb13"
+       bloxd_wasm: () => "faad68e291a93e90f5683bbe10c7297d0a6af583296540c0c555d41a6ad8562c",
+       bloxd_wasm_client: () => "a7f74cd7c62b500344627c644b4b3aa840848b3ceb1ed79c3981104712054204",
+       bloxd_wasm_workers: () => "63f4ab4e95ca4473984320215771d88803277dcd8b72f6b43734e7bec6b517c4",
+       bloxd_wasm_models: () => "6d517c05385089173f3e7e89cebc8c80a5ed990f832cb7d613285ad31ddf04af",
+       bloxd_wasm_webgpu: () => "dd86d9a58b52af6be52186168e5f8d84e4f5d4c9b30738c8cf405044252256aa",
+       bloxd_wasm_webgl: () => "8a4dbf4ae3ed201f118d3d9aa6f57159edc1265c798eb7a90547bfa45eb3786d",
+       bloxd_wasm_webgl1: () => "4ff53b493098b0de453f5212531ab3adf5de525d953e812ec89fa29d6edae1b8",
+       bloxd_wasm_replay: () => "cca838c5ce731a7a562d205a15913a80ccccd5ee122a7d83ba08cfe22477bd8d",
+       bloxd_wasm_recorder: () => "52710b253107c2e3c4152197e18a47747e303d22ec6b8bd73ea7c4867c925438",
+       bloxd_wasm_anim: () => "5e70632cea77dc935b1fdbd0a7bea2e9936a05eab563e85d2f758b02d02a00e8",
+       bloxd_wasm_textures: () => "dd42de4f978ebe1c59793a92bd314bd2d168de3b7693a43a0cf54a117ca8cc95",
+       bloxd_wasm_shader_pack: () => "e8024a29fc9fe6cdf07521d3714cd56f8787d87244a67aedcff14c0cfdfc9464"
```

#### 42. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L525` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L631) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L525)

```diff
-     var aI = eI(7475);
+     var lV = FV(7670);
```

#### 43. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L532` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L638) · [Before (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L532)

```diff
-           (0, aI.o)(II, LI)
+           (0, lV.k)(VV, GV)
```

#### 44. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L535` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L641) · [Before (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L535)

```diff
-           (0, aI.o)(II, "reload")
+           (0, lV.k)(VV, "reload")
```

#### 45. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L538` → after: `L644-L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L644-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/199.js#L644-L766) · [Before (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/199.js#L538)

```diff
-       throw new AI.j(`${II} has no release digest, so this build refuses it`)
+       throw new kV.j(`${VV} has no release digest, so this build refuses it`)
+     }
+   },
+   10397: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => pV,
+       g: () => aV,
+       i: () => AV,
+       l: () => qV
+     });
+     var kV = FV(5888);
+     const iV = 8,
+       lV = 3,
+       fV = 1,
+       KV = 2,
+       yV = 4,
+ ... (107 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/200.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/200.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f)

#### 1. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L2)

```diff
- export const ids = [200];
+ export const ids = [200, 300];
```

#### 2. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L4-L10) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L4-L7)

```diff
-   44017: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => SI,
-       c: () => fI
+   41451: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       CAPPED_COUNTS_VISIT_CAP: () => lV,
+       reportCappedWasmFailure: () => yV,
+       reportUncappedWasmFailure: () => KV,
+       reportWasmCrash: () => iV,
+       reportWasmFailure: () => fV
```

#### 3. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L9-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L9-L12)

```diff
-     var AI = eI(41455),
-       XI = eI(44019),
-       aI = eI(5801),
-       KI = eI(3058);
+     var kV = FV(2461);
```

#### 4. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L14-L15) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L14-L15)

```diff
-     function SI() {
-       (0, KI.k)() && (0, AI.l)()
+     function iV(VV) {
+       (0, kV.reportClientError)("wasm_load", VV.message, VV.code)
```

#### 5. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L18-L19` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L19-L22) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L18-L19)

```diff
-     function fI() {
-       (0, aI.i)() && (0, XI.h)()
+     function fV(VV, GV, FV, iV) {
+       (0, kV.reportClientError)(VV, GV, FV, !1, kV.MAX_ERRORS_PER_VISIT, {
+         context: iV
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L21-L36` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L24-L27) · [Before (L21-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L21-L36)

```diff
-   },
-   44033: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => GI,
-       f: () => uI
-     });
-     var AI = eI(44036),
-       XI = eI(43999),
-       aI = eI(6699),
-       KI = eI(977),
-       SI = eI(41708),
-       fI = eI(44017);
-     async function GI(II, LI) {
-       return await Promise.all([(0, aI.i)(void 0, !0), (0, KI.i)()]), (0, fI.b)(), (0, fI.c)(), (0, AI.l)(II, XI.h, {
-         ...LI,
-         memoryMaximumBytes: (0, SI.q)()
+ 
+     function KV(VV, GV, FV, iV) {
+       (0, kV.reportClientError)(VV, GV, FV, !1, 1 / 0, {
+         context: iV
```

#### 7. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L39-L40` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L30-L34) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L39-L40)

```diff
-     async function uI() {
-       return await (0, aI.i)(void 0, !0), (0, AI.s)((0, SI.q)())
+ 
+     function yV(VV, GV, FV, iV) {
+       (0, kV.reportClientError)(VV, GV, FV, !1, lV, {
+         context: iV
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L43-L58` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L37-L39) · [Before (L43-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L43-L58)

```diff
-   44008: (II, LI, eI) => {
-     II.exports = eI.p + "static/media/bloxd_wasm_models_bg.36951db0017d361d559a.wasm"
-   },
-   44005: (II, LI, eI) => {
-     II.exports = eI.p + "static/media/bloxd_wasm_workers_bg.6aba240116b2e491598a.wasm"
-   },
-   44036: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => BI,
-       g: () => dI,
-       h: () => UI,
-       i: () => cI,
-       j: () => wI,
-       l: () => JI,
-       o: () => hI,
-       s: () => zI
+   41447: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       WasmTextureWorker: () => AV
```

#### 9. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L60-L76` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L41-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L41-L44) · [Before (L60-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L60-L76)

```diff
-     var AI = eI(3261),
-       XI = eI(3275),
-       aI = eI(41455),
-       KI = eI(10110),
-       SI = eI(7475),
-       fI = eI(44019);
-     let GI = null,
-       uI = !1;
-     const yI = new Map,
-       TI = new Map;
-     let HI = null;
- 
-     function vI(II) {
-       const LI = LI => II.filter((II => yI.get(II)?.state === LI)).length,
-         eI = LI("compiled");
-       return eI > 0 && eI === II.length ? "compiled" : eI + LI("compiling") > 0 ? "compiling" : "none"
- ... (1 more removed lines; see GitHub link above)
+     var kV = FV(460),
+       iV = FV(6188),
+       lV = FV(41449),
+       fV = FV.n(lV);
```

#### 10. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L79-L87` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L47) · [Before (L79-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L79-L87)

```diff
-       return HI ?? vI([...yI.keys()])
-     }
- 
-     function JI(II, LI, eI) {
-       if (null === GI) GI = CI(II, LI, eI?.memoryMaximumBytes);
-       else if (function(II, LI, eI) {
-           LI !== II.build ? console.warn(`Bloxd wasm: ${LI.name} was asked for after ${II.build.name} started loading, which this thread keeps`) : eI.name !== II.workers.name && console.warn(`Bloxd wasm: ${eI.name} was asked for workers after ${II.workers.name}, which this thread … [truncated]
-         }(GI, II, LI), GI.recycled && null !== GI.my.compiled) return GI = pI(GI.build, GI.workers, GI.my.compiled, eI?.memoryMaximumBytes ?? GI.memoryMaximumBytes), GI.loaded;
-       return eI?.reloadFailedDownload && !uI && (0, AI.M)() && (uI = !0, GI = CI(GI.build, GI.workers, GI.memoryMaximumBytes)), GI.loaded
+       return fV()('(()=>{var VV={d:(GV,FV)=>{for(var kV in FV)VV.o(FV,kV)&&!VV.o(GV,kV)&&Object.defineProperty(GV,kV,{enumerable:!0,get:FV[kV]})},o:(VV,GV)=>Object.prototype.hasOwnProperty.call(VV,GV),r:VV=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(V … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L91` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L55-L61) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L91)

```diff
-       return null !== GI && !GI.recycled && null !== GI.my.compiled && "ready" === (0, AI.t)() && (0, AI.g)() === GI.build && "function" === typeof GI.build.bindings.dH
+       return XV ??= (async () => (0, IV.e)((() => (0, yV.I)(new URL(new URL(new FV.U(FV(41471)).href, globalThis.location?.href).href), (0, dV.e)("bloxd_wasm_textures", "optional")))))().catch((VV => {
+         throw function(VV, GV) {
+           return new Error(`${VV}: ${GV instanceof Error?`${GV.name}: ${GV.message}`:String(GV)}`, {
+             cause: GV
+           })
+         }((0, yV.N)(VV), VV)
+       })), XV
```

#### 12. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L95-L101` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L69) · [Before (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L95-L101)

```diff
-       return !(null === GI || !BI()) && (GI.build.bindings.dH(), (0, AI.Q)(), TI.clear(), GI = {
-         ...GI,
-         loaded: (0, XI.e)((II => {
-           II(!1)
-         })),
-         recycled: !0
-       }, !0)
+       return "undefined" === typeof WebAssembly
```

#### 13. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L104-L121` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L75-L76) · [Before (L104-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L104-L121)

```diff
-     function pI(II, LI, eI, XI) {
-       const aI = (0, AI.x)((() => ((0, SI.s)(), TI.clear(), TI.set(II.name, {
-         path: "my",
-         ms: 0
-       }), TI.set(LI.name, {
-         path: "my",
-         ms: 0
-       }), Promise.resolve(eI))), II, XI);
-       return {
-         build: II,
-         workers: LI,
-         memoryMaximumBytes: XI,
-         loaded: aI,
-         my: {
-           compiled: eI
-         },
- ... (2 more removed lines; see GitHub link above)
+     function wV(VV) {
+       return "" === VV ? [] : VV.split("\0")
```

#### 14. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L125-L136` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L80-L81) · [Before (L125-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L125-L136)

```diff
-       if (null === GI) return (0, XI.e)((II => {
-         II(!1)
-       }));
-       if (!GI.recycled && (0, AI.L)()) {
-         const {
-           build: LI,
-           workers: eI,
-           my: AI
-         } = GI, XI = II ?? GI.memoryMaximumBytes;
-         GI = null === AI.compiled ? CI(LI, eI, XI) : pI(LI, eI, AI.compiled, XI)
-       }
-       return GI.loaded
+       if ("" !== VV)
+         for (const GV of VV.split("\n")) console.error(GV)
```

#### 15. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L139-L156` → after: `L84-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L84-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L84-L117) · [Before (L139-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L139-L156)

```diff
-     function dI(II, LI, eI) {
-       if (null !== GI) return (0, XI.d)([]);
-       const AI = II.filter((II => !yI.has(II.name))).map((II => {
-         const AI = new AbortController,
-           SI = () => {
-             uI.downloaded = !1, null !== GI && AI.abort()
-           },
-           uI = {
-             compiled: (0, aI.e)((() => (0, fI.d)(II, (0, KI.b)(II.name, "ahead"), {
-               priority: LI,
-               VL: AI.signal,
-               onProgress: eI,
-               onDownloaded: () => {
-                 uI.downloaded = !0
-               },
-               onRefetch: SI,
- ... (2 more removed lines; see GitHub link above)
+     function OV(VV, GV) {
+       return async function(VV, GV) {
+         const FV = Object.keys(VV),
+           kV = [],
+           iV = new Map,
+           lV = new Uint32Array(FV.length);
+         for (const [fV, KV] of FV.entries()) {
+           const {
+             url: GV
+           } = VV[KV];
+           iV.has(GV) || (iV.set(GV, kV.length), kV.push(GV)), lV[fV] = iV.get(GV)
+         }
+         return {
+           sources: await GV(kV),
+           names: FV.join("\0"),
+           sourceOfName: lV
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L158-L171` → after: `L119-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L119-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L119-L129) · [Before (L158-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L158-L171)

```diff
-             }))),
-             cancel: AI,
-             downloaded: !1,
-             state: "compiling"
-           };
-         return yI.set(II.name, uI), (0, XI.e)((LI => {
-           (0, XI.n)(uI.compiled, (() => {
-             uI.downloaded = !0, uI.state = "compiled", LI()
-           }), (eI => {
-             uI.state = "failed", AI.signal.aborted || console.warn(`Bloxd wasm: ${II.name}'s compile ahead of the load failed: the load compiles it afresh`, eI), LI()
-           }))
-         }))
-       }));
-       return (0, XI.d)(AI)
+             })));
+             return new Map(GV)
+           } finally {
+             GV.removeEventListener("abort", kV)
+           }
+         }(VV.filter((VV => !VV.startsWith("data:"))), GV);
+         return Promise.all(VV.map((VV => {
+           var GV;
+           return (0, YV.e)(null !== (GV = FV.get(VV)) && void 0 !== GV ? GV : VV)
+         })))
+       }))
```

#### 17. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L174-L202` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L132-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L132-L134) · [Before (L174-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L174-L202)

```diff
-     function CI(II, LI, eI) {
-       HI ??= vI(LI.name === II.name ? [II.name] : [II.name, LI.name]);
-       const aI = {
-           compiled: null
-         },
-         KI = (0, AI.x)((async () => {
-           (0, SI.s)(), TI.clear();
-           const eI = mI(II),
-             AI = LI.name === II.name ? eI : mI(LI);
-           for (const {
-               cancel: II
-             }
-             of yI.values()) II.abort();
-           yI.clear(), await (0, XI.d)([eI, AI]);
-           const KI = await eI,
-             fI = await AI;
- ... (13 more removed lines; see GitHub link above)
+     function tV(VV, GV) {
+       const FV = eV.k.from(VV, GV ? eV.g.Optional : eV.g.Error);
+       return FV.code !== eV.g.Fetch && FV.code !== eV.g.Error && (0, jV.f)(FV.message), FV
```

#### 18. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L206` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L138) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L206)

```diff
-       return TI.get(II)
+       return VV.message ? new Error(`the texture worker failed: ${VV.message}`) : new eV.k(eV.g.Load, "the texture worker failed to start")
```

#### 19. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L208-L224` → after: `L140-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L140-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L140-L312) · [Before (L208-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L208-L224)

```diff
- 
-     function mI(II) {
-       let LI = performance.now();
-       const eI = yI.get(II.name);
-       yI.delete(II.name);
-       const AI = !0 === eI?.downloaded ? eI : void 0;
-       return void 0 !== eI && void 0 === AI && eI.cancel.abort(), (0, XI.e)(((eI, KI) => {
-         const SI = (AI, XI) => {
-             TI.set(II.name, {
-               path: XI,
-               ms: performance.now() - LI
-             }), eI(AI)
-           },
-           fI = () => {
-             (0, XI.n)(sI(II, "load", {}, (() => {
-               (0, aI.j)() && (LI = performance.now())
- ... (1 more removed lines; see GitHub link above)
+     class AV {
+       constructor(VV) {
+         this.worker = VV, this.failure = void 0, this.abandonStep = null, VV.addEventListener("error", (VV => {
+           VV.preventDefault(), this.failure ??= qV(VV)
+         }))
+       }
+       static async generateRequired(VV, GV, FV, lV) {
+         let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eV.b,
+           yV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const IV = function() {
+           if (RV()) return "this browser has no WebAssembly";
+           const VV = (0, LV.s)();
+           return "compile" === VV || "instantiate" === VV ? `the core wasm didn't load here (${(0,LV.h)()})` : null
+         }();
+         if (null !== IV) throw tV(new eV.k(eV.g.Load, IV), !1);
+         let dV;
+ ... (157 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L226-L227` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L314-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L314-L315) · [Before (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L226-L227)

```diff
-                 module: LI,
-                 path: eI
+                 reason: FV,
+                 stack: kV
```

#### 21. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L229-L230` → after: `L317-L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L317-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L317-L324) · [Before (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L229-L230)

```diff
-               SI(LI, eI)
-             }), KI)
+               const iV = new Error(TV(FV, GV));
+               void 0 !== kV && (iV.stack = kV);
+               return iV
+             }(IV, fV)) : IV.type !== VV.type ? iV(new Error(`the texture worker answered ${IV.type} to ${VV.type}`)) : kV(IV))
+           }, this.worker.onerror = VV => {
+             yV(), iV(qV(VV))
+           }, this.worker.onmessageerror = () => {
+             yV(), iV(new Error("the texture worker's answer couldn't be read"))
```

#### 22. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L232-L235` → after: `L326-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L326-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L326-L336) · [Before (L232-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L232-L235)

```diff
-         void 0 === AI ? fI() : (0, XI.n)(AI.compiled, (II => {
-           SI(II, "ahead")
-         }), fI)
-       }))
+           try {
+             this.worker.postMessage(VV, GV), KV = (0, eV.o)((() => {
+               yV();
+               const GV = new eV.k("required" === VV.type ? `${eV.g.Stalled}${lV}` : eV.g.Optional, TV("the texture worker stopped responding", fV));
+               iV(GV)
+             }))
+           } catch (IV) {
+             yV(), iV(IV)
+           }
+         }))
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L237-L243` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L338-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L338-L340) · [Before (L237-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L237-L243)

```diff
-     async function UI(II, LI) {
-       const {
-         module: eI
-       } = await sI(II, "optional", {
-         retries: LI
-       });
-       return eI
+ 
+     function TV(VV, GV) {
+       return GV > 0 ? `${VV}, its module's memory ${Math.round(GV/2**20)} MiB` : VV
```

#### 24. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L245-L249` → after: `L342-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L342-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L342-L353) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L245-L249)

```diff
-     async function sI(II, LI) {
-       let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         AI = arguments.length > 3 ? arguments[3] : void 0;
-       const XI = () => (AI?.(), (0, fI.e)(II, (0, KI.b)(II.name, LI), eI));
-       return await ("optional" === LI ? (0, aI.h)(XI) : (0, aI.e)(XI))
+   },
+   41457: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => kV,
+       c: () => iV,
+       d: () => lV
+     });
+     const kV = 1024,
+       iV = 1024 * kV;
+ 
+     function lV(VV) {
+       return (VV / iV).toFixed(1)
```

#### 25. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L252` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L356) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L252)

```diff
-   43999: (II, LI, eI) => {
+   41463: (VV, GV, FV) => {
```

#### 26. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L254-L255` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L358-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L358-L360) · [Before (L254-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L254-L255)

```diff
-       e: () => XI,
-       h: () => AI
+       c: () => KV,
+       d: () => lV,
+       f: () => IV
```

#### 27. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L257-L260` → after: `L362-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L362-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L362-L380) · [Before (L257-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L257-L260)

```diff
-     const AI = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new eI.U(eI(44005))
+     var kV = FV(15);
+     const iV = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function lV(VV) {
+       if (VV instanceof WebAssembly.RuntimeError) return !0;
+       const GV = VV instanceof Error ? VV.stack : void 0;
+       return "string" === typeof GV && iV.test(GV)
+     }
+     const fV = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+ 
+     function KV(VV) {
+       var GV;
+       let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(VV instanceof Error) || !fV.test(VV.message)) return {};
+       if (!("detached" in FV)) return {
+         arrayBufferDetached: "absent"
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L262-L266` → after: `L382-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L382-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L382-L419) · [Before (L262-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L262-L266)

```diff
-     };
-     const XI = {
-       name: "bloxd_wasm_models",
-       url: function() {
-         return new eI.U(eI(44008))
+     }
+     const yV = 500;
+ 
+     function IV(VV) {
+       let GV = "[object Object]";
+       try {
+         GV = String(VV)
+       } catch {}
+       if ("[object Object]" !== GV) return GV;
+       try {
+         var FV, kV;
+         return null !== (FV = null === (kV = JSON.stringify(VV)) || void 0 === kV ? void 0 : kV.slice(0, yV)) && void 0 !== FV ? FV : GV
+       } catch {
+         return GV
+       }
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L270` → after: `L423-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L423-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L423-L426) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L270)

```diff
-   41455: (II, LI, eI) => {
+   41471: (VV, GV, FV) => {
+     VV.exports = FV.p + "static/media/bloxd_wasm_textures_bg.6913099c14bae9764a79.wasm"
+   },
+   41465: (VV, GV, FV) => {
```

#### 30. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L273-L275` → after: `L429-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L429-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L429-L431) · [Before (L273-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L273-L275)

```diff
-       h: () => GI,
-       j: () => uI,
-       l: () => aI
+       i: () => IV,
+       m: () => dV,
+       n: () => lV
```

#### 31. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L277` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L433) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L277)

```diff
-     var AI = eI(3275);
+     var kV = FV(3382);
```

#### 32. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L282` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L438) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L282)

```diff
-         const II = (0, AI.e)((II => {
+         const VV = (0, kV.k)((VV => {
```

#### 33. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L293` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L449) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L293)

```diff
-       return (0, AI.e)((LI => {
+       return (0, kV.k)((GV => {
```

#### 34. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L297` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L453) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L297)

```diff
-         (0, AI.n)(II, eI, eI)
+         (0, kV.x)(VV, FV, FV)
```

#### 35. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L302` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L458) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L302)

```diff
-       return (0, AI.e)(((eI, XI) => {
+       return (0, kV.k)(((FV, iV) => {
```

#### 36. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L309` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L465) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L309)

```diff
-           }(0, AI.n)(II, eI, XI)
+           }(0, kV.x)(VV, FV, iV)
```

#### 37. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L311` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L467) · [Before (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L311)

```diff
-         (0, AI.n)(II, aI, aI)
+         (0, kV.x)(VV, lV, lV)
```

#### 38. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L324` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L480) · [Before (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L324)

```diff
-         eI = SI((0, AI.e)((II => {
+         FV = KV((0, kV.k)((VV => {
```

#### 39. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L329` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L485) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L329)

```diff
-               (0, AI.n)((0, AI.e)((II => {
+               (0, kV.x)((0, kV.k)((VV => {
```

#### 40. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L336` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L492) · [Before (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L336)

```diff
-                   (0, AI.n)(eI, aI, aI)
+                   (0, kV.x)(FV, lV, lV)
```

#### 41. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L341` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L497) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L341)

```diff
-           (0, AI.n)(LI, aI, aI)
+           (0, kV.x)(GV, lV, lV)
```

#### 42. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L350` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L506) · [Before (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L350)

```diff
-   10110: (II, LI, eI) => {
+   10381: (VV, GV, FV) => {
```

#### 43. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L352` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L508) · [Before (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L352)

```diff
-       b: () => KI
+       e: () => fV
```

#### 44. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L354` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L510) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L354)

```diff
-     var AI = eI(3263);
+     var kV = FV(3376);
```

#### 45. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L356-L367` → after: `L512-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L512-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L512-L523) · [Before (L356-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L356-L367)

```diff
-       bloxd_wasm: () => "41ae748d997eb95d68b16644fe095d771e5af79406b90bcfbe0c7739217aadea",
-       bloxd_wasm_client: () => "4f05507a3163c9064c5390a99f1eed9c8e3ed6cad54e97c8366cbe58ef8eefc7",
-       bloxd_wasm_workers: () => "216cb6ea49d65edf1573b2acb70e83ac98f4893ec6d868f83766d49b97b514bc",
-       bloxd_wasm_models: () => "ce3f20827477061bd38e91919f31f69ddf5f63954c1bb5a71862be113d24ca48",
-       bloxd_wasm_webgpu: () => "215b9fce81f96f024a3e02e474d85a82191dc3d53b0a04c05587d30973d69c5e",
-       bloxd_wasm_webgl: () => "aa9b1155bcfef1821d46a4c5ed09c54531e8ce0f35fa697681ac06e0069e9498",
-       bloxd_wasm_webgl1: () => "1d97cb9a46c78d80f3988de9e33db874bbd2f7cd537f2b9410e45296355854e4",
-       bloxd_wasm_replay: () => "d5a85dd719e2785bcaba0f10922dd299af9daf6a6b09b2f1bb256d398ae4063b",
-       bloxd_wasm_recorder: () => "9d99761186d18cc043e759de6804b6dc855cb707add0965578ad185706893632",
-       bloxd_wasm_anim: () => "6f849d9c182c0faa0be396880417f5e7c4a2bfce458771d023d8e2f35abddcd6",
-       bloxd_wasm_textures: () => "b6a16d90710ed98f0b18fdc4649b0217140e4edf8c7ece8b5e55185a590f7024",
-       bloxd_wasm_shader_pack: () => "80947b7b0efa3c4d5c4968979c77c82288f6c3c1804f29e66d000b365e44bb13"
+       bloxd_wasm: () => "faad68e291a93e90f5683bbe10c7297d0a6af583296540c0c555d41a6ad8562c",
+       bloxd_wasm_client: () => "a7f74cd7c62b500344627c644b4b3aa840848b3ceb1ed79c3981104712054204",
+       bloxd_wasm_workers: () => "63f4ab4e95ca4473984320215771d88803277dcd8b72f6b43734e7bec6b517c4",
+       bloxd_wasm_models: () => "6d517c05385089173f3e7e89cebc8c80a5ed990f832cb7d613285ad31ddf04af",
+       bloxd_wasm_webgpu: () => "dd86d9a58b52af6be52186168e5f8d84e4f5d4c9b30738c8cf405044252256aa",
+       bloxd_wasm_webgl: () => "8a4dbf4ae3ed201f118d3d9aa6f57159edc1265c798eb7a90547bfa45eb3786d",
+       bloxd_wasm_webgl1: () => "4ff53b493098b0de453f5212531ab3adf5de525d953e812ec89fa29d6edae1b8",
+       bloxd_wasm_replay: () => "cca838c5ce731a7a562d205a15913a80ccccd5ee122a7d83ba08cfe22477bd8d",
+       bloxd_wasm_recorder: () => "52710b253107c2e3c4152197e18a47747e303d22ec6b8bd73ea7c4867c925438",
+       bloxd_wasm_anim: () => "5e70632cea77dc935b1fdbd0a7bea2e9936a05eab563e85d2f758b02d02a00e8",
+       bloxd_wasm_textures: () => "dd42de4f978ebe1c59793a92bd314bd2d168de3b7693a43a0cf54a117ca8cc95",
+       bloxd_wasm_shader_pack: () => "e8024a29fc9fe6cdf07521d3714cd56f8787d87244a67aedcff14c0cfdfc9464"
```

#### 46. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L369` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L525) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L369)

```diff
-     var aI = eI(7475);
+     var lV = FV(7670);
```

#### 47. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L376` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L532) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L376)

```diff
-           (0, aI.o)(II, LI)
+           (0, lV.k)(VV, GV)
```

#### 48. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L379-L568` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L535) · [Before (L379-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L379-L568)

```diff
-           (0, aI.o)(II, "reload")
-         }
-       };
-       throw new AI.j(`${II} has no release digest, so this build refuses it`)
-     }
-   },
-   44028: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => uI,
-       d: () => yI,
-       f: () => GI,
-       g: () => fI
-     });
-     var AI = eI(3272),
-       XI = eI(3263),
-       aI = eI(44030);
- ... (174 more removed lines; see GitHub link above)
+           (0, lV.k)(VV, "reload")
```

#### 49. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L733-L922` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/200.js#L538) · [Before (L733-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/200.js#L733-L922)

```diff
-       let FI = !1;
-       eI.addEventListener("abort", (() => {
-         FI && pI.markWorkerFailed(), WI(new Error(`${II} stalled`))
-       }), {
-         once: !0
-       }), (0, aI.n)(TI, (() => {}), WI);
-       try {
-         let fI;
-         try {
-           fI = await fetch(II, {
-             signal: eI
-           })
-         } catch (DI) {
-           throw new Error(`Fetching ${II} failed: ${(0,AI.h)(DI)}`)
-         }
-         const {
- ... (174 more removed lines; see GitHub link above)
+       throw new kV.j(`${VV} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/201.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/201.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9)

#### 1. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L4` → after: `L4-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/201.js#L4-L456) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/201.js#L4)

```diff
-   10120: (II, LI, eI) => {
+   44061: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => KV,
+       d: () => yV
+     });
+     var kV = FV(41465),
+       iV = FV(44064),
+       lV = FV(5946),
+       fV = FV(3151);
+ 
+     function KV() {
+       (0, fV.h)() && (0, kV.n)()
+     }
+ 
+     function yV() {
+       (0, lV.l)() && (0, iV.g)()
+ ... (437 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L7` → after: `L459-L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L459-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/201.js#L459-L462) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/201.js#L7)

```diff
-       shaderPackTextures: () => SI
+       g: () => RV,
+       k: () => LV,
+       n: () => MV,
+       r: () => eV
```

#### 3. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L9-L26` → after: `L464-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L464-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/201.js#L464-L922) · [Before (L9-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/201.js#L9-L26)

```diff
-     var AI = eI(7931);
-     let XI = null,
-       aI = null;
- 
-     function KI() {
-       return aI ??= Promise.all([eI.e(100), eI.e(175)]).then((() => eI(43825))).then((II => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: LI,
-           textureNameToIndex: eI,
-           textureAnimationData: aI
-         } = II;
-         return XI ??= (0, AI.h)(eI, aI, LI), XI
-       })), aI
-     }
- 
-     function SI() {
- ... (2 more removed lines; see GitHub link above)
+     const kV = "bloxd-wasmDownloaded",
+       iV = "bloxd-wasmFilled",
+       lV = 12;
+ 
+     function fV(VV) {
+       return VV.pathname.slice(VV.pathname.lastIndexOf("/") + 1)
+     }
+ 
+     function KV(VV) {
+       try {
+         if ("undefined" === typeof localStorage) return null;
+         const GV = JSON.parse(localStorage.getItem(VV) ?? "[]");
+         return Array.isArray(GV) ? GV.filter((VV => "string" === typeof VV)) : []
+       } catch (GV) {
+         return console.warn(`Bloxd wasm: the record ${VV} could not be read: taking it as empty`, GV), null
+       }
+ ... (443 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/202.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/202.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9)

#### 1. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/202.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/202.js#L2)

```diff
- export const ids = [201, 202, 206];
+ export const ids = [202];
```

#### 2. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L4-L180` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/202.js#L4) · [Before (L4-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/202.js#L4-L180)

```diff
-   10144: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       forgetOwnShaderPack: () => dI,
-       forgetShaderPackActiveHint: () => MI,
-       isOtherApiVersion: () => lI,
-       isShaderPackActive: () => WI,
-       loadOwnShaderPack: () => zI,
-       pageShaderPackValidationVersion: () => nI,
-       reconcileStoredShaderPackHint: () => OI,
-       removeShaderPack: () => UI,
-       removeShaderPackIf: () => sI,
-       replaceShaderPack: () => CI,
-       restoreOwnShaderPack: () => pI,
-       saveShaderPack: () => BI,
-       shaderPackNeedsCheck: () => DI,
-       storedPackOutcome: () => FI,
- ... (161 more removed lines; see GitHub link above)
+   10393: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L182` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/202.js#L6) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/202.js#L182)

```diff
-       d: () => KI,
+       e: () => fV,
```

#### 4. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L185` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/202.js#L9) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/202.js#L185)

```diff
-     var AI = eI(7931);
+     var kV = FV(8124);
```

#### 5. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L190` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/202.js#L14) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/202.js#L190)

```diff
-       return aI ??= Promise.all([eI.e(100), eI.e(175)]).then((() => eI(43825))).then((II => {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
```

#### 6. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L196` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/202.js#L20) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/202.js#L196)

```diff
-         return XI ??= (0, AI.h)(eI, aI, LI), XI
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/203.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/203.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd)

#### 1. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L2)

```diff
- export const ids = [203];
+ export const ids = [202, 203, 207];
```

#### 2. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4-L3033` → after: `L4-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L4-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L4-L33) · [Before (L4-L3033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4-L3033)

```diff
-   12913: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => aI,
-       d: () => fI,
-       e: () => KI,
-       g: () => uI,
-       h: () => yI,
-       i: () => HI,
-       k: () => TI
-     });
-     var AI = eI(896),
-       XI = eI(6925);
- 
-     function aI(II) {
-       return KI(II) === AI.e.gameOrPluginOnPlayerAuthRejected.code
-     }
- ... (3014 more removed lines; see GitHub link above)
+   10411: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       forgetOwnShaderPack: () => OV,
+       forgetShaderPackActiveHint: () => UV,
+       isOtherApiVersion: () => BV,
+       isShaderPackActive: () => pV,
+       loadOwnShaderPack: () => oV,
+       pageShaderPackValidationVersion: () => mV,
+       reconcileStoredShaderPackHint: () => CV,
+       removeShaderPack: () => TV,
+       removeShaderPackIf: () => cV,
+       replaceShaderPack: () => tV,
+       restoreOwnShaderPack: () => wV,
+       saveShaderPack: () => gV,
+       shaderPackNeedsCheck: () => DV,
+       storedPackOutcome: () => aV,
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L3586-L3589` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L37-L41) · [Before (L3586-L3589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L3586-L3589)

```diff
-         atlasSheets: II.blockAtlasUrls,
-         texture: LI => {
-           var eI, AI, aI;
-           return null !== (eI = null !== (AI = null !== (aI = II.animatedBlockTextures[LI]) && void 0 !== aI ? aI : II.rotatedBlockTextures[LI]) && void 0 !== AI ? AI : XI.e[LI]) && void 0 !== eI ? eI : null
+         manifest: VV.manifest,
+         files: (0, kV.v)(VV.files),
+         validation: GV,
+         ...FV && {
+           listing: FV
```

#### 4. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L3621-L3700` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L47-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L47-L50) · [Before (L3621-L3700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L3621-L3700)

```diff
-       const {
-         width: LI,
-         height: eI
-       } = II, XI = Math.max(1, Math.min(eI, yI)), aI = (0, AI.f)(LI, XI, {
-         willReadFrequently: !0
-       });
-       if (!aI) throw new Error("no 2D context to read the texture back");
-       aI.globalCompositeOperation = "copy";
-       const KI = new Uint8Array(LI * eI * 4);
-       for (let AI = 0; AI < eI; AI += XI) {
-         const SI = Math.min(XI, eI - AI);
-         aI.drawImage(II, 0, AI, LI, SI, 0, 0, LI, SI), KI.set(aI.getImageData(0, 0, LI, SI).data, AI * LI * 4)
-       }
-       return {
-         width: LI,
-         height: eI,
- ... (64 more removed lines; see GitHub link above)
+       return Object.keys(VV.files).map((GV => ({
+         path: GV,
+         source: VV.files[GV]
+       })))
```

#### 5. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L3702` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L52) · [Before (L3702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L3702)

```diff
-     const vI = [2e3, 1e4, 3e4, 6e4, 12e4];
+     let RV = Promise.resolve();
```

#### 6. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L3832` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L55-L56) · [Before (L3832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L3832)

```diff
-       return "fetch" === II || "timeout" === II || "integrity" === II ? "download" : "browser"
+       const GV = RV.then(VV);
+       return RV = GV.catch((() => {})), GV
```

#### 7. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L3847-L3871` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L60-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L60-L63) · [Before (L3847-L3871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L3847-L3871)

```diff
-       return "download" === II ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === II || "noContext" === II || "graphicsLost" === II ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${II}Title`,
-         help: `wasmUnsupported:${II}Help${LI?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (9 more removed lines; see GitHub link above)
+       return eV((async () => {
+         const FV = await qV(VV, GV);
+         return FV && void 0 === VV.preset && await lV.g.removeItem(XV), FV
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L3875-L3878` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L67-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L67-L70) · [Before (L3875-L3878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L3875-L3878)

```diff
-       return {
-         ...aI(II, LI),
-         help: LI ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${II}StillHelp`
-       }
+       return eV((async () => {
+         const FV = await (0, IV.i)(!0);
+         return !(null !== FV && void 0 === FV.preset && !await lV.g.setItem(XV, FV)) && (null === VV ? (await AV(), !0) : qV(VV, GV))
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L3882-L3890` → after: `L74-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L74-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L74-L78) · [Before (L3882-L3890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L3882-L3890)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${II}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
+       return eV((async () => {
+         var GV;
+         const FV = null !== (GV = await lV.g.getItem(XV)) && void 0 !== GV ? GV : null;
+         return null !== FV && await qV(FV, VV) ? (await lV.g.removeItem(XV), FV) : null
+       }))
```

#### 10. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L3892-L3904` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L80-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L80-L82) · [Before (L3892-L3904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L3892-L3904)

```diff
- 
-     function fI(II, LI) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: LI ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: II.code
-         },
-         discordLink: LI,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+     async function oV() {
+       var VV;
+       return null !== (VV = await lV.g.getItem(XV)) && void 0 !== VV ? VV : null
```

#### 11. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L3908-L3916` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L86-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L86-L88) · [Before (L3908-L3916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L3908-L3916)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+       return eV((async () => {
+         await lV.g.removeItem(XV)
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L3920-L3930` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L92) · [Before (L3920-L3930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L3920-L3930)

```diff
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: eI ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: II.reason
-         },
-         discordLink: null === II.name,
-         confirm: LI ? "general:reconnect" : II.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
-       }
+       return eV((async () => JSON.stringify(await (0, IV.i)()) === JSON.stringify(VV) && (null === GV ? (await AV(), !0) : qV(GV, FV))))
```

#### 13. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L3932-L3943` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L94-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L94-L96) · [Before (L3932-L3943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L3932-L3943)

```diff
-   },
-   41763: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => fI,
-       d: () => GI
-     });
-     var AI = eI(121),
-       XI = eI(6705);
-     const aI = "webgpuPipeline";
- 
-     function KI(II) {
-       return II.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+     async function qV(VV, GV) {
+       const FV = await lV.g.setItem(IV.e, VV);
+       return FV && JV(VV, GV), FV
```

#### 14. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L3945-L3954` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L98-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L98-L99) · [Before (L3945-L3954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L3945-L3954)

```diff
-     let SI = null;
- 
-     function fI() {
-       if (null === SI) try {
-         II = (0, AI.getBrowserName)(), LI = (0, AI.getBrowserVersion)(), eI = (0, AI.getOperatingSystem)(), XI = (0, AI.getOperatingSystemVersion)(), SI = `${II.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===LI?"unknown":KI(LI)}-${eI}${void 0===XI?"":`_${KI(XI)}`}`
-       } catch (aI) {
-         console.warn("The user agent couldn't be read for its browser code", aI), SI = "unknown"
-       }
-       var II, LI, eI, XI;
-       return SI
+     async function AV() {
+       await lV.g.removeItem(IV.e), (0, KV.i)(null)
```

#### 15. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L3958-L3999` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L103) · [Before (L3958-L3999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L3958-L3999)

```diff
-       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const LI = `WGPU-${fI()}`,
-         AI = (II, AI) => {
-           const {
-             reason: KI,
-             message: SI
-           } = AI, fI = String(SI);
-           if ((0, XI.q)(KI, fI)) return;
-           const GI = {
-             pipeline: null !== II && void 0 !== II ? II : "",
-             reason: String(KI),
-             browserMessage: fI
-           };
-           Promise.resolve().then((() => eI(41746))).then((II => {
-             let {
-               reportCrash: eI
- ... (26 more removed lines; see GitHub link above)
+       return eV(AV)
```

#### 16. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4029-L4032` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L107-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L107-L110) · [Before (L4029-L4032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4029-L4032)

```diff
-       if (!II) return 0;
-       const LI = zI.indexOf(II);
-       if (LI <= 0) throw new Error(`"${II}" is not a shader pack hook function`);
-       return LI
+       return eV((async () => {
+         const GV = await (0, IV.i)(!0);
+         return !(null === GV || !VV(GV)) && (await AV(), !0)
+       }))
```

#### 17. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4035-L4039` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L113-L114) · [Before (L4035-L4039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4035-L4039)

```diff
-     function CI(II) {
-       if (0 === II) return null;
-       const LI = zI[II];
-       if (void 0 === LI) throw new Error(`${II} is not a shader pack hook function id`);
-       return LI
+     function pV(VV, GV) {
+       return "active" === aV(VV, GV).kind
```

#### 18. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4042-L4046` → after: `L117-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L117-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L117-L146) · [Before (L4042-L4046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4042-L4046)

```diff
-     function wI(II) {
-       const LI = AI.d.length;
-       return {
-         strict: II >= LI,
-         program: AI.d[II % LI]
+     function aV(VV, GV) {
+       var FV;
+       if (null === VV) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, fV.p)(VV)) return {
+         kind: "active"
+       };
+       if (BV(VV)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.ok) && (VV.validation.failedInGame || !VV.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4051-L4055` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L151) · [Before (L4051-L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4051-L4055)

```diff
-       return Number(II.strict) * AI.d.length + AI.d.indexOf(II.program)
-     }
- 
-     function UI(II) {
-       return "" === II ? [] : II.split(" ")
+       return !(0, iV.h)(VV.manifest.apiVersion)
```

#### 20. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4059-L4062` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L155) · [Before (L4059-L4062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4059-L4062)

```diff
-       if (null === II) return 0;
-       if (II === AI.k) return vI;
-       if (II === AI.g) return cI;
-       throw new Error(`"${II}" is not what bloxdSky calls`)
+       return MV ??= VV.mJ((0, dV.shaderPackTextures)()), MV
```

#### 21. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4065-L4082` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L158-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L158-L160) · [Before (L4065-L4082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4065-L4082)

```diff
-     function WI(II) {
-       const LI = {
-         variantFlags: new Uint16Array(XI),
-         hooks: new Uint8Array(XI * aI),
-         moduleCodes: Array(XI).fill(""),
-         reads: Array(2 * XI).fill("")
-       };
-       for (const eI of II) {
-         const II = mI(eI.key),
-           AI = (II, LI) => null === eI.hooks.surface || eI.reads.fragment.includes(II) ? 0 : LI;
-         LI.variantFlags[II] = (eI.sceneDepth ? KI : 0) | (eI.movesVertices ? SI : 0) | (eI.sunShadow ? fI : 0) | (eI.airShadow ? GI : 0) | (eI.discards ? uI : 0) | AI("localPosition", yI) | AI("enchantSpeed", TI) | AI("enchantTier", HI) | sI(eI.sky) | (eI.noise ? JI : 0) | (eI.st … [truncated]
-       }
-       if (II.some((II => void 0 !== II.retryModuleCode))) {
-         const eI = Array(XI).fill("");
-         for (const LI of II) eI[mI(LI.key)] = LI.retryModuleCode ?? "";
-         LI.moduleCodes.push(...eI)
- ... (2 more removed lines; see GitHub link above)
+     function DV(VV, GV) {
+       var FV;
+       return (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.headerVersion) !== mV(GV)
```

#### 22. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4086-L4120` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L164-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L164-L166) · [Before (L4086-L4120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4086-L4120)

```diff
-       const {
-         hooks: LI,
-         moduleCodes: eI,
-         reads: yI
-       } = II;
-       return Array.from(II.variantFlags, ((II, TI) => {
-         const HI = TI * aI,
-           zI = eI[XI + TI];
-         return {
-           key: wI(TI),
-           hooks: {
-             vertex: CI(LI[HI]),
-             surface: CI(LI[HI + 1]),
-             light: CI(LI[HI + 2])
-           },
-           moduleCode: eI[TI],
- ... (19 more removed lines; see GitHub link above)
+       return eV((async () => {
+         const GV = await (0, IV.i)(!0);
+         (null !== VV || null !== GV && null !== (0, fV.s)(GV)) && JV(GV, VV)
```

#### 23. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4212-L4217` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L171-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L171-L173) · [Before (L4212-L4217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4212-L4217)

```diff
-       const II = new Uint8Array(yI * yI * 4);
-       for (let LI = 0; LI < II.length; LI++) {
-         let eI = LI ^ LI >>> 16;
-         eI = Math.imul(eI, 2146121005), eI ^= eI >>> 15, eI = Math.imul(eI, 2221713035), II[LI] = (eI ^ eI >>> 16) >>> 24
-       }
-       return II
+       return eV((async () => {
+         (0, KV.i)(null)
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4221-L4240` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L177) · [Before (L4221-L4240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4221-L4240)

```diff
-       const eI = new DataView(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, cI),
-         [AI, XI, aI, KI, SI, fI] = vI;
-       eI.setFloat32(AI.offset, LI.seconds, !0), eI.setUint32(XI.offset, LI.lit ? 1 : 0, !0);
-       for (let GI = 0; GI < 3; GI++) eI.setInt32(aI.offset + 4 * GI, LI.renderOffset[GI], !0), eI.setFloat32(KI.offset + 4 * GI, LI.sunDirection[GI], !0), eI.setFloat32(SI.offset + 4 * GI, LI.eyePosition[GI], !0), eI.setFloat32(fI.offset + 4 * GI, LI.shadowDirection[GI], !0)
-     }
- 
-     function pI(II) {
-       const LI = new Uint32Array(Math.max(1, II.length));
-       return II.forEach(((II, eI) => {
-         let {
-           id: AI,
-           rotation: XI
-         } = II;
-         LI[eI] = 65535 & AI | (3 & XI) << 16
-       })), LI
-     }
- ... (4 more removed lines; see GitHub link above)
+       null !== VV && pV(VV, GV) && !(0, yV.shaderPackPresetTestStopsForcing)(VV) ? (0, KV.i)(null !== (0, fV.s)(VV) ? "builtIn" : "active") : (0, KV.i)(null)
```

#### 25. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4243` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L180) · [Before (L4243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4243)

```diff
-   41899: (II, LI, eI) => {
+   10393: (VV, GV, FV) => {
```

#### 26. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4246-L4249` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L183) · [Before (L4246-L4249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4246-L4249)

```diff
-       i: () => aI,
-       l: () => fI,
-       p: () => KI,
-       q: () => XI
+       shaderPackTextures: () => KV
```

#### 27. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4251-L4259` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L185-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L185-L187) · [Before (L4251-L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4251-L4259)

```diff
-     const AI = /^alloc_failed (\d+) bytes$/;
- 
-     function XI(II, LI) {
-       return aI(II, LI) ? `trap=alloc_failed ${LI} bytes` : `trap=${II}`
-     }
- 
-     function aI(II, LI) {
-       return "unreachable" === II && LI > 0
-     }
+     var kV = FV(8124);
+     let iV = null,
+       lV = null;
```

#### 28. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4261-L4276` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L189-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L189-L197) · [Before (L4261-L4276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4261-L4276)

```diff
-     function KI(II, LI, eI) {
-       const AI = function(II) {
-         return II instanceof WebAssembly.RuntimeError ? /unreachable/i.test(II.message) ? "unreachable" : /out of bounds/i.test(II.message) ? "out_of_bounds" : "runtime_error" : (II instanceof RangeError || II instanceof Error && "InternalError" === II.name) && /call stack|recurs … [truncated]
-       }(II);
-       if ("unreachable" !== AI) return {
-         kind: AI,
-         panic: null,
-         refusedBytes: 0
-       };
-       const XI = LI(),
-         aI = eI();
-       return {
-         kind: AI,
-         panic: aI > 0 ? null : XI,
-         refusedBytes: aI
-       }
+     function fV() {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: GV,
+           textureNameToIndex: FV,
+           textureAnimationData: lV
+         } = VV;
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
+       })), lV
```

#### 29. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4280-L4281` → after: `L200-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L200-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/203.js#L200-L202) · [Before (L4280-L4281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/203.js#L4280-L4281)

```diff
-     function fI(II) {
-       return II.replace(/\s*\n\s*/g, " / ").slice(0, SI)
+     function KV() {
+       if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       return iV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/204.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/204.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1)

#### 1. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L4)

```diff
-   10129: (II, LI, eI) => {
+   13126: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L9` → after: `L9-L4114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L9-L4114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L9-L4114) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L9)

```diff
-       j: () => wI
+       m: () => dV,
+       p: () => XV,
+       t: () => LV,
+       v: () => MV
+     });
+     var kV = FV(948),
+       iV = FV(7126);
+ 
+     function lV(VV) {
+       return fV(VV) === kV.e.gameOrPluginOnPlayerAuthRejected.code
+     }
+ 
+     function fV(VV) {
+       return "object" === typeof VV && null !== VV ? VV.code : void 0
+     }
+     const KV = new Set([kV.e.failedConnectionArgs.code, kV.e.failedConnectionArgs2.code, kV.e.failedConnectionArgs4.code, kV.e.failedConnectionArgs5.code]);
+ ... (4090 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L11` → after: `L4116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4116) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L11)

```diff
-     var AI = eI(5735);
+     var kV = FV(5888);
```

#### 4. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L28` → after: `L4133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4133) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L28)

```diff
-       zI = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", AI.k, AI.g];
+       oV = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kV.l, kV.j];
```

#### 5. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L33` → after: `L4138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4138) · [Before (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L33)

```diff
-       if (LI <= 0) throw new Error(`"${II}" is not a shader pack hook function`);
+       if (GV <= 0) throw new Error(`"${VV}" is not a shader pack hook function`);
```

#### 6. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L40` → after: `L4145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4145) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L40)

```diff
-       if (void 0 === LI) throw new Error(`${II} is not a shader pack hook function id`);
+       if (void 0 === GV) throw new Error(`${VV} is not a shader pack hook function id`);
```

#### 7. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L62-L64` → after: `L4167-L4169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4167-L4169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4167-L4169) · [Before (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L62-L64)

```diff
-       if (II === AI.k) return vI;
-       if (II === AI.g) return cI;
-       throw new Error(`"${II}" is not what bloxdSky calls`)
+       if (VV === kV.l) return jV;
+       if (VV === kV.j) return RV;
+       throw new Error(`"${VV}" is not what bloxdSky calls`)
```

#### 8. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L77` → after: `L4182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4182) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L77)

```diff
-         LI.variantFlags[II] = (eI.sceneDepth ? KI : 0) | (eI.movesVertices ? SI : 0) | (eI.sunShadow ? fI : 0) | (eI.airShadow ? GI : 0) | (eI.discards ? uI : 0) | AI("localPosition", yI) | AI("enchantSpeed", TI) | AI("enchantTier", HI) | sI(eI.sky) | (eI.noise ? JI : 0) | (eI.st … [truncated]
+         GV.variantFlags[VV] = (FV.sceneDepth ? fV : 0) | (FV.movesVertices ? KV : 0) | (FV.sunShadow ? yV : 0) | (FV.airShadow ? IV : 0) | (FV.discards ? dV : 0) | kV("localPosition", XV) | kV("enchantSpeed", MV) | kV("enchantTier", LV) | cV(FV.sky) | (FV.noise ? eV : 0) | (FV.st … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L109` → after: `L4214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4214) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L109)

```diff
-           sky: 0 !== (II & vI) ? AI.k : 0 !== (II & cI) ? AI.g : null,
+           sky: 0 !== (VV & jV) ? kV.l : 0 !== (VV & RV) ? kV.j : null,
```

#### 10. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L126` → after: `L4231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4231) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L126)

```diff
-   41846: (II, LI, eI) => {
+   41860: (VV, GV, FV) => {
```

#### 11. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L131-L132` → after: `L4235-L4237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4235-L4237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4235-L4237) · [Before (L131-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L131-L132)

```diff
-       I: () => JI,
-       K: () => BI,
+       G: () => yV,
+       J: () => fV,
+       M: () => wV,
```

#### 12. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L134-L136` → after: `L4239-L4243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4239-L4243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4239-L4243) · [Before (L134-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L134-L136)

```diff
-       d: () => XI,
-       g: () => AI,
-       j: () => cI,
+       Q: () => gV,
+       U: () => YV,
+       e: () => iV,
+       h: () => kV,
+       i: () => RV,
```

#### 13. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L138-L142` → after: `L4245-L4247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4245-L4247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4245-L4247) · [Before (L138-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L138-L142)

```diff
-       p: () => zI,
-       r: () => uI,
-       t: () => yI,
-       v: () => aI,
-       x: () => GI,
+       q: () => oV,
+       u: () => dV,
+       y: () => XV,
```

#### 14. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L151` → after: `L4256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4256) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L151)

```diff
-         wH: 4,
+         JL: 4,
```

#### 15. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L206` → after: `L4311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4311) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L206)

```diff
-           return `    ${LI}: ${eI},\n`
+           return `    ${GV}: ${FV},\n`
```

#### 16. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L208` → after: `L4313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4313) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L208)

```diff
-         LI = `@group(${AI})`,
+         GV = `@group(${kV})`,
```

#### 17. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L210` → after: `L4315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4315) · [Before (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L210)

```diff
-       return `struct ${TI} {\n${II}}\n${LI} @binding(${XI}) var<uniform> ${HI}: ${TI};\n${LI} @binding(${eI.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${LI} @binding(${eI.sampler}) var bloxdNoiseSampler: sampler;\n`
+       return `struct ${MV} {\n${VV}}\n${GV} @binding(${iV}) var<uniform> ${LV}: ${MV};\n${GV} @binding(${FV.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${GV} @binding(${FV.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 18. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L245-L278` → after: `L4350-L4356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4350-L4356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4350-L4356) · [Before (L245-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L245-L278)

```diff
-   54586: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       SHADER_PACK_BUILT_IN_PRESETS: () => XI.c,
-       SHADER_PACK_INPUTS_BINDING: () => KI.d,
-       SHADER_PACK_INPUTS_GROUP: () => KI.g,
-       SHADER_PACK_INPUTS_SIZE: () => KI.j,
-       SHADER_PACK_INPUTS_VAR: () => KI.m,
-       SHADER_PACK_MODES: () => KI.p,
-       SHADER_PACK_NOISE_BINDINGS: () => KI.r,
-       SHADER_PACK_NOISE_SIZE: () => KI.t,
-       SHADER_PACK_PROGRAMS: () => AI.d,
-       SHADER_PACK_SCENE_DEPTH_BINDING: () => KI.v,
-       SHADER_PACK_SKY_BINDINGS: () => KI.x,
-       SHADER_PACK_SUN_SHADOW_BINDINGS: () => KI.z,
-       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => KI.C,
-       SHADER_PACK_TEXTURES_BINDING: () => KI.E,
- ... (18 more removed lines; see GitHub link above)
+   41913: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => kV,
+       f: () => lV,
+       h: () => yV,
+       i: () => fV,
+       l: () => iV
```

#### 19. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L280-L283` → after: `L4358-L4389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4358-L4389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/204.js#L4358-L4389) · [Before (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/204.js#L280-L283)

```diff
-     var AI = eI(5735),
-       XI = eI(5730),
-       aI = eI(10129),
-       KI = eI(41846)
+     const kV = /^alloc_failed (\d+) bytes$/;
+ 
+     function iV(VV, GV) {
+       return lV(VV, GV) ? `trap=alloc_failed ${GV} bytes` : `trap=${VV}`
+     }
+ 
+     function lV(VV, GV) {
+       return "unreachable" === VV && GV > 0
+     }
+ 
+     function fV(VV, GV, FV) {
+       const kV = function(VV) {
+         return VV instanceof WebAssembly.RuntimeError ? /unreachable/i.test(VV.message) ? "unreachable" : /out of bounds/i.test(VV.message) ? "out_of_bounds" : "runtime_error" : (VV instanceof RangeError || VV instanceof Error && "InternalError" === VV.name) && /call stack|recurs … [truncated]
+       }(VV);
+       if ("unreachable" !== kV) return {
+         kind: kV,
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/205.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/205.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7)

#### 1. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L4-L64` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/205.js#L4) · [Before (L4-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/205.js#L4-L64)

```diff
-   54610: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       compilePagePack: () => uI,
-       prefetchCompiler: () => fI,
-       reconcileHint: () => GI
-     });
-     var AI = eI(10102),
-       XI = eI(10144),
-       aI = eI(10120),
-       KI = eI(10136),
-       SI = eI(10140);
- 
-     function fI() {
-       (0, AI.loadPageShaderPackCompiler)()
-     }
-     async function GI() {
- ... (45 more removed lines; see GitHub link above)
+   10397: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L68` → after: `L137-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L137-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/205.js#L137-L143) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/205.js#L68)

```diff
-       i: () => yI
+       h: () => kV,
+       i: () => RV,
+       m: () => LV,
+       q: () => oV,
+       u: () => dV,
+       y: () => XV,
+       z: () => lV
```

#### 3. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L70-L170` → after: `L145-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L145-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/205.js#L145-L283) · [Before (L70-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/205.js#L70-L170)

```diff
-     var AI = eI(5717),
-       XI = eI(10140),
-       aI = eI(10144),
-       KI = eI(10120),
-       SI = eI(769);
-     const fI = 100,
-       GI = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function uI(II) {
-       var LI;
-       const eI = null !== (LI = II.warnings) && void 0 !== LI ? LI : [],
-         AI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && GI.some((LI => II.message.includes(LI))) && eI.some((LI => LI.file === II.file && LI.line === II.line))));
-       return AI ? {
-         forWarnings: AI,
-         errors: eI,
-         warnings: []
- ... (85 more removed lines; see GitHub link above)
+     const kV = 3,
+       iV = 0,
+       lV = 1,
+       fV = 2,
+       KV = {
+         uniform: 3,
+         JL: 4,
+         special: 5,
+         volume: 6,
+         sampler: 7,
+         entities: 8,
+         entityGrids: 9
+       },
+       yV = 10,
+       IV = {
+         uniform: 11,
+ ... (123 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/206.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/206.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643)

#### 1. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/206.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/206.js#L4)

```diff
-   10144: (II, LI, eI) => {
+   54396: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L6-L22` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/206.js#L6-L8) · [Before (L6-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/206.js#L6-L22)

```diff
-       forgetOwnShaderPack: () => dI,
-       forgetShaderPackActiveHint: () => MI,
-       isOtherApiVersion: () => lI,
-       isShaderPackActive: () => WI,
-       loadOwnShaderPack: () => zI,
-       pageShaderPackValidationVersion: () => nI,
-       reconcileStoredShaderPackHint: () => OI,
-       removeShaderPack: () => UI,
-       removeShaderPackIf: () => sI,
-       replaceShaderPack: () => CI,
-       restoreOwnShaderPack: () => pI,
-       saveShaderPack: () => BI,
-       shaderPackNeedsCheck: () => DI,
-       storedPackOutcome: () => FI,
-       storedShaderPackFiles: () => vI,
-       switchShaderPack: () => hI,
- ... (1 more removed lines; see GitHub link above)
+       compilePagePack: () => dV,
+       prefetchCompiler: () => yV,
+       reconcileHint: () => IV
```

#### 3. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L24-L33` → after: `L10-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L10-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/206.js#L10-L159) · [Before (L24-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/206.js#L24-L33)

```diff
-     var AI = eI(7931),
-       XI = eI(7926),
-       aI = eI(42),
-       KI = eI(5717),
-       SI = eI(1059),
-       fI = eI(5681),
-       GI = eI(10150),
-       uI = eI(10120);
-     const yI = "shaderPackOwn";
-     let TI = null;
+     var kV = FV(10375),
+       iV = FV(10411),
+       lV = FV(10393),
+       fV = FV(10405),
+       KV = FV(10409);
+ 
+     function yV() {
+       (0, kV.loadPageShaderPackCompiler)()
+     }
+     async function IV() {
+       const VV = await (0, kV.loadPageShaderPackCompiler)();
+       await (VV ? (0, iV.reconcileStoredShaderPackHint)(VV) : (0, iV.forgetShaderPackActiveHint)())
+     }
+     async function dV(VV) {
+       var GV;
+       const FV = await (0, kV.loadPageShaderPackCompiler)();
+ ... (134 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L37-L42` → after: `L163-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L163-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/206.js#L163-L168) · [Before (L37-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/206.js#L37-L42)

```diff
-         manifest: II.manifest,
-         files: (0, AI.p)(II.files),
-         validation: LI,
-         ...eI && {
-           listing: eI
-         }
+         headerVersion: (0, lV.pageShaderPackValidationVersion)(VV),
+         ok: 0 === GV.length,
+         errors: GV.slice(0, yV),
+         moreErrors: Math.max(0, GV.length - yV),
+         offInStrict: FV.offInStrict,
+         warnings: FV.warnings
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/207.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/207.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376)

#### 1. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L4-L6` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L4-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L4-L22) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L4-L6)

```diff
-   12816: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => SI
+   10411: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       forgetOwnShaderPack: () => OV,
+       forgetShaderPackActiveHint: () => UV,
+       isOtherApiVersion: () => BV,
+       isShaderPackActive: () => pV,
+       loadOwnShaderPack: () => oV,
+       pageShaderPackValidationVersion: () => mV,
+       reconcileStoredShaderPackHint: () => CV,
+       removeShaderPack: () => TV,
+       removeShaderPackIf: () => cV,
+       replaceShaderPack: () => tV,
+       restoreOwnShaderPack: () => wV,
+       saveShaderPack: () => gV,
+       shaderPackNeedsCheck: () => DV,
+       storedPackOutcome: () => aV,
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L8-L1142` → after: `L24-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L24-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L24-L33) · [Before (L8-L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L8-L1142)

```diff
-     var AI = eI(26),
-       XI = eI(1438),
-       aI = eI(10176),
-       KI = eI(1336);
- 
-     function SI(II) {
-       let {
-         note: LI
-       } = II;
-       const {
-         t: eI
-       } = (0, XI.C)(), {
-         clientEscMenuOptions: SI
-       } = (0, AI.n)(["clientEscMenuOptions"]);
-       return (0, KI.jsx)(aI.e, {
-         label: eI("touchSettings:actionButtons"),
- ... (1119 more removed lines; see GitHub link above)
+     var kV = FV(8124),
+       iV = FV(8120),
+       lV = FV(36),
+       fV = FV(5868),
+       KV = FV(1114),
+       yV = FV(5822),
+       IV = FV(10419),
+       dV = FV(10393);
+     const XV = "shaderPackOwn";
+     let MV = null;
```
