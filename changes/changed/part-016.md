# Changed — Bundle Modifications Report (Part 016 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `16 / 87` (**287** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/219.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/219.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217)

#### 4. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L12` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L12-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/219.js#L12-L24) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/219.js#L12)

```diff
-         super(), this.name = "adsense"
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       }
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const ii = document.getElementsByClassName("ads-popup");
+         for (const ui of ii) ui instanceof HTMLElement && (ui.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 5. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L15-L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/219.js#L27) · [Before (L15-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/219.js#L15-L27)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(VV) {
-           window.adsbygoogle.push(VV)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, iV.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new lV
+         return await (0, Ri.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Ri.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new Wi
```

#### 6. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L30-L49` → after: `L30-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L30-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/219.js#L30-L36) · [Before (L30-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/219.js#L30-L49)

```diff
-         console.log("playPreroll requested");
-         let FV = !1;
-         const kV = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), FV = !0, VV()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === GV ? "start" : "next",
-           name: GV,
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(kV), window.adStartSoPause(null, {
-               preventMovement: !0
-             })
-           },
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
-           },
- ... (4 more removed lines; see GitHub link above)
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), ii()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/220.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/220.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc)

#### 1. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/220.js#L4)

```diff
-   10556: (VV, GV, FV) => {
+   10802: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/220.js#L6)

```diff
-       AditudeSdkAdaptor: () => fV
+       AdMobSdkAdaptor: () => fi
```

#### 3. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L8-L9` → after: `L8-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L8-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L8-L148) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/220.js#L8-L9)

```diff
-     var kV = FV(1835),
-       iV = FV(1526);
+     var ei = Ui(1764),
+       Ri = Ui(22),
+       Wi = Ui(7473),
+       mi = Ui(2319),
+       li = Ui(2345),
+       Gi = Ui(910),
+       Ii = Ui(10804),
+       vi = Ui(1978),
+       Si = Ui(1991),
+       Pi = Ui(1982);
+ 
+     function Di(ii, ui, Ui) {
+       try {
+         (0, Si.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: ii,
+ ... (125 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L11-L12` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L150-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L150-L173) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/220.js#L11-L12)

```diff
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
+       mobileAndroid: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
+           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
+           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
+           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
+           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
+           square_1: "ca-app-pub-5991928098122027/6381115670"
+         },
+         rewarded: "ca-app-pub-5991928098122027/5726886857",
+         interstitial: "ca-app-pub-5991928098122027/1979213537"
+       },
+       mobileIos: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/4652945503",
+           leaderboard_4: "ca-app-pub-5991928098122027/2921518285",
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L14-L16` → after: `L175-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L175-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L175-L196) · [Before (L14-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/220.js#L14-L16)

```diff
-     class fV extends kV.c {
-       constructor() {
-         super(), this.name = "aditude"
+     class fi extends ei.b {
+       constructor(ii) {
+         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
+           const ui = this.unsettledInterstitials[0];
+           var Ui;
+           "ads.showInterstitial" !== ii || void 0 === ui || ui.opened || (ui.opened = !0, null === (Ui = ui.onCovers) || void 0 === Ui || Ui.call(ui))
+         })), mi.appBridge.on("ads.bannerStatus", (ii => {
+           let {
+             placementId: ui,
+             shown: Ui,
+             error: ei
+           } = ii;
+           const Ri = this.loadsAwaitingAnswer.delete(ui),
+             Wi = this.isPlacementUp(ui);
+           if (this.answers.answered(ui, {
+               answersLoad: Ri,
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L19-L24` → after: `L199-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L199-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L199-L209) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/220.js#L19-L24)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, iV.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new fV
-       }
-       playVideoAd(VV, GV) {
-         this.playVideoOrRewarded("video", VV, VV)
+         const ii = "mobileIos" === si.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${ii}`), new fi(ii)
+       }
+       muteGameDuring(ii) {
+         return this.fullScreenAdsInFlight++, Ri.c.set({
+           soundOnFromAd: !1
+         }), ii.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Ri.c.set({
+             soundOnFromAd: !0
+           }), Wi.c.recoverAudio())
+         }))
```

#### 7. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L27` → after: `L212-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L212-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L212-L273) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/220.js#L27)

```diff
-         this.playVideoOrRewarded("rewarded", VV, GV)
+         const Ui = this.adUnitIds.rewarded,
+           ei = mi.appBridge.request("ads.showRewarded", {
+             placementId: Ui
+           });
+         Yi("rewarded", "ads.showRewarded", ei, this.muteGameDuring(ei).then((Ui => {
+           let {
+             rewarded: ei
+           } = Ui;
+           ei ? ii() : ui()
+         }), (ii => {
+           console.warn(`AD ${Ui}: AdMob rewarded failed:`, ii), ui()
+         })), (ii => {
+           let {
+             rewarded: ui
+           } = ii;
+           return ui ? "rewarded" : "not_rewarded"
+ ... (46 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L43-L69` → after: `L277-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L277-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L277-L304) · [Before (L43-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/220.js#L43-L69)

```diff
-         let iV = !1;
-         const fV = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", iV = !0
-           },
-           KV = (VV, GV) => {
-             console.error(`AD: Error while playing Aditude video ad: ${VV}:`, GV), fV(), FV()
-           };
-         if (console.log(`AD: Requesting Aditude ${VV} ad`), void 0 === (null === (kV = window.tude) || void 0 === kV ? void 0 : kV.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${VV} ad playing`), void KV("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: lV[VV],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((FV => {
- ... (11 more removed lines; see GitHub link above)
+         const Ui = (0, Oi.e)(ii),
+           ei = this.adUnitIds.banners[Ui];
+         if (void 0 === ei) return;
+         const Ri = document.getElementById(ii.divId);
+         if (!Ri) return console.warn(`AD ${Ui}: AdMob renderBanner called but div ${ii.divId} is not in DOM`), void this.clearKeptBanner(ii);
+         const Wi = Ri.getBoundingClientRect(),
+           li = window.innerWidth,
+           Gi = window.innerHeight;
+         if (0 === li || 0 === Gi) return console.warn(`AD ${Ui}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(ii);
+         const Ii = (0, ji.i)(ii.alias, Wi.width, Wi.height);
+         if (0 === Ii.length) {
+           console.log(`AD ${Ui}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${Wi.width}x${Wi.height} slot`);
+           const ii = this.bannerPlacementByBloxdId.get(Ui);
+           return void(void 0 !== ii && this.dropBanner(Ui, ii))
+         }
+         const vi = this.bannerPlacementByBloxdId.get(Ui) === ei,
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L71-L79` → after: `L306-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L306-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L306-L386) · [Before (L71-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/220.js#L71-L79)

```diff
-               kV(500), kV(1e3), kV(1500), kV(2e3)
-             })).catch((VV => {
-               KV("Error occurred while requesting instream player", VV)
-             }))
-           } catch (FV) {
-             KV("Failed to request instream player", FV)
-           }
-         }))
-       }
+             return mi.left >= -1 && mi.top >= -1 && mi.right <= Ui.width + 1 && mi.bottom <= Ui.height + 1 ? (0, Vi.h)(mi, ui.width * ei / 2, ui.height * ei / 2) : {
+               left: ni.c.clamp(ii.left, 0, Ui.width),
+               top: ni.c.clamp(ii.top, 0, Ui.height),
+               right: ni.c.clamp(ii.right, 0, Ui.width),
+               bottom: ni.c.clamp(ii.bottom, 0, Ui.height)
+             }
+           }(Wi, Di, {
+             width: li,
+             height: Gi
+           }, ji.e),
+           Xi = {
+             x1: Zi.left / li * 100,
+             y1: Zi.top / Gi * 100,
+             x2: Zi.right / li * 100,
+             y2: Zi.bottom / Gi * 100
+           };
+ ... (65 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/221.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/221.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928)

#### 1. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L5-L3063` → after: `L4-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L4-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/221.js#L4-L51) · [Before (L5-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/221.js#L5-L3063)

```diff
-   10582: (VV, GV, FV) => {
-     var kV = FV(10590);
-     GV.d = {
-       prefix: kV.prefix,
-       iconName: kV.iconName,
-       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
-     }, GV.g = GV.d, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
-   },
-   10598: (VV, GV) => {
-     var FV = "alarm-clock",
-       kV = [9200],
-       iV = "f34e",
-       lV = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     GV.d = {
-       prefix: "fas",
-       iconName: FV,
- ... (3043 more removed lines; see GitHub link above)
+   10817: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       AdsenseForGamesSdkAdaptor: () => Wi
+     });
+     var ei = Ui(1764),
+       Ri = Ui(1442);
+     class Wi extends ei.b {
+       constructor() {
+         super(), this.name = "adsense"
+       }
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ii) {
+           window.adsbygoogle.push(ii)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+ ... (32 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/222.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/222.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783)

#### 1. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/222.js#L4-L6) · [Before (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/222.js#L4-L28)

```diff
-   12210: (VV, GV) => {
-     var FV = "youtube",
-       kV = [61802],
-       iV = "f167",
-       lV = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     GV.d = {
-       prefix: "fab",
-       iconName: FV,
-       icon: [576, 512, kV, iV, lV]
-     }, GV.f = GV.d
-   },
-   41553: (VV, GV) => {
-     var FV = "anchor",
-       kV = [9875],
-       iV = "f13d",
-       lV = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   10826: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       AditudeSdkAdaptor: () => mi
```

#### 2. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L30-L281` → after: `L8-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L8-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/222.js#L8-L80) · [Before (L30-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/222.js#L30-L281)

```diff
-     var FV = "bolt",
-       kV = [9889, "zap"],
-       iV = "f0e7",
-       lV = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     GV.definition = {
-       prefix: "fas",
-       iconName: FV,
-       icon: [448, 512, kV, iV, lV]
-     }, GV.faBolt = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 448, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
-   },
-   10825: (VV, GV) => {
-     var FV = "circle",
-       kV = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       iV = "f111",
-       lV = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     GV.b = {
- ... (236 more removed lines; see GitHub link above)
+     var ei = Ui(1764),
+       Ri = Ui(1442);
+     const Wi = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class mi extends ei.b {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, Ri.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new mi
+       }
+       playVideoAd(ii, ui) {
+ ... (57 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/223.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/223.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e)

#### 1. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L4-L11` → after: `L5-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L5-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L5-L56) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L4-L11)

```diff
-   12899: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => gV,
-       d: () => RV,
-       f: () => eV,
-       j: () => jV,
-       m: () => LV,
-       p: () => MV
+   10851: (ii, ui, Ui) => {
+     var ei = Ui(10854);
+     ui.b = {
+       prefix: ei.prefix,
+       iconName: ei.iconName,
+       icon: [ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData]
+     }, ui.d = ui.b, ei.prefix, ei.iconName, ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData, ei.aliases
+   },
+   10860: (ii, ui) => {
+     var Ui = "alarm-clock",
+       ei = [9200],
+       Ri = "f34e",
+       Wi = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     ui.e = {
+       prefix: "fas",
+       iconName: Ui,
+ ... (36 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L13-L137` → after: `L58-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L58-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L58-L136) · [Before (L13-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L13-L137)

```diff
-     FV(76);
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(799),
-       fV = FV(3319),
-       KV = FV(1565),
-       yV = FV(5029),
-       IV = FV(12907),
-       dV = FV(1444);
- 
-     function XV(VV) {
-       return (0, IV.q)(VV, lV.j, IV.g, IV.i, IV.j)
-     }
- 
-     function MV(VV) {
-       const GV = [];
- ... (109 more removed lines; see GitHub link above)
+     var Ui = "angles-up",
+       ei = ["angle-double-up"],
+       Ri = "f102",
+       Wi = "M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 109.3 329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160zm160 352l-160-160c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0 … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [384, 512, ei, Ri, Wi]
+     }, ui.faAnglesUp = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 384, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   10891: (ii, ui) => {
+     var Ui = "archway",
+       ei = [],
+       Ri = "f557",
+       Wi = "M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l448 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zm0 384c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0 0-128c0-53 43-96 96-96s96 43 96 96l0 128 128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-272-448 0 0 272z";
+     ui.b = {
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L139-L329` → after: `L138-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L138-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L138-L166) · [Before (L139-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L139-L329)

```diff
-     var kV = FV(76),
-       iV = FV(7008),
-       lV = FV(1472),
-       fV = FV(1966),
-       KV = FV(27),
-       yV = FV(6432),
-       IV = FV(3319),
-       dV = FV(799),
-       XV = FV(2645),
-       MV = FV(2696),
-       LV = FV(1565),
-       jV = FV(21),
-       RV = FV(2208),
-       eV = FV(12899),
-       gV = FV(12912),
-       YV = FV(12907),
- ... (175 more removed lines; see GitHub link above)
+     var Ui = "arrow-up-right-from-square",
+       ei = ["external-link"],
+       Ri = "f08e",
+       Wi = "M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35. … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faArrowUpRightFromSquare = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   10935: (ii, ui, Ui) => {
+     var ei = Ui(10944);
+     ui.e = {
+       prefix: ei.prefix,
+       iconName: ei.iconName,
+       icon: [ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L331-L334` → after: `L168-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L168-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L168-L176) · [Before (L331-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L331-L334)

```diff
-     var kV = FV(2626);
-     const iV = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       lV = VV => "string" === typeof VV.icon && "" !== VV.icon && "string" === typeof VV.keycode && iV.test(VV.keycode),
-       fV = VV => "Space" === VV ? "_" : kV.h[VV]
+     var Ui = "arrows-left-right",
+       ei = ["arrows-h"],
+       Ri = "f07e",
+       Wi = "M470.6 374.6l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l41.4 41.4-357.5 0 41.4-41.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-96 96c-6 6-9.4 14.1-9.4 22.6s3.4 16.6 9.4 22.6l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45. … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [576, 512, ei, Ri, Wi]
+     }, ui.faArrowsLeftRight = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 576, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 5. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L336-L338` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L178-L180) · [Before (L336-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L336-L338)

```diff
-   12912: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => iV
+   10954: (ii, ui) => {
+     Object.defineProperty(ui, "__esModule", {
+       value: !0
```

#### 6. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L340-L344` → after: `L182-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L182-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L182-L190) · [Before (L340-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L340-L344)

```diff
-     var kV = FV(21);
- 
-     function iV() {
-       return !kV.e.get("isTouchScreen") && null !== document.pointerLockElement
-     }
+     var Ui = "arrows-rotate",
+       ei = [128472, "refresh", "sync"],
+       Ri = "f021",
+       Wi = "M65.9 228.5c13.3-93 93.4-164.5 190.1-164.5 53 0 101 21.5 135.8 56.2 .2 .2 .4 .4 .6 .6l7.6 7.2-47.9 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-128c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 53.4-11.3-10.7C390.5 28.6 326.5 0 256 0 127 0 20.3 95.4 2.6  … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faArrowsRotate = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 7. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L346-L354` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L192-L194) · [Before (L346-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L346-L354)

```diff
-   12934: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => XV,
-       d: () => RV,
-       f: () => jV,
-       g: () => wV,
-       h: () => eV,
-       l: () => YV,
-       p: () => gV
+   10944: (ii, ui) => {
+     Object.defineProperty(ui, "__esModule", {
+       value: !0
```

#### 8. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L356-L527` → after: `L196-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L196-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L196-L240) · [Before (L356-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L356-L527)

```diff
-     var kV = FV(76),
-       iV = FV(4307),
-       lV = FV(27),
-       fV = FV(21),
-       KV = FV(12943),
-       yV = FV(12930),
-       IV = FV(971),
-       dV = FV(5006);
-     const XV = 2e3,
-       MV = 2,
-       LV = 8;
- 
-     function jV(VV, GV) {
-       let {
-         lowPriority: FV = !1
-       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
- ... (156 more removed lines; see GitHub link above)
+     var Ui = "arrows-up-down-left-right",
+       ei = ["arrows"],
+       Ri = "f047",
+       Wi = "M278.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l9.4-9.4 0 114.7-114.7 0 9.4-9.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3l64 64c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 114.7  … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faArrowsUpDownLeftRight = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   10958: (ii, ui) => {
+     var Ui = "award",
+       ei = [],
+       Ri = "f559",
+       Wi = "M245.9-25.9c-13.4-8.2-30.3-8.2-43.7 0-24.4 14.9-39.5 18.9-68.1 18.3-15.7-.4-30.3 8.1-37.9 21.9-13.7 25.1-24.8 36.2-49.9 49.9-13.8 7.5-22.2 22.2-21.9 37.9 .7 28.6-3.4 43.7-18.3 68.1-8.2 13.4-8.2 30.3 0 43.7 14.9 24.4 18.9 39.5 18.3 68.1-.4 15.7 8.1 30.3 21.9 37.9 22.1  … [truncated]
+     ui.e = {
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L529-L556` → after: `L242-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L242-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L242-L318) · [Before (L529-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L529-L556)

```diff
-     const kV = 14,
-       iV = 6,
-       lV = (kV + iV) / 2,
-       fV = 200,
-       KV = fV / 2,
-       yV = fV / 2 - 1,
-       IV = iV / kV * (fV / 2),
-       dV = (VV, GV) => -Math.PI / 2 + 2 * VV * Math.PI / GV,
-       XV = (VV, GV, FV) => {
-         const kV = 2 * Math.PI / FV;
-         return (Math.round((Math.atan2(GV, VV) + Math.PI / 2) / kV) % FV + FV) % FV
-       },
-       MV = .5,
-       LV = (VV, GV, FV) => Math.hypot(VV.x, VV.y) < MV ? FV : XV(VV.x, VV.y, GV),
-       jV = (VV, GV, FV, kV, iV) => {
-         const lV = Math.PI / GV,
- ... (12 more removed lines; see GitHub link above)
+     var Ui = "bars",
+       ei = ["navicon"],
+       Ri = "f0c9",
+       Wi = "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-3 … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [448, 512, ei, Ri, Wi]
+     }, ui.faBars = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 448, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   10983: (ii, ui) => {
+     var Ui = [128716],
+       ei = "f236",
+       Ri = "M32 32c17.7 0 32 14.3 32 32l0 224 224 0 0-128c0-17.7 14.3-32 32-32l160 0c53 0 96 43 96 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64-448 0 0 64c0 17.7-14.3 32-32 32S0 465.7 0 448L0 64C0 46.3 14.3 32 32 32zm80 160a64 64 0 1 1 128 0 64 64 0 1 1 -128 0z";
+     ui.d = {
+       prefix: "fas",
+ ... (61 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L558-L654` → after: `L320-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L320-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L320-L375) · [Before (L558-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L558-L654)

```diff
-     var kV = FV(76),
-       iV = FV(21),
-       lV = FV(12930),
-       fV = FV(12934),
-       KV = FV(5006),
-       yV = FV(12899),
-       IV = FV(12943),
-       dV = FV(1754);
-     const XV = 150,
-       MV = 1e3;
- 
-     function LV() {
-       const VV = (0, dV.n)("wheelClosedDraw");
-       return "zero" === VV || "off" === VV ? VV : "nearZero"
-     }
- 
- ... (81 more removed lines; see GitHub link above)
+     var Ui = "bolt",
+       ei = [9889, "zap"],
+       Ri = "f0e7",
+       Wi = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [448, 512, ei, Ri, Wi]
+     }, ui.faBolt = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 448, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11027: (ii, ui) => {
+     var Ui = "bookmark",
+       ei = [128278, 61591],
+       Ri = "f02e",
+       Wi = "M64 0C28.7 0 0 28.7 0 64L0 480c0 11.5 6.2 22.2 16.2 27.8s22.3 5.5 32.2-.4L192 421.3 335.5 507.4c9.9 5.9 22.2 6.1 32.2 .4S384 491.5 384 480l0-416c0-35.3-28.7-64-64-64L64 0z";
+     ui.b = {
+ ... (40 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L656-L673` → after: `L377-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L377-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L377-L452) · [Before (L656-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L656-L673)

```diff
-     var kV = FV(76),
-       iV = FV(12874),
-       lV = FV(4304);
- 
-     function fV() {
-       const VV = (0, lV.l)("shopInfo"),
-         [, GV] = (0, kV.useState)((() => (0, iV.b)(VV)));
-       return (0, lV.h)("shopInfo", (VV => {
-         GV((0, iV.b)(VV))
-       })), !(0, iV.b)(VV)
-     }
-   },
-   12838: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => lV,
-       f: () => fV,
- ... (2 more removed lines; see GitHub link above)
+     var Ui = "camera",
+       ei = [62258, "camera-alt"],
+       Ri = "f030",
+       Wi = "M149.1 64.8L138.7 96 64 96C28.7 96 0 124.7 0 160L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64l-74.7 0-10.4-31.2C356.4 45.2 338.1 32 317.4 32L194.6 32c-20.7 0-39 13.2-45.5 32.8zM256 192a96 96 0 1 1 0 192 96 96 0 1 1 0-192z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faCamera = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11055: (ii, ui, Ui) => {
+     var ei = Ui(11057);
+     ui.e = {
+       prefix: ei.prefix,
+       iconName: ei.iconName,
+       icon: [ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData]
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L675-L717` → after: `L454-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L454-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L454-L532) · [Before (L675-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L675-L717)

```diff
-     var kV = FV(12846);
-     const iV = VV => {
-         const GV = [];
-         VV.holdingGun && GV.push({
-           kind: "reload"
-         }), VV.touchscreenActionButton && GV.push({
-           kind: "touchButton",
-           label: VV.touchscreenActionButton
-         });
-         for (const lV of null !== (FV = null === (iV = VV.customButtons) || void 0 === iV ? void 0 : iV.filter(kV.f)) && void 0 !== FV ? FV : []) {
-           var FV, iV;
-           GV.push({
-             kind: "customButton",
-             id: lV.id,
-             icon: lV.icon,
-             description: lV.description
- ... (27 more removed lines; see GitHub link above)
+     var Ui = "cart-shopping",
+       ei = [128722, "shopping-cart"],
+       Ri = "f07a",
+       Wi = "M24-16C10.7-16 0-5.3 0 8S10.7 32 24 32l45.3 0c3.9 0 7.2 2.8 7.9 6.6l52.1 286.3c6.2 34.2 36 59.1 70.8 59.1L456 384c13.3 0 24-10.7 24-24s-10.7-24-24-24l-255.9 0c-11.6 0-21.5-8.3-23.6-19.7l-5.1-28.3 303.6 0c30.8 0 57.2-21.9 62.9-52.2L568.9 69.9C572.6 50.2 557.5 32 537.4  … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [640, 512, ei, Ri, Wi]
+     }, ui.faCartShopping = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 640, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11097: (ii, ui) => {
+     var Ui = "check",
+       ei = [10003, 10004],
+       Ri = "f00c",
+       Wi = "M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z";
+     ui.c = {
+ ... (63 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L719-L740` → after: `L534-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L534-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L534-L542) · [Before (L719-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L719-L740)

```diff
-     var kV = FV(76),
-       iV = FV(27),
-       lV = FV(1966),
-       fV = FV(12838),
-       KV = FV(12854);
-     let yV = null;
-     const IV = () => yV,
-       dV = VV => {
-         (0, fV.h)(yV, VV) || (yV = VV, iV.i.wX(KV.e, yV))
-       },
-       XV = () => {
-         const [VV, GV] = (0, kV.useState)(IV);
-         return (0, lV.d)(KV.e, GV), VV
-       };
-     let MV = !1;
-     const LV = VV => {
- ... (6 more removed lines; see GitHub link above)
+     var Ui = "circle-info",
+       ei = ["info-circle"],
+       Ri = "f05a",
+       Wi = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faCircleInfo = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 14. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L742-L750` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L544-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L544-L546) · [Before (L742-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L742-L750)

```diff
-   12854: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => lV,
-       e: () => kV,
-       h: () => iV,
-       i: () => KV,
-       m: () => yV,
-       o: () => IV,
-       s: () => fV
+   11134: (ii, ui) => {
+     Object.defineProperty(ui, "__esModule", {
+       value: !0
```

#### 15. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L752-L765` → after: `L548-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L548-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L548-L571) · [Before (L752-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L752-L765)

```diff
-     const kV = "controllerActionHintChanged",
-       iV = "controllerActionWheelHintChanged",
-       lV = "controllerOpenChat",
-       fV = "controllerSneakToggledChanged",
-       KV = "controllerAttackLatchedChanged",
-       yV = "controllerDropStackHoldChanged",
-       IV = "controllerPickBlockHintChanged"
-   },
-   12787: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => fV,
-       g: () => lV,
-       j: () => yV,
-       l: () => KV
+     var Ui = "circle-plus",
+       ei = ["plus-circle"],
+       Ri = "f055",
+       Wi = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM232 344l0-64-64 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l64 0 0-64c0-13.3 10.7-24 24-24s24 10.7 24 24l0 64 64 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-64 0 0 64c0 13.3-10.7 24-24 24s-24-10.7-24-24z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faCirclePlus = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11136: (ii, ui) => {
+     var Ui = "circle-xmark",
+       ei = [61532, "times-circle", "xmark-circle"],
+       Ri = "f057",
+       Wi = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c9.4-9.4 24.6-9.4 33.9 0l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4- … [truncated]
+     ui.d = {
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L767-L791` → after: `L573-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L573-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L573-L581) · [Before (L767-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L767-L791)

```diff
-     var kV = FV(1966),
-       iV = FV(1920);
-     const lV = "controllerInventoryCursorChanged",
-       fV = {
-         showing: !1,
-         kind: null,
-         holding: !1,
-         slotHasItem: !1,
-         pressHints: null,
-         hasCategories: !1,
-         hasList: !1,
-         openButtonCloses: !1,
-         steppingSlots: !1,
-         quickMoveToHotbar: !1,
-         dropStackHold: null,
-         hotbarPicking: !1
- ... (9 more removed lines; see GitHub link above)
+     var Ui = "clock-rotate-left",
+       ei = ["history"],
+       Ri = "f1da",
+       Wi = "M288 64c106 0 192 86 192 192S394 448 288 448c-65.2 0-122.9-32.5-157.6-82.3-10.1-14.5-30.1-18-44.6-7.9s-18 30.1-7.9 44.6C124.1 468.6 201 512 288 512 429.4 512 544 397.4 544 256S429.4 0 288 0C202.3 0 126.5 42.1 80 106.7L80 80c0-17.7-14.3-32-32-32S16 62.3 16 80l0 112c0 1 … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [576, 512, ei, Ri, Wi]
+     }, ui.faClockRotateLeft = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 576, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 17. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L793-L801` → after: `L583-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L583-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L583-L670) · [Before (L793-L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L793-L801)

```diff
-   12778: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => MV,
-       e: () => KV,
-       g: () => yV,
-       j: () => fV,
-       l: () => lV,
-       n: () => dV,
-       r: () => XV
+   11158: (ii, ui) => {
+     var Ui = "cloud-bolt",
+       ei = [127785, "thunderstorm"],
+       Ri = "f76c",
+       Wi = "M0 224c0 53 43 96 96 96l38.6 0 124.1-111c12.2-10.9 28-17 44.4-17 44.6 0 76.5 43 63.7 85.7L354.1 320 416 320c53 0 96-43 96-96s-43-96-96-96c-.5 0-1.1 0-1.6 0 1.1-5.2 1.6-10.5 1.6-16 0-44.2-35.8-80-80-80-24.3 0-46.1 10.9-60.8 28-18.7-35.7-56.1-60-99.2-60-61.9 0-112 50.1- … [truncated]
+     ui.e = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.f = ui.e
+   },
+   11161: (ii, ui) => {
+     var Ui = "cloud-fog",
+       ei = [127787, "fog"],
+       Ri = "f74e",
+       Wi = "M32 224c0 53 43 96 96 96l320 0c53 0 96-43 96-96s-43-96-96-96c-.5 0-1.1 0-1.6 0 1.1-5.2 1.6-10.5 1.6-16 0-44.2-35.8-80-80-80-24.3 0-46.1 10.9-60.8 28-18.7-35.7-56.1-60-99.2-60-61.9 0-112 50.1-112 112 0 7.1 .7 14.1 1.9 20.8-38.3 12.6-65.9 48.7-65.9 91.2zM512 392c0-13.3- … [truncated]
+ ... (72 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L803-L827` → after: `L672-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L672-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L672-L680) · [Before (L803-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L803-L827)

```diff
-     let kV = null;
-     const iV = new Set,
-       lV = VV => (kV = VV, () => {
-         if (kV === VV) {
-           kV = null;
-           for (const VV of iV) VV()
-         }
-       }),
-       fV = VV => (iV.add(VV), () => {
-         iV.delete(VV)
-       }),
-       KV = () => kV,
-       yV = () => null !== kV;
-     let IV = null;
-     const dV = VV => {
-         IV = VV
- ... (9 more removed lines; see GitHub link above)
+     var Ui = "comment-dots",
+       ei = [128172, 62075, "commenting"],
+       Ri = "f4ad",
+       Wi = "M256 480c141.4 0 256-107.5 256-240S397.4 0 256 0 0 107.5 0 240c0 54.3 19.2 104.3 51.6 144.5L2.8 476.8c-4.8 9-3.3 20 3.6 27.5s17.8 9.8 27.1 5.8l118.4-50.7C183.7 472.6 218.9 480 256 480zM128 208a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64z … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faCommentDots = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 19. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L829-L832` → after: `L682-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L682-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L682-L714) · [Before (L829-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L829-L832)

```diff
-   12789: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => lV,
-       f: () => fV
+   11213: (ii, ui) => {
+     var Ui = "comment-smile",
+       ei = [],
+       Ri = "f4b4",
+       Wi = "M256 480c141.4 0 256-107.5 256-240S397.4 0 256 0 0 107.5 0 240c0 54.3 19.2 104.3 51.6 144.5L2.8 476.8c-4.8 9-3.3 20 3.6 27.5s17.8 9.8 27.1 5.8l118.4-50.7C183.7 472.6 218.9 480 256 480zM192 160a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64z … [truncated]
+     ui.b = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.f = ui.b
+   },
+   11217: (ii, ui, Ui) => {
+     var ei = Ui(11207);
+     ui.d = {
+       prefix: ei.prefix,
+       iconName: ei.iconName,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L834-L858` → after: `L716-L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L716-L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L716-L884) · [Before (L834-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L834-L858)

```diff
-     var kV = FV(76);
-     const iV = new WeakMap,
-       lV = VV => {
-         var GV, FV;
-         return null !== (GV = null === (FV = iV.get(VV)) || void 0 === FV ? void 0 : FV.current) && void 0 !== GV ? GV : null
-       },
-       fV = (VV, GV) => {
-         const FV = (0, kV.useRef)(GV);
-         FV.current = GV;
-         const lV = (0, kV.useRef)(null);
-         (0, kV.useEffect)((() => {
-           const GV = VV.current,
-             kV = lV.current;
-           GV !== kV && (kV && iV.get(kV) === FV && iV.delete(kV), lV.current = GV, GV && iV.set(GV, FV))
-         })), (0, kV.useEffect)((() => () => {
-           const VV = lV.current;
- ... (9 more removed lines; see GitHub link above)
+     var Ui = "computer-mouse",
+       ei = [128433, "mouse"],
+       Ri = "f8cc",
+       Wi = "M0 192l168 0 0-192-8 0C71.6 0 0 71.6 0 160l0 32zm0 48L0 352c0 88.4 71.6 160 160 160l64 0c88.4 0 160-71.6 160-160l0-112-384 0zm384-48l0-32C384 71.6 312.4 0 224 0l-8 0 0 192 168 0z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [384, 512, ei, Ri, Wi]
+     }, ui.faComputerMouse = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 384, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11226: (ii, ui) => {
+     var Ui = "cookie",
+       ei = [127850],
+       Ri = "f563",
+       Wi = "M247.2 17c-22.1-3.1-44.6 .9-64.4 11.4l-74 39.5C89.1 78.4 73.2 94.9 63.4 115L26.7 190.6c-9.8 20.1-13 42.9-9.1 64.9l14.5 82.8c3.9 22.1 14.6 42.3 30.7 57.9l60.3 58.4c16.1 15.6 36.6 25.6 58.7 28.7l83 11.7c22.1 3.1 44.6-.9 64.4-11.4l74-39.5c19.7-10.5 35.6-27 45.4-47.2l36.7 … [truncated]
+     ui.c = {
+ ... (153 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L860-L870` → after: `L886-L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L886-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L886-L894) · [Before (L860-L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L860-L870)

```diff
-     FV(27);
-     var kV = FV(2642),
-       iV = FV(1920),
-       lV = FV(1909);
-     const fV = VV => {
-         var GV, FV;
-         return (0, lV.k)() && null !== (GV = null === (FV = (0, iV.f)()) || void 0 === FV ? void 0 : FV.getGlyphForNoaAction(VV)) && void 0 !== GV ? GV : null
-       },
-       KV = "controllerGlyph:",
-       yV = VV => VV.startsWith(KV);
-     lV.b, kV.e, kV.d
+     var Ui = "ellipsis",
+       ei = ["ellipsis-h"],
+       Ri = "f141",
+       Wi = "M0 256a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm168 0a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm224-56a56 56 0 1 1 0 112 56 56 0 1 1 0-112z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [448, 512, ei, Ri, Wi]
+     }, ui.faEllipsis = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 448, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 22. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L872-L876` → after: `L896-L986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L896-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L896-L986) · [Before (L872-L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L872-L876)

```diff
-   12237: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => fV,
-       f: () => yV,
-       j: () => lV
+   11338: (ii, ui, Ui) => {
+     var ei = Ui(11332);
+     ui.c = {
+       prefix: ei.prefix,
+       iconName: ei.iconName,
+       icon: [ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData]
+     }, ui.d = ui.c, ei.prefix, ei.iconName, ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData, ei.aliases
+   },
+   11344: (ii, ui) => {
+     var Ui = "exclamation",
+       ei = [10069, 10071, 61738],
+       Ri = "M64 432c22.1 0 40 17.9 40 40s-17.9 40-40 40-40-17.9-40-40c0-22.1 17.9-40 40-40zM64 0c26.5 0 48 21.5 48 48 0 .6 0 1.1 0 1.7l-16 304c-.9 17-15 30.3-32 30.3S33 370.7 32 353.7L16 49.7c0-.6 0-1.1 0-1.7 0-26.5 21.5-48 48-48z";
+     ui.e = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [128, 512, ei, "21", Ri]
+ ... (75 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L878-L938` → after: `L988-L1011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L988-L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L988-L1011) · [Before (L878-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L878-L938)

```diff
-     const kV = (VV, GV) => {
-         var FV, kV;
-         return null !== (FV = VV && (null === (kV = Object.getOwnPropertyDescriptor(VV, GV)) || void 0 === kV ? void 0 : kV.get)) && void 0 !== FV ? FV : null
-       },
-       iV = VV => {
-         const GV = VV.vendorName;
-         return "string" === typeof GV ? GV : void 0
-       },
-       lV = VV => {
-         const GV = VV;
-         return {
-           index: GV.index,
-           id: GV.id,
-           connected: GV.connected,
-           mapping: GV.mapping,
-           buttons: Array.from(GV.buttons, (VV => ({
- ... (45 more removed lines; see GitHub link above)
+     var Ui = "face-dizzy",
+       ei = ["dizzy"],
+       Ri = "f567",
+       Wi = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM134.1 153.9l25.9 25.9 25.9-25.9c7.8-7.8 20.5-7.8 28.3 0s7.8 20.5 0 28.3l-25.9 25.9 25.9 25.9c7.8 7.8 7.8 20.5 0 28.3s-20.5 7.8-28.3 0l-25.9-25.9-25.9 25.9c-7.8 7.8-20.5 7.8-28.3 0s-7.8-20.5 0-28.3l25.9-25.9-25.9-25.9c- … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faFaceDizzy = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11405: (ii, ui) => {
+     var Ui = "face-raised-eyebrow",
+       ei = [],
+       Ri = "e388",
+       Wi = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm208 0a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm128 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM160 360c0 13.3 10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0c-13.3 0-24 10.7-24 24zM343.1 170.8c5.6-2.8 12.3-2.8 17.9  … [truncated]
+     ui.e = {
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L940-L978` → after: `L1013-L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1013-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1013-L1044) · [Before (L940-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L940-L978)

```diff
-     const kV = {
-         min: .1,
-         max: .3
-       },
-       iV = 1e3,
-       lV = 100;
-     class fV {
-       constructor() {
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
-       }
-       observe(VV, GV) {
-         const FV = null === this.lastMs ? 0 : Math.min(Math.max(0, GV - this.lastMs), lV);
-         this.lastMs = GV;
-         const fV = Math.hypot(VV.x, VV.y);
-         if (fV >= kV.max) return this.anchor = null, void(this.returning = !0);
-         fV >= kV.min || (this.returning = !1);
- ... (23 more removed lines; see GitHub link above)
+     var Ui = "face-smile",
+       ei = [128578, "smile"],
+       Ri = "f118",
+       Wi = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM165.4 321.9c20.4 28 53.4 46.1 90.6 46.1s70.2-18.1 90.6-46.1c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5C356.3 390 309.2 416 256 416s-100.3-26-129.4-65.9c-7.8-10.7-5.4-25.7 5.3-33.5s25.7-5.4 33.5 5.3zM144 208a32 32 0 … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faFaceSmile = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11419: (ii, ui) => {
+     var Ui = "face-worried",
+       ei = [],
+       Ri = "e3a3",
+       Wi = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm-73.6-97.5c-12.4 5.2-26.5-4.1-21.1-16.4 16-36.6 52.4-62.1 94.8-62.1s78.8 25.6 94.8 62.1c5.4 12.3-8.7 21.6-21.1 16.4-22.4-9.5-47.4-14.8-73.7-14.8s-51.3 5.3-73.7 14.8zM144 272a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm192-32a3 … [truncated]
+     ui.c = {
+ ... (16 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L980-L1019` → after: `L1046-L1074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1046-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1046-L1074) · [Before (L980-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L980-L1019)

```diff
-     const kV = VV => ({
-         pressed: VV,
-         value: VV ? 1 : 0
-       }),
-       iV = VV => {
-         const GV = GV => {
-             var FV;
-             return null !== (FV = VV.buttons[GV]) && void 0 !== FV ? FV : kV(!1)
-           },
-           FV = GV => {
-             var FV;
-             return null !== (FV = VV.axes[GV]) && void 0 !== FV ? FV : 0
-           },
-           iV = VV.axes.length > 9,
-           lV = iV ? (VV => {
-             const GV = 0 !== VV;
- ... (24 more removed lines; see GitHub link above)
+     var Ui = "feather-pointed",
+       ei = ["feather-alt"],
+       Ri = "f56b",
+       Wi = "M475.3 .1c9.9-.8 19.6 3 26.6 10s10.8 16.7 10 26.6c-4 49.3-17.4 126.2-46.3 199.7-1.8 4.5-5.5 7.9-10.2 9.3L374.5 270c-3.9 1.2-6.5 4.7-6.5 8.8 0 5.1 4.1 9.2 9.2 9.2l38.6 0c12 0 19.7 12.8 13.5 23.1-4 6.7-8.3 13.2-12.7 19.6-2 2.9-5 5-8.4 6.1L310.5 366c-3.9 1.2-6.5 4.7-6.5  … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faFeatherPointed = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11435: (ii, ui, Ui) => {
+     var ei = Ui(11440);
+     ui.d = {
+       prefix: ei.prefix,
+       iconName: ei.iconName,
+       icon: [ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1021-L1034` → after: `L1076-L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1076-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1076-L1084) · [Before (L1021-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L1021-L1034)

```diff
-     let kV = null;
-     const iV = function(VV) {
-         const GV = {
-           cycle: VV,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return kV = GV, () => {
-           kV === GV && (kV = null)
-         }
-       },
-       lV = () => {
-         var VV;
-         return null !== (VV = kV) && void 0 !== VV && VV.canCycle() ? kV.cycle : null
-       }
+     var Ui = "file-lines",
+       ei = [128441, 128462, 61686, "file-alt", "file-text"],
+       Ri = "f15c",
+       Wi = "M0 64C0 28.7 28.7 0 64 0L213.5 0c17 0 33.3 6.7 45.3 18.7L365.3 125.3c12 12 18.7 28.3 18.7 45.3L384 448c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 64zm208-5.5l0 93.5c0 13.3 10.7 24 24 24L325.5 176 208 58.5zM120 256c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13. … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [384, 512, ei, Ri, Wi]
+     }, ui.faFileLines = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 384, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 27. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1036-L1044` → after: `L1086-L1192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1086-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1086-L1192) · [Before (L1036-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L1036-L1044)

```diff
-   12922: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => iV,
-       c: () => fV,
-       f: () => lV,
-       i: () => kV,
-       j: () => KV,
-       l: () => IV,
-       m: () => dV
+   11458: (ii, ui, Ui) => {
+     var ei = Ui(11440);
+     ui.c = {
+       prefix: ei.prefix,
+       iconName: ei.iconName,
+       icon: [ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData]
+     }, ui.g = ui.c, ei.prefix, ei.iconName, ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData, ei.aliases
+   },
+   11462: (ii, ui) => {
+     var Ui = "film",
+       ei = [127902, 62368, "film-alt", "film-simple"],
+       Ri = "f008",
+       Wi = "M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 1 … [truncated]
+     ui.e = {
+       prefix: "fas",
+       iconName: Ui,
+ ... (91 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1046-L1060` → after: `L1194-L1217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1194-L1217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1194-L1217) · [Before (L1046-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L1046-L1060)

```diff
-     const kV = "controllerActionWheelOpen",
-       iV = "controllerActionWheelAim",
-       lV = "controllerActionWheelCommit",
-       fV = "controllerActionWheelClose",
-       KV = "controllerActionWheelPick";
-     let yV = !1;
-     const IV = () => yV,
-       dV = VV => {
-         yV = VV
-       }
-   },
-   12917: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => lV,
-       g: () => iV
+     var Ui = "gauge-high",
+       ei = [62461, "tachometer-alt", "tachometer-alt-fast"],
+       Ri = "f625",
+       Wi = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zM256 416c35.3 0 64-28.7 64-64 0-16.2-6-31.1-16-42.3l69.5-138.9c5.9-11.9 1.1-26.3-10.7-32.2s-26.3-1.1-32.2 10.7L261.1 288.2c-1.7-.1-3.4-.2-5.1-.2-35.3 0-64 28.7-64 64s28.7 64 64  … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faGaugeHigh = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11527: (ii, ui) => {
+     var Ui = "gavel",
+       ei = ["legal"],
+       Ri = "f0e3",
+       Wi = "M169.6 153.4l-18.7-18.7c-12.5-12.5-12.5-32.8 0-45.3L265.6-25.4c12.5-12.5 32.8-12.5 45.3 0L329.6-6.6c12.5 12.5 12.5 32.8 0 45.3L214.9 153.4c-12.5 12.5-32.8 12.5-45.3 0zM276 211.7l-31.4-31.4 112-112 119.4 119.4-112 112-31.4-31.4-232 232c-15.6 15.6-40.9 15.6-56.6 0s-15.6 … [truncated]
+     ui.d = {
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1062-L1066` → after: `L1219-L1227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1219-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1219-L1227) · [Before (L1062-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L1062-L1066)

```diff
-     let kV = 0;
-     const iV = () => {
-         kV++
-       },
-       lV = () => kV
+     var Ui = "gear",
+       ei = [9881, "cog"],
+       Ri = "f013",
+       Wi = "M195.1 9.5C198.1-5.3 211.2-16 226.4-16l59.8 0c15.2 0 28.3 10.7 31.3 25.5L332 79.5c14.1 6 27.3 13.7 39.3 22.8l67.8-22.5c14.4-4.8 30.2 1.2 37.8 14.4l29.9 51.8c7.6 13.2 4.9 29.8-6.5 39.9L447 233.3c.9 7.4 1.3 15 1.3 22.7s-.5 15.3-1.3 22.7l53.4 47.5c11.4 10.1 14 26.8 6.5 3 … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faGear = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 30. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1068-L1075` → after: `L1229-L1318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1229-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1229-L1318) · [Before (L1068-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L1068-L1075)

```diff
-   12805: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => yV,
-       g: () => iV,
-       k: () => fV,
-       m: () => lV,
-       p: () => kV,
-       r: () => IV
+   11532: (ii, ui) => {
+     var Ui = [128142],
+       ei = "f3a5",
+       Ri = "M116.7 33.8c4.5-6.1 11.7-9.8 19.3-9.8l240 0c7.6 0 14.8 3.6 19.3 9.8l112 152c6.8 9.2 6.1 21.9-1.5 30.4l-232 256c-4.5 5-11 7.9-17.8 7.9s-13.2-2.9-17.8-7.9l-232-256c-7.7-8.5-8.3-21.2-1.5-30.4l112-152zm38.5 39.8c-3.3 2.5-4.2 7-2.1 10.5L210.5 179.8 63.3 192c-4.1 .3-7.3 3.8 … [truncated]
+     ui.c = {
+       prefix: "fas",
+       iconName: "gem",
+       icon: [512, 512, Ui, ei, Ri]
+     }, ui.e = ui.c
+   },
+   11536: (ii, ui) => {
+     var Ui = "gift",
+       ei = [127873],
+       Ri = "f06b",
+       Wi = "M321.5 68.8C329.1 55.9 342.9 48 357.8 48l2.2 0c22.1 0 40 17.9 40 40s-17.9 40-40 40l-73.3 0 34.8-59.2zm-131 0l34.8 59.2-73.3 0c-22.1 0-40-17.9-40-40s17.9-40 40-40l2.2 0c14.9 0 28.8 7.9 36.3 20.8zm89.6-24.3l-24.1 41-24.1-41C215.7 16.9 186.1 0 154.2 0L152 0c-48.6 0-88 39 … [truncated]
+     ui.e = {
+ ... (74 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1077-L1098` → after: `L1320-L1328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1320-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1320-L1328) · [Before (L1077-L1098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L1077-L1098)

```diff
-     const kV = "controllerQuickChatWheelOpen",
-       iV = "controllerQuickChatWheelAim",
-       lV = "controllerQuickChatWheelCommit",
-       fV = "controllerQuickChatWheelClose";
-     let KV = !1;
-     const yV = () => KV,
-       IV = VV => {
-         KV = VV
-       }
-   },
-   12951: (VV, GV, FV) => {
-     function kV(VV, GV) {
-       return 0 === VV.length ? 0 : VV[Math.min(VV.length - 1, Math.floor(GV * VV.length))]
-     }
- 
-     function iV(VV) {
- ... (6 more removed lines; see GitHub link above)
+     var Ui = "hand-fist",
+       ei = [9994, "fist-raised"],
+       Ri = "f6de",
+       Wi = "M160 0c17.7 0 32 14.3 32 32l0 112-64 0 0-112c0-17.7 14.3-32 32-32zM32 64c0-17.7 14.3-32 32-32S96 46.3 96 64l0 80-64 0 0-80zm192 0c0-17.7 14.3-32 32-32s32 14.3 32 32l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96zm96 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 64c0 17.7-14. … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [384, 512, ei, Ri, Wi]
+     }, ui.faHandFist = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 384, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 32. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1100-L1114` → after: `L1330-L1480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1330-L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1330-L1480) · [Before (L1100-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L1100-L1114)

```diff
-   12943: (VV, GV, FV) => {
-     FV.d(GV, {
-       B: () => jV,
-       E: () => BV,
-       H: () => LV,
-       d: () => eV,
-       e: () => RV,
-       i: () => oV,
-       j: () => JV,
-       m: () => gV,
-       o: () => DV,
-       r: () => UV,
-       s: () => AV,
-       w: () => YV,
-       x: () => wV
+   11764: (ii, ui) => {
+     var Ui = "hand-holding-box",
+       ei = [],
+       Ri = "f47b",
+       Wi = "M224 121.7L224 0 176 0c-26.5 0-48 21.5-48 48l0 160c0 26.5 21.5 48 48 48l224 0c26.5 0 48-21.5 48-48l0-160c0-26.5-21.5-48-48-48l-48 0 0 121.7c0 3.5-2.8 6.3-6.3 6.3-1.1 0-2.2-.3-3.1-.8l-46.6-26.6c-4.9-2.8-11-2.8-15.9 0l-46.6 26.6c-1 .5-2 .8-3.1 .8-3.5 0-6.3-2.8-6.3-6.3zM … [truncated]
+     ui.b = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [576, 512, ei, Ri, Wi]
+     }, ui.c = ui.b
+   },
+   11577: (ii, ui) => {
+     var Ui = "hand-holding-medical",
+       ei = [],
+       Ri = "e05c",
+       Wi = "M240 24c0-13.3 10.7-24 24-24l48 0c13.3 0 24 10.7 24 24l0 56 56 0c13.3 0 24 10.7 24 24l0 48c0 13.3-10.7 24-24 24l-56 0 0 56c0 13.3-10.7 24-24 24l-48 0c-13.3 0-24-10.7-24-24l0-56-56 0c-13.3 0-24-10.7-24-24l0-48c0-13.3 10.7-24 24-24l56 0 0-56zM66.7 384l42.5-42.5c24-24 56 … [truncated]
+ ... (135 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1116-L1261` → after: `L1482-L1692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1482-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1482-L1692) · [Before (L1116-L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L1116-L1261)

```diff
-     var kV = FV(27),
-       iV = FV(12947),
-       lV = FV(12951),
-       fV = FV(1754);
-     const KV = 40;
-     let yV = !1,
-       IV = null,
-       dV = null,
-       XV = 0;
- 
-     function MV() {
-       let VV = 0;
-       return GV => {
-         VV >= KV || (VV++, (0, fV.l)("frame", `${GV} at ${(0,lV.b)(performance.now())} ms${VV===KV?" (last of these lines)":""}`))
-       }
-     }
- ... (130 more removed lines; see GitHub link above)
+     var Ui = "hourglass",
+       ei = [9203, 62032, "hourglass-empty"],
+       Ri = "f254",
+       Wi = "M0 32C0 14.3 14.3 0 32 0L352 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 11c0 42.4-16.9 83.1-46.9 113.1l-67.9 67.9 67.9 67.9c30 30 46.9 70.7 46.9 113.1l0 11c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32s14.3-32 32-32l0-11c0-42.4 16.9-83.1 46.9-113.1l67. … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [384, 512, ei, Ri, Wi]
+     }, ui.faHourglass = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 384, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11650: (ii, ui) => {
+     var Ui = "hourglass-clock",
+       ei = [],
+       Ri = "e41b",
+       Wi = "M32 32C32 14.3 46.3 0 64 0L384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 11c0 42.4-16.9 83.1-46.9 113.1l-67.9 67.9 17.9 17.9c-14.4 16.5-26 35.6-34.1 56.4l-29-29-67.9 67.9c-18 18-28.1 42.4-28.1 67.9l0 11 118 0c6 23.3 16.3 45 30 64L64 512c-17.7 0-32-14.3-32-32s14.3-32 32- … [truncated]
+     ui.d = {
+ ... (195 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1263-L1345` → after: `L1694-L3052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1694-L3052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1694-L3052) · [Before (L1263-L1345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L1263-L1345)

```diff
-     var kV = FV(1690),
-       iV = FV(2429),
-       lV = FV(12237),
-       fV = FV(1922),
-       KV = FV(12232),
-       yV = FV(1935),
-       IV = FV(12241),
-       dV = FV(1266);
-     const XV = 2e3,
-       MV = 300,
-       LV = .25,
-       jV = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
-       RV = ["pointermove", "touchmove"];
- 
-     function eV() {
-       let VV = performance.now();
- ... (67 more removed lines; see GitHub link above)
+     var Ui = "location-xmark",
+       ei = ["map-marker-times", "map-marker-xmark"],
+       Ri = "f60e",
+       Wi = "M0 188.6C0 84.4 86 0 192 0S384 84.4 384 188.6c0 119.3-120.2 262.3-170.4 316.8-11.8 12.8-31.5 12.8-43.3 0-50.2-54.5-170.4-197.5-170.4-316.8zm259.9-64.5c-9.4-9.4-24.6-9.4-33.9 0l-33.9 33.9-33.9-33.9c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l33.9 33.9-33.9 33.9c-9.4 9.4- … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [384, 512, ei, Ri, Wi]
+     }, ui.faLocationXmark = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 384, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11747: (ii, ui) => {
+     var Ui = "lock",
+       ei = [128274],
+       Ri = "f023",
+       Wi = "M128 96l0 64 128 0 0-64c0-35.3-28.7-64-64-64s-64 28.7-64 64zM64 160l0-64C64 25.3 121.3-32 192-32S320 25.3 320 96l0 64c35.3 0 64 28.7 64 64l0 224c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 224c0-35.3 28.7-64 64-64z";
+     ui.e = {
+ ... (1343 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1347` → after: `L3054-L3055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR3054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L3054-L3055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L3054-L3055) · [Before (L1347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L1347)

```diff
-       b: () => fV
+       e: () => Ri,
+       h: () => Wi
```

#### 36. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1349-L1366` → after: `L3057-L3064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR3057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L3057-L3064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L3057-L3064) · [Before (L1349-L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/223.js#L1349-L1366)

```diff
-     var kV = FV(12876),
-       iV = FV(472),
-       lV = FV(862);
- 
-     function fV(VV) {
-       var GV, FV;
-       if ((0, iV.E)(VV)) return !0;
-       const fV = null !== (GV = null === (FV = lV.siteUsedData[lV.siteUsed]) || void 0 === FV ? void 0 : FV.adConfig.showRewardedAds) && void 0 !== GV && GV;
-       for (const iV in VV) {
-         const GV = VV[iV];
-         if (null !== GV && void 0 !== GV && GV.items)
-           for (const VV in GV.items)
-             if ((0, kV.n)(GV.items[VV], fV)) return !1
-       }
-       return !0
-     }
- ... (2 more removed lines; see GitHub link above)
+     var ei = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       Ri = ei,
+       Wi = ei
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/224.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/224.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a)

#### 1. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L4-L12` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/224.js#L4-L28) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/224.js#L4-L12)

```diff
-   42367: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => eV,
-       f: () => YV,
-       i: () => LV,
-       m: () => oV,
-       o: () => MV,
-       q: () => wV,
-       t: () => gV
+   12542: (ii, ui) => {
+     var Ui = "youtube",
+       ei = [61802],
+       Ri = "f167",
+       Wi = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     ui.c = {
+       prefix: "fab",
+       iconName: Ui,
+       icon: [576, 512, ei, Ri, Wi]
+     }, ui.d = ui.c
+   },
+   41658: (ii, ui) => {
+     var Ui = "anchor",
+       ei = [9875],
+       Ri = "f13d",
+       Wi = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L14-L97` → after: `L30-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L30-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/224.js#L30-L141) · [Before (L14-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/224.js#L14-L97)

```diff
-     var kV = FV(39246),
-       iV = FV(4327),
-       lV = FV(4334),
-       fV = FV(12809),
-       KV = FV(1966),
-       yV = FV(6679),
-       IV = FV(76),
-       dV = FV(89),
-       XV = FV(1444);
- 
-     function MV() {
-       var VV;
-       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
-         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
-       })
-     }
- ... (68 more removed lines; see GitHub link above)
+     var Ui = "bolt",
+       ei = [9889, "zap"],
+       Ri = "f0e7",
+       Wi = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [448, 512, ei, Ri, Wi]
+     }, ui.faBolt = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 448, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11119: (ii, ui) => {
+     var Ui = "circle",
+       ei = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       Ri = "f111",
+       Wi = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     ui.e = {
+ ... (96 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L99-L118` → after: `L143-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L143-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/224.js#L143-L252) · [Before (L99-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/224.js#L99-L118)

```diff
-     var kV = FV(7025),
-       iV = FV(7008);
- 
-     function lV(VV) {
-       let {
-         children: GV,
-         showing: FV,
-         globallyUniqueKey: lV,
-         alwaysMountChildren: fV = !1,
-         doGameplayStartStopOnShow: KV = !0,
-         keepsMovement: yV = !1
-       } = VV;
-       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
-     }
-   },
-   42374: (VV, GV, FV) => {
- ... (4 more removed lines; see GitHub link above)
+     var Ui = "plus",
+       ei = [10133, 61543, "add"],
+       Ri = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [448, 512, ei, "2b", Ri]
+     }, ui.faPlus = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 448, ui.height = 512, ui.ligatures = ei, ui.unicode = "2b", ui.svgPathData = Ri, ui.aliases = ei
+   },
+   12096: (ii, ui) => {
+     var Ui = "snowflake",
+       ei = [10052, 10054],
+       Ri = "f2dc",
+       Wi = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     ui.e = {
+       prefix: "fas",
+ ... (94 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L120-L583` → after: `L254-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L254-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/224.js#L254-L281) · [Before (L120-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/224.js#L120-L583)

```diff
-     var kV = FV(76);
- 
-     function iV(VV) {
-       return KV(VV, yV)
-     }
- 
-     function lV(VV) {
-       return KV(VV, IV)
-     }
- 
-     function fV(VV) {
-       return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
-     }
- 
-     function KV(VV, GV) {
-       const [, FV] = (0, kV.useState)(null);
- ... (448 more removed lines; see GitHub link above)
+     var Ui = "wifi",
+       ei = ["wifi-3", "wifi-strong"],
+       Ri = "f1eb",
+       Wi = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [576, 512, ei, Ri, Wi]
+     }, ui.faWifi = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 576, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   12406: (ii, ui) => {
+     var Ui = "wrench",
+       ei = [128295],
+       Ri = "f0ad",
+       Wi = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     ui.b = {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/225.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/225.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789)

#### 1. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L4)

```diff
-   42367: (VV, GV, FV) => {
+   13277: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L7-L11` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L7-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L7-L10) · [Before (L7-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L7-L11)

```diff
-       f: () => YV,
-       i: () => LV,
-       m: () => oV,
-       o: () => MV,
-       q: () => wV,
+       h: () => Xi,
+       l: () => Qi,
+       n: () => Zi,
+       p: () => Di,
```

#### 3. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L14-L22` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L13-L21) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L14-L22)

```diff
-     var kV = FV(39246),
-       iV = FV(4327),
-       lV = FV(4334),
-       fV = FV(12809),
-       KV = FV(1966),
-       yV = FV(6679),
-       IV = FV(76),
-       dV = FV(89),
-       XV = FV(1444);
+     Ui(80);
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(780),
+       mi = Ui(3314),
+       li = Ui(1470),
+       Gi = Ui(5259),
+       Ii = Ui(13285),
+       vi = Ui(1366);
```

#### 4. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L24-L28` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L23-L24) · [Before (L24-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L24-L28)

```diff
-     function MV() {
-       var VV;
-       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
-         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
-       })
+     function Si(ii) {
+       return (0, Ii.t)(ii, Wi.m, Ii.g, Ii.j, Ii.k)
```

#### 5. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L32-L38` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L28-L29) · [Before (L32-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L32-L38)

```diff
-       var GV;
-       let {
-         show: FV
-       } = VV;
-       (0, KV.f)(iV.d, (0, iV.A)());
-       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
-       return (0, IV.useEffect)((() => {
+       const ui = [];
+       for (let ei = 0; ei < Wi.m; ei++) {
```

#### 6. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L40-L45` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L31-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L31-L33) · [Before (L40-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L40-L45)

```diff
-         FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
-       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
-         showing: FV,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === yV || void 0 === yV ? void 0 : yV.content
-       })
+         ui.push(null !== (Ui = ii[ei]) && void 0 !== Ui ? Ui : null)
+       }
+       return ui
```

#### 7. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L50-L51` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L37) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L50-L51)

```diff
-       let GV = jV.get(VV);
-       return GV || (GV = new yV.b, jV.set(VV, GV)), GV
+       return ii.findIndex((ii => null !== ii))
```

#### 8. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L56` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L42-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L42-L45) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L56)

```diff
-         placement: GV = "bottom"
+         closed: ui,
+         closedDrawing: Ui,
+         closedHighlight: ei,
+         pad: Wi = !1
```

#### 9. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L58-L64` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L47-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L47-L51) · [Before (L58-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L58-L64)

```diff
-       const FV = (0, IV.useRef)(null);
-       return (0, IV.useLayoutEffect)((() => RV(GV).claim(FV.current)), [GV]), (0, XV.jsx)("div", {
-         ref: FV,
-         id: `clientGameHud-${GV}`,
-         style: {
-           display: "contents"
-         }
+       return Ri()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
+         EmoteWheelOverlayPad: Wi,
+         EmoteWheelOverlayClosed: ui,
+         EmoteWheelOverlayClosedDrawing: ui && Ui,
+         EmoteWheelOverlayClosedHighlight: ui && ei
```

#### 10. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L69` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L56-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L56-L64) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L69)

```diff
-       return (0, yV.f)(RV(VV))
+       return ii.flatMap((ii => {
+         const ui = null !== ii ? (0, Gi.d)("emote", ii) : null;
+         return null !== ui ? [ui] : []
+       }))
+     }
+ 
+     function Qi(ii, ui, Ui) {
+       const ei = null !== ui ? ii[ui] : null;
+       return null !== ei ? (0, mi.j)(ei).displayName : Ui("emotes:pickEmote")
```

#### 11. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L74-L75` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L69-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L69-L72) · [Before (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L74-L75)

```diff
-         children: GV,
-         placement: FV = "bottom"
+         slots: ui,
+         highlightedSlotIdx: Ui,
+         centreLabel: ei,
+         onSelect: Pi
```

#### 12. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L77-L78` → after: `L74-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L74-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L74-L168) · [Before (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L77-L78)

```diff
-       const kV = gV(FV);
-       return kV ? (0, dV.createPortal)(GV, kV) : null
+       const {
+         t: Di
+       } = (0, li.H)();
+       return (0, vi.jsxs)("div", {
+         className: "EmoteWheel",
+         style: {
+           width: 2 * Ii.q + "rem",
+           height: 2 * Ii.q + "rem"
+         },
+         children: [(0, vi.jsxs)("svg", {
+           className: "EmoteWheelSvg",
+           viewBox: `0 0 ${Ii.m} ${Ii.m}`,
+           children: [ui.map(((ii, ui) => (0, vi.jsx)("path", {
+             d: Si(ui),
+             className: Ri()("EmoteWheelWedge", {
+               EmoteWheelWedgeHighlighted: ui === Ui,
+ ... (79 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L83` → after: `L172-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L172-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L172-L302) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L83)

```diff
-       const VV = (0, yV.f)(wV);
+       return "inGame" === Zi.c.get("gameState") && !(0, Xi.q)()
+     }
+     const ni = (0, ei.memo)((function() {
+       const {
+         t: ii
+       } = (0, Di.H)(), {
+         userContext: ui
+       } = (0, Wi.d)(), [Ui, Zi] = (0, ei.useState)(null), [ki, ni] = (0, ei.useState)(null), Vi = (0, ei.useRef)(null), Hi = (0, ei.useCallback)((ii => {
+         Vi.current = ii, ni(ii)
+       }), []), Ei = (0, ei.useRef)(0), fi = (0, ei.useRef)(null), Ni = (0, ei.useRef)({
+         x: 0,
+         y: 0
+       }), yi = (0, ei.useRef)(null), [Ki, ci] = (0, ei.useState)(0), oi = (0, ei.useMemo)((() => {
+         const ii = (0, ti.w)(ui);
+         return (0, Qi.t)(ii)
+       }), [ui, Ki, ui.getOwnedCosmeticPacks(), ui.dailyDrop]), {
+ ... (115 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L85-L87` → after: `L304-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L304-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L304-L313) · [Before (L85-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L85-L87)

```diff
-         className: "ClientGameTopCentre",
-         style: null === VV ? void 0 : {
-           "--top-hud-floor": `${VV}px`
+         ref: yi,
+         className: (0, Qi.n)({
+           closed: iu,
+           closedDrawing: xi,
+           closedHighlight: null !== ai,
+           pad: "pad" === Ui
+         }),
+         "aria-hidden": !!iu || void 0,
+         onMouseDown: iu ? void 0 : ii => {
+           ii.target === ii.currentTarget && Bi()
```

#### 15. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L89-L91` → after: `L315-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L315-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L315-L322) · [Before (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L89-L91)

```diff
-         children: (0, XV.jsx)(eV, {
-           placement: "topCentre"
-         })
+         children: (0, qi.jsx)(Qi.e, {
+           slots: oi,
+           highlightedSlotIdx: Uu,
+           centreLabel: eu,
+           onSelect: iu ? void 0 : ii => {
+             Bi(), Li(ii)
+           }
+         }, Ai)
```

#### 16. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L95` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L346) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L95)

```diff
-   39246: (VV, GV, FV) => {
+   13315: (ii, ui, Ui) => {
```

#### 17. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L97` → after: `L348-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L348-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L348-L354) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L97)

```diff
-       b: () => lV
+       c: () => Si,
+       e: () => Xi,
+       i: () => Zi,
+       l: () => di,
+       n: () => Qi,
+       p: () => Yi,
+       r: () => zi
```

#### 18. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L99-L100` → after: `L356-L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L356-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L356-L384) · [Before (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L99-L100)

```diff
-     var kV = FV(7025),
-       iV = FV(7008);
+     var ei = Ui(80),
+       Ri = Ui(4541),
+       Wi = Ui(31),
+       mi = Ui(22),
+       li = Ui(13321),
+       Gi = Ui(13313),
+       Ii = Ui(952),
+       vi = Ui(5220);
+     const Si = 2e3,
+       Pi = 2,
+       Di = 8;
+ 
+     function Zi(ii, ui) {
+       let {
+         lowPriority: Ui = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L104-L111` → after: `L443-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L443-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L443-L511) · [Before (L104-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L104-L111)

```diff
-         children: GV,
-         showing: FV,
-         globallyUniqueKey: lV,
-         alwaysMountChildren: fV = !1,
-         doGameplayStartStopOnShow: KV = !0,
-         keepsMovement: yV = !1
-       } = VV;
-       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
+         drawsOnShow: Ui = !1,
+         keepsWatching: Ii = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const vi = Ui || Ii,
+         Si = (0, Ri.j)(),
+         [Pi, Di] = (0, ei.useState)((() => Si.shown || !vi && mi.c.get("isAppSkipped"))),
+         [Zi, Qi] = (0, ei.useState)(!1);
+       return (0, ei.useEffect)((() => {
+         if (Pi) return;
+         let Ui, ei = !1,
+           Ri = () => {},
+           Zi = performance.now(),
+           zi = () => {},
+           di = !vi,
+           si = null,
+           Oi = null,
+ ... (53 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L114` → after: `L514-L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L514-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L514-L552) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L114)

```diff
-   12809: (VV, GV, FV) => {
+   13285: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Wi,
+       g: () => li,
+       j: () => Ii,
+       k: () => Gi,
+       m: () => mi,
+       n: () => Ri,
+       q: () => ei,
+       t: () => Zi,
+       u: () => Si,
+       w: () => vi,
+       x: () => Pi,
+       z: () => Di
+     });
+     const ei = 14,
+ ... (23 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L134` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1036) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L134)

```diff
-   65217: (VV, GV, FV) => {
+   13304: (ii, ui, Ui) => {
```

#### 22. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L136-L139` → after: `L1038-L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1038-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1038-L1040) · [Before (L136-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L136-L139)

```diff
-       c: () => yV,
-       g: () => fV,
-       j: () => KV,
-       l: () => IV,
+       d: () => Ri,
+       h: () => mi,
+       k: () => Wi,
```

#### 23. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L141` → after: `L1042-L1043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1042-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1042-L1043) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L141)

```diff
-       p: () => MV,
+       n: () => li,
+       q: () => Ii,
```

#### 24. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L144-L165` → after: `L1046-L1054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1046-L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1046-L1054) · [Before (L144-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L144-L165)

```diff
-     const kV = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       iV = [0, 1, 2, 0, 2, 3],
-       lV = [4, 5];
- 
-     function fV(VV, GV, FV, kV, iV) {
-       for (let fV = 0; fV < 6; fV++) lV.includes(fV) === iV && LV(VV, GV, FV, kV, fV)
-     }
- 
-     function KV(VV, GV, FV, kV) {
-       for (let iV = 0; iV < 6; iV++) LV(VV, GV, FV, kV, iV)
-     }
- 
-     function yV(VV, GV, FV, kV, iV) {
-       for (let lV = 0; lV < 3; lV++) {
-         const [fV, yV] = [(lV + 1) % 3, (lV + 2) % 3];
-         for (const IV of [-1, 1])
- ... (6 more removed lines; see GitHub link above)
+     const ei = "controllerActionWheelOpen",
+       Ri = "controllerActionWheelAim",
+       Wi = "controllerActionWheelCommit",
+       mi = "controllerActionWheelClose",
+       li = "controllerActionWheelPick";
+     let Gi = !1;
+     const Ii = () => Gi,
+       vi = ii => {
+         Gi = ii
```

#### 25. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L233` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1057) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L233)

```diff
-   65376: (VV, GV, FV) => {
+   13300: (ii, ui, Ui) => {
```

#### 26. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L237-L253` → after: `L1062-L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1062-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1062-L1066) · [Before (L237-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L237-L253)

```diff
-     var kV = FV(65374);
-     const iV = 5,
-       lV = [0, 0, 0],
-       fV = {
-         x: 0,
-         y: 0,
-         distSq: 0
-       };
- 
-     function KV(VV, GV, FV, KV, yV, IV) {
-       let [dV, XV, MV] = KV;
-       const LV = (dV + .5 - FV[0]) ** 2 + (XV - FV[1]) ** 2 + (MV + .5 - FV[2]) ** 2;
-       let jV = null;
-       LV <= IV ** 2 && (lV[0] = dV + .5, lV[1] = XV + yV, lV[2] = MV + .5, jV = GV.projectWorldPosToViewport(lV));
-       const RV = null !== jV && jV.x > -iV && jV.x < 100 + iV && jV.y > -iV && jV.y < 100 + iV;
-       return (0, kV.f)(VV, !RV), RV ? (fV.x = jV.x, fV.y = jV.y, fV.distSq = LV, fV) : null
- ... (1 more removed lines; see GitHub link above)
+     let ei = 0;
+     const Ri = () => {
+         ei++
+       },
+       Wi = () => ei
```

#### 27. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L255` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1068) · [Before (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L255)

```diff
-   65374: (VV, GV, FV) => {
+   13168: (ii, ui, Ui) => {
```

#### 28. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L257-L258` → after: `L1070-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1070-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1070-L1075) · [Before (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L257-L258)

```diff
-       e: () => fV,
-       f: () => lV
+       c: () => Gi,
+       f: () => Ri,
+       j: () => mi,
+       m: () => Wi,
+       o: () => ei,
+       p: () => Ii
```

#### 29. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L260-L270` → after: `L1077-L1087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1077-L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1077-L1087) · [Before (L260-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L260-L270)

```diff
-     const kV = new WeakMap;
- 
-     function iV(VV) {
-       let GV = kV.get(VV);
-       return GV || (GV = {
-         hidden: VV.hidden,
-         x: NaN,
-         y: NaN
-       }, kV.set(VV, GV)), GV
-     }
- 
+     const ei = "controllerQuickChatWheelOpen",
+       Ri = "controllerQuickChatWheelAim",
+       Wi = "controllerQuickChatWheelCommit",
+       mi = "controllerQuickChatWheelClose";
+     let li = !1;
+     const Gi = () => li,
+       Ii = ii => {
+         li = ii
+       }
+   },
+   13335: (ii, ui, Ui) => {
```

#### 30. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L272-L273` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1089) · [Before (L272-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L272-L273)

```diff
-       const FV = iV(VV);
-       FV.hidden !== GV && (FV.hidden = GV, VV.hidden = GV)
+       return 0 === ii.length ? 0 : ii[Math.min(ii.length - 1, Math.floor(ui * ii.length))]
```

#### 31. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L276-L278` → after: `L1092-L1093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1092-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1092-L1093) · [Before (L276-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L276-L278)

```diff
-     function fV(VV, GV, FV) {
-       const kV = iV(VV);
-       kV.x === GV && kV.y === FV || (kV.x = GV, kV.y = FV, VV.style.translate = `${GV}vw ${FV}vh`)
+     function Ri(ii) {
+       return ii.toFixed(1)
```

#### 32. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L281` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1100) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L281)

```diff
-   65365: (VV, GV, FV) => {
+   13321: (ii, ui, Ui) => {
```

#### 33. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L287-L290` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1105) · [Before (L287-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L287-L290)

```diff
-       F: () => MV,
-       I: () => RV,
-       K: () => gV,
-       M: () => iV,
+       G: () => Di,
```

#### 34. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L292-L294` → after: `L1107-L1110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1107-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1107-L1110) · [Before (L292-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L292-L294)

```diff
-       h: () => yV,
-       k: () => wV,
-       o: () => IV,
+       g: () => Xi,
+       i: () => si,
+       m: () => Ni,
+       n: () => zi,
```

#### 35. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L296-L297` → after: `L1112-L1113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1112-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1112-L1113) · [Before (L296-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L296-L297)

```diff
-       q: () => fV,
-       t: () => lV,
+       r: () => fi,
+       u: () => qi,
```

#### 36. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L300` → after: `L1116-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1116-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1116-L1124) · [Before (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L300)

```diff
-     var kV = FV(9879);
+     var ei = Ui(31),
+       Ri = Ui(13329),
+       Wi = Ui(13335),
+       mi = Ui(1653);
+     const li = 40;
+     let Gi = !1,
+       Ii = null,
+       vi = null,
+       Si = 0;
```

#### 37. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L302-L303` → after: `L1126-L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1126-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1126-L1130) · [Before (L302-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L302-L303)

```diff
-     function iV(VV) {
-       return Math.floor(VV).toLocaleString("en-US")
+     function Pi() {
+       let ii = 0;
+       return ui => {
+         ii >= li || (ii++, (0, mi.m)("frame", `${ui} at ${(0,Wi.e)(performance.now())} ms${ii===li?" (last of these lines)":""}`))
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L313-L325` → after: `L1133-L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1133-L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1133-L1152) · [Before (L313-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L313-L325)

```diff
-     function MV(VV) {
-       const GV = VV.split("|")[0];
-       return (0, kV.g)(GV) ? GV === kV.b ? "cryo" : "water" : null
-     }
-     const LV = [
-         [1, 0, 0],
-         [-1, 0, 0],
-         [0, 1, 0],
-         [0, -1, 0],
-         [0, 0, 1],
-         [0, 0, -1]
-       ],
-       jV = 63;
+     function Di() {
+       if (Si = 0, Gi) return;
+       Gi = !0, document.hidden && (Ii = performance.now()), document.addEventListener("visibilitychange", (() => {
+         document.hidden ? (Ii = performance.now(), vi = null) : vi = performance.now()
+       }));
+       const ii = Pi();
+       ei.h.subscribe("cameraZoomSet", (ui => {
+         0 === Si && ui > 0 ? ii(`zoom left first person (to ${ui.toFixed(1)})`) : Si > 0 && 0 === ui && ii("zoom back to first person"), Si = ui
+       }));
+       const ui = Pi(),
+         Ui = {
+           requestEmoteWheelHoldOpen: "held key",
+           requestToggleEmoteWheel: "toggle",
+           requestEmoteWheelPadOpen: "pad",
+           requestEmoteRepeatLast: "pad tap, or the last emote"
+         };
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L327-L344` → after: `L1154-L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1154-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1154-L1165) · [Before (L327-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L327-L344)

```diff
-     function RV(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const FV = GV ? function(VV, GV, FV) {
-         const kV = LV.findIndex((kV => {
-           let [iV, lV, fV] = kV;
-           return iV === VV && lV === GV && fV === FV
-         }));
-         return kV < 0 ? 0 : 1 << kV
-       }(GV[0], GV[1], GV[2]) : 0;
-       return "maker" === VV ? {
-         kind: VV,
-         faces: FV
-       } : "user" === VV ? {
-         kind: VV,
-         faces: jV & ~FV
-       } : {
- ... (2 more removed lines; see GitHub link above)
+     function Zi(ii, ui, Ui) {
+       (0, mi.q)("frame") && (0, mi.m)("frame", `${ii} prewarm ${ui} after ${Math.round(Ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
+     }
+ 
+     function Xi(ii, ui) {
+       (0, mi.q)("frame") && (0, mi.m)("frame", `chat effect prewarm scope ${ii}, worn in the room: [${ui.join(", ")}], at ${(0,Wi.e)(performance.now())} ms`)
+     }
+ 
+     function Qi(ii, ui, Ui) {
+       if ((0, mi.q)("frame")) {
+         const ei = "menu" === Ui ? "for the menu's tiles" : "for a player present";
+         (0, mi.m)("frame", `chat effect prewarm drew ${ii} ${ei} after ${Math.round(ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
```

#### 40. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L348-L349` → after: `L1169-L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1169-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1169-L1170) · [Before (L348-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L348-L349)

```diff
-     function eV(VV) {
-       return "pipe" === VV || "tank" === VV || "maker" === VV
+     function zi(ii, ui, Ui) {
+       (0, mi.q)("frame") && (0, mi.m)("frame", `emote wheel drawn closed (opacity ${Ui}) ${ii} after ${Math.round(ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
```

#### 41. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L353` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1174) · [Before (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L353)

```diff
-       return 0 !== (VV.faces & 1 << FV) && 0 !== (GV.faces & 1 << (1 ^ FV)) && (eV(VV.kind) || eV(GV.kind))
+       (0, mi.q)("frame") && (0, mi.m)("frame", `join wait prewarm ${ii} ${ui} after ${Math.round(Ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
```

#### 42. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L355-L360` → after: `L1176-L1185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1176-L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1176-L1185) · [Before (L355-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L355-L360)

```diff
-     const YV = (VV, GV, FV, kV) => ({
-         input: VV,
-         inputAmount: kV,
-         output: GV,
-         outputAmount: FV
-       }),
+ 
+     function di(ii) {
+       (0, mi.q)("frame") && (0, mi.m)("frame", `join wait prewarm off (${ii}), at ${(0,Wi.e)(performance.now())} ms`)
+     }
+ 
+     function si() {
+       (0, mi.q)("frame") && (0, mi.m)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Wi.e)(performance.now())} ms`)
+     }
+     const Oi = 1e3,
+       ti = 5e3,
```

#### 43. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L362-L407` → after: `L1187-L1189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1187-L1189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1187-L1189) · [Before (L362-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L362-L407)

```diff
-         Condenser: {
-           kind: "Condenser",
-           opMs: 2e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [],
-           recipes: [],
-           powerPerOp: 60,
-           fluidMade: 12,
-           couplable: !0,
-           couplerSlot: 0
-         },
-         Centrifuge: {
-           kind: "Centrifuge",
-           opMs: 12e3,
-           inputSlot: 0,
- ... (30 more removed lines; see GitHub link above)
+         watching: !1,
+         longestMs: 0,
+         frames: 0
```

#### 44. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L410-L411` → after: `L1192-L1194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1192-L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1192-L1194) · [Before (L410-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L410-L411)

```diff
-     function oV(VV, GV) {
-       return 1e3 * (null !== GV && void 0 !== GV ? GV : 0) / VV.opMs
+     function qi(ii) {
+       var ui;
+       Ti.watching && (Ti.frames++, Ti.longestMs = Math.max(Ti.longestMs, ii), null !== (ui = ki) && void 0 !== ui && ui.tailOver && Ei())
```

#### 45. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L415-L417` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1202) · [Before (L415-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L415-L417)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       const FV = oV(wV["Coolant Mixer"], XV) * GV;
-       return VV <= 0 ? 0 : Math.ceil(VV / FV - 1e-9)
+       gi = ii
```

#### 46. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L438-L443` → after: `L1205-L1206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1205-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1205-L1206) · [Before (L438-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L438-L443)

```diff
-     function MV(VV, GV, FV) {
-       const kV = new Set([lV.d, lV.b, XV, ...GV, ...FV, ...VV ? [fV.o] : []]);
-       return {
-         makers: new Set(GV),
-         roots: kV
-       }
+     function Vi(ii) {
+       return ii.join(",")
```

#### 47. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L445-L449` → after: `L1208-L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1208-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1208-L1209) · [Before (L445-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L445-L449)

```diff
-     const LV = {
-         water: MV(!0, ["Condenser"], ["Centrifuge", "Synthesizer", fV.d]),
-         cryo: MV(!1, [fV.d], [])
-       },
-       jV = new Set([...LV.water.roots, ...LV.cryo.roots]),
+ 
+     function Hi(ii, ui) {
```

#### 48. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L451-L465` → after: `L1211-L1215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1211-L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1211-L1215) · [Before (L451-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L451-L465)

```diff
-         nx: [-1, 0, 0],
-         ny: [0, -1, 0],
-         nz: [0, 0, -1],
-         px: [1, 0, 0],
-         py: [0, 1, 0],
-         pz: [0, 0, 1]
-       },
-       eV = iV.e.map((VV => RV[VV])),
-       gV = eV.map((VV => {
-         let [GV, FV, kV] = VV;
-         return fV.x.findIndex((VV => {
-           let [iV, lV, fV] = VV;
-           return iV === GV && lV === FV && fV === kV
-         }))
-       }));
+         atMs: performance.now(),
+         by: ii,
+         slots: Vi(ui)
+       }
+     }
```

#### 49. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L467-L481` → after: `L1217-L1221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1217-L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1217-L1221) · [Before (L467-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L467-L481)

```diff
-     function YV(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
-       const FV = kV.l[VV],
-         iV = null === FV || void 0 === FV ? void 0 : FV.meta.rootName,
-         MV = LV[GV];
-       if (!iV || !MV.roots.has(iV)) return null;
-       if ((0, lV.g)(iV)) return (0, fV.F)(FV.name) === GV ? yV : null;
-       if (iV === fV.o) return IV;
-       if (iV === XV) return FV.name.endsWith("|Water") ? dV : null;
-       const [jV, RV] = KV.g[(FV.meta.rot || 1) - 1];
-       return (0, fV.I)(MV.makers.has(iV) ? "maker" : "user", [-jV, 0, -RV])
-     }
- 
-     function wV(VV, GV, FV, iV) {
-       let lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
+     function Ei() {
+       var ii;
+       const ui = ki;
+       if (null === ui) return;
+       ki = null, null !== ui.timer && clearTimeout(ui.timer);
```

#### 50. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L483-L491` → after: `L1223-L1231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1223-L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1223-L1231) · [Before (L483-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L483-L491)

```diff
-         makers: KV
-       } = LV[lV];
-       return eV.some(((IV, dV) => {
-         var XV, MV;
-         let [LV, jV, RV] = IV;
-         const eV = VV(GV + LV, FV + jV, iV + RV),
-           wV = YV(eV, lV);
-         return null !== wV && KV.has(null !== (XV = null === (MV = kV.l[eV]) || void 0 === MV ? void 0 : MV.meta.rootName) && void 0 !== XV ? XV : "") && !(0, fV.K)(yV, wV, gV[dV])
-       }))
+         longestMs: Ui,
+         frames: ei
+       } = Ti;
+       Ti.watching = !1;
+       const Ri = performance.now(),
+         Gi = null !== (ii = ui.closedMs) && void 0 !== ii ? ii : Ri,
+         Ii = `to ${Math.round(Ri-Gi)} ms after its close ${Math.round(Gi-ui.openedMs)} ms in`,
+         vi = 0 === ei ? "no drawn frames counted" : `longest frame ${(0,Wi.e)(Ui)} ms of ${ei}`;
+       ji++, (0, mi.m)("frame", `${ui.text}; ${vi} ${Ii}${ji===li?" (last of these lines)":""}`)
```

#### 51. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L494-L496` → after: `L1234-L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1234-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1234-L1248) · [Before (L494-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L494-L496)

```diff
-     function oV(VV) {
-       const GV = kV.l[VV];
-       return GV ? (0, fV.F)(GV.name) : null
+     function fi(ii, ui, Ui) {
+       if (null !== ki && null === ki.closedMs) return;
+       if (Ei(), !(0, mi.q)("frame") || ji >= li) return;
+       const ei = performance.now(),
+         Gi = (0, Ri.d)(),
+         Si = [`emote wheel opened (${ii}) at ${(0,Wi.e)(ei)} ms`];
+       null === ri ? Si.push("never drawn before", null === Gi ? "no render loss" : "a render loss before") : Si.push(`last drawn ${Math.round(ei-ri.atMs)} ms before (${ri.by})`, ri.slots === Vi(ui) ? "slots same" : "slots changed", null !== Gi && Gi >= ri.atMs ? "a render loss si … [truncated]
+         return null === Ii ? "page not hidden since the frame topic started" : null === vi ? `page hidden ${Math.round(ii-Ii)} ms before, not shown since` : `page last hidden ${Math.round(ii-Ii)} ms before (for ${Math.round(vi-Ii)} ms)`
+       }(ei), `backend ${gi}`), ki = {
+         openedMs: ei,
+         closedMs: null,
+         tailOver: !1,
+         text: Si.join(", "),
+         timer: null
+       }, Ti.longestMs = 0, Ti.frames = 0, Ti.watching = !0
```

#### 52. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L501-L528` → after: `L1252-L1256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1252-L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1252-L1256) · [Before (L501-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L501-L528)

```diff
-       if (!OV) {
-         OV = new Map;
-         for (const VV of ["water", "cryo"])
-           for (let GV = 0; GV < 64; GV++)
-             for (const FV of [!1, !0]) OV.set((0, lV.h)(VV, GV, FV), {
-               gM: VV,
-               mask: GV,
-               full: FV
-             })
-       }
-       return OV.get(VV)
-     }
-     const qV = new Map(Array.from({
-       length: lV.f + 1
-     }, ((VV, GV) => [(0, lV.k)(GV), GV])));
- 
- ... (12 more removed lines; see GitHub link above)
+       Hi("open", ii);
+       const ui = ki;
+       null !== ui && null === ui.closedMs && (ui.closedMs = performance.now(), ui.timer = setTimeout((() => {
+         ui.tailOver = !0, ui.timer = setTimeout(Ei, ti)
+       }), Oi))
```

#### 53. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L530-L543` → after: `L1258-L1341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1258-L1341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1258-L1341) · [Before (L530-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L530-L543)

```diff
-     class TV {
-       constructor() {
-         this.reshapeOffsets = eV
-       }
-       handles(VV) {
-         return null !== oV(VV)
-       }
-       affects(VV) {
-         var GV, FV;
-         return jV.has(null !== (GV = null === (FV = kV.l[VV]) || void 0 === FV ? void 0 : FV.meta.rootName) && void 0 !== GV ? GV : "")
-       }
-       placedBy(VV) {
-         var GV;
-         return (null === (GV = kV.l[VV]) || void 0 === GV ? void 0 : GV.meta.rootName) === lV.b ? lV.d : null
+   },
+   13313: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Qi
+     });
+     var ei = Ui(1598),
+       Ri = Ui(7205),
+       Wi = Ui(12582),
+       mi = Ui(1887),
+       li = Ui(12575),
+       Gi = Ui(1893),
+       Ii = Ui(12584),
+       vi = Ui(1202);
+     const Si = 2e3,
+       Pi = 300,
+       Di = .25,
+ ... (68 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L545-L568` → after: `L1343-L1361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1343-L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1343-L1361) · [Before (L545-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L545-L568)

```diff
-       shape(VV, GV, FV, iV, KV, IV) {
-         var dV, XV, MV;
-         const LV = null !== (dV = null === (XV = kV.l[KV]) || void 0 === XV ? void 0 : XV.name) && void 0 !== dV ? dV : "",
-           jV = IV || LV !== lV.d ? null !== (MV = (0, fV.F)(LV)) && void 0 !== MV ? MV : "water" : function(VV, GV, FV, kV) {
-             return eV.some(((iV, lV) => {
-               let [KV, IV, dV] = iV;
-               const XV = YV(VV(GV + KV, FV + IV, kV + dV), "cryo");
-               return null !== XV && "port" !== XV.kind && (0, fV.K)(yV, XV, gV[lV])
-             })) ? "cryo" : "water"
-           }(VV, GV, FV, iV),
-           RV = function(VV, GV, FV, kV) {
-             let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
-               lV = 0;
-             return eV.forEach(((KV, IV) => {
-               let [dV, XV, MV] = KV;
-               const LV = YV(VV(GV + dV, FV + XV, kV + MV), iV);
- ... (8 more removed lines; see GitHub link above)
+     }
+   },
+   13241: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi
+     });
+     var ei = Ui(13250),
+       Ri = Ui(458),
+       Wi = Ui(829);
+ 
+     function mi(ii) {
+       var ui, Ui;
+       if ((0, Ri.C)(ii)) return !0;
+       const mi = null !== (ui = null === (Ui = Wi.siteUsedData[Wi.siteUsed]) || void 0 === Ui ? void 0 : Ui.adConfig.showRewardedAds) && void 0 !== ui && ui;
+       for (const Ri in ii) {
+         const ui = ii[Ri];
+ ... (3 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L571` → after: `L1365-L1366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1365-L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1365-L1366) · [Before (L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/225.js#L571)

```diff
-   }
+   },
+   13337: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/226.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/226.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65)

#### 1. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L4-L7) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L4-L7)

```diff
-   42367: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => eV,
-       f: () => YV,
+   42352: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Qi,
+       g: () => Yi,
```

#### 2. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L9-L22` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L9-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L9-L22) · [Before (L9-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L9-L22)

```diff
-       m: () => oV,
-       o: () => MV,
-       q: () => wV,
-       t: () => gV
-     });
-     var kV = FV(39246),
-       iV = FV(4327),
-       lV = FV(4334),
-       fV = FV(12809),
-       KV = FV(1966),
-       yV = FV(6679),
-       IV = FV(76),
-       dV = FV(89),
-       XV = FV(1444);
+       l: () => si,
+       p: () => Pi,
+       t: () => di,
+       w: () => zi
+     });
+     var ei = Ui(39285),
+       Ri = Ui(4573),
+       Wi = Ui(4575),
+       mi = Ui(13175),
+       li = Ui(1928),
+       Gi = Ui(6951),
+       Ii = Ui(80),
+       vi = Ui(96),
+       Si = Ui(1366);
```

#### 3. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L26-L27) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L26-L27)

```diff
-       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
-         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
+       return (0, li.i)(Ri.e, (0, Ri.u)()), (0, Si.jsx)(Si.Fragment, {
+         children: null === (ii = (0, Ri.u)()) || void 0 === ii ? void 0 : ii.content
```

#### 4. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L36-L37) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L36-L37)

```diff
-       (0, KV.f)(iV.d, (0, iV.A)());
-       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
+       (0, li.i)(Ri.e, (0, Ri.u)());
+       const Gi = null === (ui = (0, Ri.u)()) || void 0 === ui ? void 0 : ui.menu;
```

#### 5. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L41)

```diff
-       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
+       }), [Ui, Gi]), (0, Ii.useEffect)((() => Ui ? (0, mi.g)(Wi.v, Wi.e) : void 0), [Ui]), (0, Si.jsx)(ei.d, {
```

#### 6. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L51) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L51)

```diff
-       return GV || (GV = new yV.b, jV.set(VV, GV)), GV
+       return ui || (ui = new Gi.c, Zi.set(ii, ui)), ui
```

#### 7. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L61)

```diff
-         id: `clientGameHud-${GV}`,
+         id: `clientGameHud-${ui}`,
```

#### 8. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L69)

```diff
-       return (0, yV.f)(RV(VV))
+       return (0, Gi.g)(Xi(ii))
```

#### 9. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L80)

```diff
-     const wV = new yV.b;
+     const di = new Gi.c;
```

#### 10. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L83)

```diff
-       const VV = (0, yV.f)(wV);
+       const ii = (0, Gi.g)(di);
```

#### 11. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L87)

```diff
-           "--top-hud-floor": `${VV}px`
+           "--top-hud-floor": `${ii}px`
```

#### 12. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L95-L100` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L95-L100) · [Before (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L95-L100)

```diff
-   39246: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => lV
-     });
-     var kV = FV(7025),
-       iV = FV(7008);
+   39285: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Wi
+     });
+     var ei = Ui(7296),
+       Ri = Ui(7288);
```

#### 13. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L111-L114` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L111-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L111-L114) · [Before (L111-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L111-L114)

```diff
-       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
-     }
-   },
-   12809: (VV, GV, FV) => {
+       return (0, Ri.b)(!0, Ui, Wi, Gi), (0, ei.e)(li, Ui), Ui || mi ? ui : null
+     }
+   },
+   42359: (ii, ui, Ui) => {
```

#### 14. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L134-L139` → after: `L179-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L179-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L179-L217) · [Before (L134-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L134-L139)

```diff
-   67914: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       Smp2OnboardingUi: () => eV
-     });
-     var kV = FV(76),
-       iV = FV(1414),
+   65367: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Ri
+     });
+     const ei = 1e3;
+ 
+     function Ri(ii, ui) {
+       const Ui = performance.now() + ii;
+       return 0 !== ui && Math.abs(Ui - ui) < ei ? ui : Ui
+     }
+   },
+   65374: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi
+     });
+     var ei = Ui(2659),
+ ... (23 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L141-L180` → after: `L219-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L219-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L219-L295) · [Before (L141-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L141-L180)

```diff
-       fV = FV(65426),
-       KV = FV(27),
-       yV = FV(42367),
-       IV = FV(4037),
-       dV = FV(2812),
-       XV = FV(1649),
-       MV = FV(5400),
-       LV = FV(1422),
-       jV = FV(65417),
-       RV = FV(1444);
- 
-     function eV(VV) {
-       let {
-         store: GV
-       } = VV;
-       const FV = function(VV) {
- ... (24 more removed lines; see GitHub link above)
+       mi = Ui(1845),
+       li = Ui(1557),
+       Gi = Ui(6929),
+       Ii = Ui(1390),
+       vi = Ui(42359),
+       Si = Ui(1148),
+       Pi = Ui(22),
+       Di = Ui(1470),
+       Zi = Ui(31),
+       Xi = Ui(65385),
+       Qi = Ui(65399),
+       zi = Ui(1366);
+     const Yi = 10;
+ 
+     function di(ii) {
+       let {
+ ... (61 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L182-L189` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L297) · [Before (L182-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L182-L189)

```diff
-         }), FV.reward && (0, RV.jsxs)(XV.e, {
-           level: 3,
-           surface: "hud",
-           className: "Smp2RewardCard",
-           role: "status",
-           style: {
-             "--smp2-reward-show-ms": `${jV.f}ms`
-           },
+         }), !ui && (0, zi.jsxs)(zi.Fragment, {
```

#### 17. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L191-L205` → after: `L299-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L299-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L299-L305) · [Before (L191-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L191-L205)

```diff
-             className: "Smp2RewardBurst",
-             "aria-hidden": "true"
-           }), (0, RV.jsx)("div", {
-             className: "Smp2RewardIcon",
-             children: (0, RV.jsx)(dV.e, {
-               itemName: FV.reward.icon,
-               amount: 1
-             })
-           }), (0, RV.jsxs)("div", {
-             className: "Smp2RewardText",
-             children: [(0, RV.jsx)("strong", {
-               children: FV.reward.title
-             }), (0, RV.jsx)("span", {
-               children: FV.reward.text
-             })]
+             className: "LobbyCountdownLabel",
+             children: mi("clientGameLobby:startingIn")
+           }), (0, zi.jsx)("span", {
+             className: Wi()("LobbyCountdownTime", {
+               Soon: Gi < Yi
+             }),
+             children: (0, vi.d)(Gi)
```

#### 18. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L207-L216` → after: `L307-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L307-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L307-L485) · [Before (L207-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L207-L216)

```diff
-         }, FV.reward.id)]
-       }) : null
-     }
- 
-     function gV(VV) {
-       let {
-         path: GV
-       } = VV;
-       const FV = GV.steps[GV.step],
-         kV = (0, fV.l)(FV);
+         })]
+       })
+     }
+ 
+     function Oi(ii) {
+       let {
+         count: ui,
+         cap: Ui,
+         mine: ei,
+         style: Ri,
+         label: mi,
+         className: li,
+         title: Gi
+       } = ii;
+       const {
+         t: Ii
+ ... (163 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L219-L251` → after: `L488-L582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L488-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L488-L582) · [Before (L219-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/226.js#L219-L251)

```diff
-         surface: "hud",
-         className: "Smp2PathCard",
-         children: [(0, RV.jsx)("span", {
-           className: "Smp2PathTitle",
-           children: GV.title
-         }), (0, RV.jsx)("div", {
-           className: "Smp2PathSegments",
-           "aria-hidden": "true",
-           children: GV.steps.map(((VV, FV) => (0, RV.jsx)("span", {
-             className: lV()("Smp2PathSegment", {
-               Filled: FV < GV.step,
-               Current: FV === GV.step
-             })
-           }, VV.key)))
-         }), (0, RV.jsxs)("div", {
-           className: "Smp2PathStep",
- ... (17 more removed lines; see GitHub link above)
+         surface: mi,
+         className: "MatchStat",
+         children: [(0, vi.jsxs)("b", {
+           className: Wi()("FullyFancyText", {
+             Gold: Ri
+           }),
+           children: [ui, Ui]
+         }), (0, vi.jsx)("span", {
+           className: "SmallTextBold",
+           children: ei
+         })]
+       })
+     }
+ 
+     function Qi(ii) {
+       let {
+ ... (79 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/227.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/227.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c)

#### 1. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L4-L34` → after: `L4-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L4-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/227.js#L4-L270) · [Before (L4-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/227.js#L4-L34)

```diff
-   12874: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => fV
-     });
-     var kV = FV(12876),
-       iV = FV(472),
-       lV = FV(862);
- 
-     function fV(VV) {
-       var GV, FV;
-       if ((0, iV.E)(VV)) return !0;
-       const fV = null !== (GV = null === (FV = lV.siteUsedData[lV.siteUsed]) || void 0 === FV ? void 0 : FV.adConfig.showRewardedAds) && void 0 !== GV && GV;
-       for (const iV in VV) {
-         const GV = VV[iV];
-         if (null !== GV && void 0 !== GV && GV.items)
-           for (const VV in GV.items)
- ... (15 more removed lines; see GitHub link above)
+   42352: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Qi,
+       g: () => Yi,
+       i: () => Di,
+       l: () => si,
+       p: () => Pi,
+       t: () => di,
+       w: () => zi
+     });
+     var ei = Ui(39285),
+       Ri = Ui(4573),
+       Wi = Ui(4575),
+       mi = Ui(13175),
+       li = Ui(1928),
+       Gi = Ui(6951),
+ ... (251 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L36-L41` → after: `L272-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L272-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/227.js#L272-L408) · [Before (L36-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/227.js#L36-L41)

```diff
-       return !VV.hidden && (GV || !VV.isRewardedAd)
-     }
- 
-     function iV(VV) {
-       return "object" === typeof VV ? VV.option : VV
-     }
+       const Ui = Ri(ii);
+       Ui.hidden !== ui && (Ui.hidden = ui, ii.hidden = ui)
+     }
+ 
+     function mi(ii, ui, Ui) {
+       const ei = Ri(ii);
+       ei.x === ui && ei.y === Ui || (ei.x = ui, ei.y = Ui, ii.style.translate = `${ui}vw ${Ui}vh`)
+     }
+   },
+   65471: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       A: () => si,
+       B: () => Pi,
+       F: () => Xi,
+       G: () => zi,
+       H: () => Ri,
+ ... (121 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L44-L51` → after: `L411-L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L411-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/227.js#L411-L436) · [Before (L44-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/227.js#L44-L51)

```diff
-       var FV;
-       if ("dropdown" === (null === (FV = VV.userInput) || void 0 === FV ? void 0 : FV.type) && "object" === typeof VV.userInput.dropdownOptions[0]) {
-         for (const FV of VV.userInput.dropdownOptions)
-           if (iV(FV) === GV) return "object" === typeof FV ? FV.cost : VV.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", VV, "input:", GV)
-       }
-       return VV.cost
-     }
+       return 1e3 * (null !== ui && void 0 !== ui ? ui : 0) / ii.opMs
+     }
+ 
+     function Oi(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const Ui = si(di["Coolant Mixer"], Si) * ui;
+       return ii <= 0 ? 0 : Math.ceil(ii / Ui - 1e-9)
+     }
+     const ti = "baf2Water",
+       Ti = "baf2WaterRequest"
+   },
+   65508: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => gi,
+       f: () => si,
+       g: () => di
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L54-L63` → after: `L439-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L439-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/227.js#L439-L570) · [Before (L54-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/227.js#L54-L63)

```diff
-       var kV;
-       const iV = null !== (kV = FV.excludedPlayers) && void 0 !== kV ? kV : [GV];
-       return VV.filter((VV => !iV.includes(VV)))
-     }
-     FV.d(GV, {
-       e: () => lV,
-       i: () => iV,
-       j: () => fV,
-       n: () => kV
-     })
+       const ei = new Set([Wi.e, Wi.b, Si, ...ui, ...Ui, ...ii ? [mi.g] : []]);
+       return {
+         makers: new Set(ui),
+         roots: ei
+       }
+     }
+     const Di = {
+         water: Pi(!0, ["Condenser"], ["Centrifuge", "Synthesizer", mi.d]),
+         cryo: Pi(!1, [mi.d], [])
+       },
+       Zi = new Set([...Di.water.roots, ...Di.cryo.roots]),
+       Xi = {
+         nx: [-1, 0, 0],
+         ny: [0, -1, 0],
+         nz: [0, 0, -1],
+         px: [1, 0, 0],
+ ... (116 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/228.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/228.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba)

#### 1. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L4)

```diff
-   39492: (VV, GV, FV) => {
+   42352: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L8-L143` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L7-L8) · [Before (L8-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L8-L143)

```diff
-       e: () => qV
-     });
-     var kV = FV(76),
-       iV = FV(481),
-       lV = FV(4304),
-       fV = FV(1649),
-       KV = FV(1979),
-       yV = FV(1897),
-       IV = FV(1565),
-       dV = FV(21),
-       XV = FV(1428),
-       MV = FV(39499),
-       LV = FV(10200),
-       jV = FV(39504);
-     const RV = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
- 
- ... (120 more removed lines; see GitHub link above)
+       g: () => Yi,
+       i: () => Di,
```

#### 3. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L146` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L11-L12) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L146)

```diff
-       t: () => RV
+       t: () => di,
+       w: () => zi
```

#### 4. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L148-L152` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L14-L22) · [Before (L148-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L148-L152)

```diff
-     var kV = FV(76),
-       iV = FV(1692),
-       lV = FV(21);
-     let fV = !1;
-     const KV = new iV.b;
+     var ei = Ui(39285),
+       Ri = Ui(4573),
+       Wi = Ui(4575),
+       mi = Ui(13175),
+       li = Ui(1928),
+       Gi = Ui(6951),
+       Ii = Ui(80),
+       vi = Ui(96),
+       Si = Ui(1366);
```

#### 5. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L235-L362` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L26-L27) · [Before (L235-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L235-L362)

```diff
-       console.error(GV), kV.NotificationProvider.showAlertPopup({
-         title: VV,
-         subtitle: null !== (lV = (0, iV.h)(GV)) && void 0 !== lV ? lV : FV,
-         confirmText: "OK"
-       })
-     }
- 
-     function KV(VV) {
-       fV(lV, VV, iV.b.cantOpen.text)
-     }
-   },
-   39499: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => lV
-     });
-     var kV = FV(2696),
- ... (112 more removed lines; see GitHub link above)
+       return (0, li.i)(Ri.e, (0, Ri.u)()), (0, Si.jsx)(Si.Fragment, {
+         children: null === (ii = (0, Ri.u)()) || void 0 === ii ? void 0 : ii.content
```

#### 6. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L379` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L34) · [Before (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L379)

```diff
-         result: GV
+         show: Ui
```

#### 7. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L381-L797` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L36-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L36-L44) · [Before (L381-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L381-L797)

```diff
-       const {
-         t: FV
-       } = (0, YV.D)(), kV = GV[3];
-       return (0, TV.jsxs)("div", {
-         className: yV()("BedwarsResultHeading", {
-           Won: "win" === GV[1]
-         }),
-         children: [(0, TV.jsx)("div", {
-           className: "BedwarsResultHeadingTitle FullyFancyText",
-           children: BV(FV, GV)
-         }), "" !== kV && (0, TV.jsx)("div", {
-           className: "BedwarsResultHeadingWinner SmallTextBold",
-           style: (0, AV.q)(kV),
-           children: FV(`${cV}teamWins`, {
-             team: (0, AV.m)(FV, kV)
-           })
- ... (401 more removed lines; see GitHub link above)
+       (0, li.i)(Ri.e, (0, Ri.u)());
+       const Gi = null === (ui = (0, Ri.u)()) || void 0 === ui ? void 0 : ui.menu;
+       return (0, Ii.useEffect)((() => {
+         var ii;
+         Ui || (null === Gi || void 0 === Gi || null === (ii = Gi.onClose) || void 0 === ii || ii.call(Gi), (0, Wi.p)())
+       }), [Ui, Gi]), (0, Ii.useEffect)((() => Ui ? (0, mi.g)(Wi.v, Wi.e) : void 0), [Ui]), (0, Si.jsx)(ei.d, {
+         showing: Ui,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Gi || void 0 === Gi ? void 0 : Gi.content
```

#### 8. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L802-L823` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L50-L51) · [Before (L802-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L802-L823)

```diff
-       let {
-         myTeam: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, YV.D)();
-       return (0, TV.jsxs)("div", {
-         className: "BedwarsBedLostBanner",
-         children: [(0, TV.jsxs)("div", {
-           className: "BedwarsBedLostTitle FullyFancyText",
-           children: [(0, TV.jsx)("span", {
-             className: "BedwarsBedLostItem",
-             children: (0, TV.jsx)(OV.e, {
-               itemName: (0, AV.f)(GV),
-               amount: 0
-             })
- ... (6 more removed lines; see GitHub link above)
+       let ui = Zi.get(ii);
+       return ui || (ui = new Gi.c, Zi.set(ii, ui)), ui
```

#### 9. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L828-L832` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L56) · [Before (L828-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L828-L832)

```diff
-         hud: GV,
-         wire: FV,
-         moments: iV,
-         matchEvents: lV,
-         onToastsUnder: fV
+         placement: ui = "bottom"
```

#### 10. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L834-L843` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L58-L59) · [Before (L834-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L834-L843)

```diff
-       const [KV, IV] = (0, kV.useState)(null), [dV, XV] = (0, kV.useState)(null), {
-         top: MV
-       } = (0, VG.J)(dV, KV), {
-         isTouchScreen: LV
-       } = (0, bV.l)(["isTouchScreen"]), jV = (0, FG.g)(GG.s) && LV;
-       (0, kG.d)(dV, MV), (0, iG.e)(dV, MV, fV);
-       const [, , , RV, , eV, gV, YV, wV] = FV, oV = null !== iV.toast && (0, TV.jsx)(jG, {
-         toast: iV.toast
-       }, `toast-${iV.toast.id}`), OV = "scheduled" === YV[0] && (0 === gV.length || GV.shrinkAt < GV.scheduleAt[0]);
-       return (0, TV.jsxs)("div", {
+       const Ui = (0, Ii.useRef)(null);
+       return (0, Ii.useLayoutEffect)((() => Xi(ui).claim(Ui.current)), [ui]), (0, Si.jsx)("div", {
```

#### 11. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L845-L980` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L61) · [Before (L845-L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L845-L980)

```diff
-         className: "BedwarsTopHud",
-         style: null === MV ? void 0 : {
-           top: MV
-         },
-         children: [(0, TV.jsxs)("div", {
-           ref: XV,
-           className: "BedwarsTopStatus",
-           children: [(0, TV.jsx)("div", {
-             className: "BedwarsTeamStrip",
-             children: (0, AV.F)(eV, RV).map((VV => (0, TV.jsx)(IG, {
-               team: VV,
-               mine: VV[0] === RV,
-               flashing: iV.flashes.has(VV[0])
-             }, VV[0])))
-           }), (0, TV.jsxs)("div", {
-             className: yV()("BedwarsPhaseRow", {
- ... (120 more removed lines; see GitHub link above)
+         id: `clientGameHud-${ui}`,
```

#### 12. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L982-L1010` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L63-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L63-L64) · [Before (L982-L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L982-L1010)

```diff
-           "--event": IV
-         },
-         children: [(0, TV.jsx)("span", {
-           className: "BedwarsEventIcon",
-           children: (0, TV.jsx)(hV.c, {
-             icon: KV,
-             style: {
-               color: IV,
-               fontSize: "1em"
-             }
-           })
-         }), !XV && (0, TV.jsx)("span", {
-           children: kV(`${AV.e}matchEventIn`, {
-             name: dV
-           })
-         }), XV && (0, TV.jsxs)(TV.Fragment, {
- ... (13 more removed lines; see GitHub link above)
+           display: "contents"
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1015-L1035` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L69) · [Before (L1015-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1015-L1035)

```diff
-       let {
-         endsAt: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, YV.D)(), kV = (0, tV.j)(GV);
-       return (0, TV.jsxs)(QV.e, {
-         level: 3,
-         surface: "hud",
-         className: yV()("BedwarsPhaseChip Red SmallTextBold", {
-           Pulse: 0 !== GV && kV <= 10
-         }),
-         children: [(0, TV.jsx)(RV.e, {
-           name: "triangle-exclamation",
-           className: "BedwarsPhaseIcon"
-         }), (0, TV.jsx)("span", {
- ... (5 more removed lines; see GitHub link above)
+       return (0, Gi.g)(Xi(ii))
```

#### 14. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1050-L1051` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L74-L75) · [Before (L1050-L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1050-L1051)

```diff
-         toast: GV,
-         sizer: FV = !1
+         children: ui,
+         placement: Ui = "bottom"
```

#### 15. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1053-L1084` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L77-L78) · [Before (L1053-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1053-L1084)

```diff
-       const {
-         accent: kV,
-         iconItem: iV,
-         icon: lV = "arrow-up",
-         title: fV,
-         sub: KV
-       } = GV, IV = "team" in kV ? kV.team : null;
-       return (0, TV.jsxs)(QV.e, {
-         level: 3,
-         surface: "hud",
-         className: yV()("BedwarsToast SmallTextBold", "tone" in kV ? kV.tone : "Team", {
-           BedwarsToastSizer: FV
-         }),
-         style: null === IV ? void 0 : (0, AV.q)(IV),
-         "aria-hidden": FV || void 0,
-         children: [null !== iV && (0, TV.jsx)("span", {
- ... (16 more removed lines; see GitHub link above)
+       const ei = zi(Ui);
+       return ei ? (0, vi.createPortal)(ui, ei) : null
```

#### 16. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1086-L1091` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L80) · [Before (L1086-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1086-L1091)

```diff
-     var RG = FV(1428),
-       eG = FV(4304),
-       gG = FV(42367),
-       YG = FV(65321);
-     const wG = "BedwarsWalletAboveBars";
-     let oG = 1;
+     const di = new Gi.c;
```

#### 17. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1094-L1096` → after: `L83-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L83-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L83-L88) · [Before (L1094-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1094-L1096)

```diff
-       const VV = (0, eG.l)("currencyAmounts");
-       return VV ? (0, TV.jsx)(gG.f, {
-         placement: "statBars",
+       const ii = (0, Gi.g)(di);
+       return (0, Si.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === ii ? void 0 : {
+           "--top-hud-floor": `${ii}px`
+         },
```

#### 18. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1098` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L90) · [Before (L1098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1098)

```diff
-           currencies: VV
+           placement: "topCentre"
```

#### 19. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1100` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L92) · [Before (L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1100)

```diff
-       }) : null
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1105` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L104-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L104-L109) · [Before (L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1105)

```diff
-         currencies: GV
+         children: ui,
+         showing: Ui,
+         globallyUniqueKey: Wi,
+         alwaysMountChildren: mi = !1,
+         doGameplayStartStopOnShow: li = !0,
+         keepsMovement: Gi = !1
```

#### 21. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1107-L1228` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L111) · [Before (L1107-L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1107-L1228)

```diff
-       const [FV, iV] = (0, kV.useState)(null), [lV, fV] = (0, kV.useState)(null), KV = function(VV, GV) {
-         const [FV, iV] = (0, kV.useState)(!1);
-         return (0, kV.useLayoutEffect)((() => {
-           const FV = null === VV || void 0 === VV ? void 0 : VV.closest(".BottomScreenStatBarList");
-           if (!VV || !GV || !FV) return;
-           const kV = () => {
-             const kV = FV.getBoundingClientRect(),
-               lV = FV.querySelector(".BottomScreenStatBarWrapper"),
-               fV = kV.left + GV.getBoundingClientRect().width,
-               KV = lV ? lV.getBoundingClientRect().left - 8 : kV.right;
-             iV(KV - fV < VV.scrollWidth)
-           };
-           kV();
-           const lV = new ResizeObserver(kV);
-           lV.observe(FV), lV.observe(VV), lV.observe(GV);
-           const fV = new MutationObserver(kV);
- ... (106 more removed lines; see GitHub link above)
+       return (0, Ri.b)(!0, Ui, Wi, Gi), (0, ei.e)(li, Ui), Ui || mi ? ui : null
```

#### 22. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1230-L1239` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L113-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L113-L126) · [Before (L1230-L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1230-L1239)

```diff
-     let pG = 1;
- 
-     function aG(VV, GV) {
-       var FV, iV;
-       const {
-         t: lV
-       } = (0, YV.D)(), fV = (0, oV.s)(), KV = (0, oV.l)(), [yV, IV] = (0, kV.useState)(TG), dV = (0, kV.useRef)(0), XV = (0, kV.useRef)(0);
-       (0, kV.useEffect)((() => {
-         if (GV) return () => {
-           XV.current = performance.now()
+   },
+   13175: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Wi,
+       g: () => Ri
+     });
+     let ei = null;
+     const Ri = function(ii) {
+         const ui = {
+           cycle: ii,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return ei = ui, () => {
+           ei === ui && (ei = null)
```

#### 23. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1241-L1361` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L128-L129) · [Before (L1241-L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1241-L1361)

```diff
-       }), [GV]);
-       const [, MV] = (0, kV.useReducer)((VV => VV + 1), 0), [LV, RV] = (0, kV.useState)(new Map), [eV, gV] = (0, kV.useState)(null), [wV, OV] = (0, kV.useState)(null), tV = (0, kV.useRef)(null);
-       tV.current ??= BG(VV.get("hud"));
-       const qV = VV => {
-         const GV = performance.now();
-         IV((FV => function(VV, GV) {
-           return {
-             ...VV,
-             waiting: cG([...VV.waiting, GV])
-           }
-         }(FV, {
-           ...VV,
-           id: pG++,
-           at: GV
-         })))
-       };
- ... (105 more removed lines; see GitHub link above)
+       },
+       Wi = () => {
```

#### 24. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1363-L1424` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L131) · [Before (L1363-L1424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1363-L1424)

```diff
-         const FV = BG(VV),
-           kV = performance.now();
-         if ("match" === (null === (GV = VV.wire) || void 0 === GV ? void 0 : GV[0]))
-           for (const [fV, KV] of null !== (iV = tV.current) && void 0 !== iV ? iV : []) {
-             var iV;
-             !FV.has(fV) && KV <= kV + 2e3 && qV({
-               accent: {
-                 tone: "bedsGone" === fV ? "Red" : "Cyan"
-               },
-               iconItem: (0, AV.C)(fV),
-               title: (0, AV.i)(lV, fV),
-               sub: lV(`${AV.e}phaseReached_${fV}`)
-             })
-           }
-         tV.current = FV
-       }));
- ... (46 more removed lines; see GitHub link above)
+         return null !== (ii = ei) && void 0 !== ii && ii.canCycle() ? ei.cycle : null
```

#### 25. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1426-L1434` → after: `L133-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L133-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L133-L150) · [Before (L1426-L1434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1426-L1434)

```diff
-     }
- 
-     function BG(VV) {
-       var GV, FV;
-       return new Map((null !== (GV = null === (FV = VV.wire) || void 0 === FV ? void 0 : FV[6]) && void 0 !== GV ? GV : []).map(((GV, FV) => {
-         let [kV] = GV;
-         return [kV, VV.scheduleAt[FV]]
-       })))
-     }
+   },
+   68054: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       Smp2OnboardingUi: () => Qi
+     });
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(65537),
+       li = Ui(31),
+       Gi = Ui(42352),
+       Ii = Ui(4036),
+       vi = Ui(2778),
+       Si = Ui(1557),
+       Pi = Ui(5671),
+       Di = Ui(1329),
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1438-L1439` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L154) · [Before (L1438-L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1438-L1439)

```diff
-         store: GV,
-         mode: FV
+         store: ui
```

#### 27. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1441-L1461` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L156-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L156-L160) · [Before (L1441-L1461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1441-L1461)

```diff
-       const iV = (0, qV.h)(GV, "hud"),
-         lV = (0, oV.o)(),
-         [fV, KV] = (0, kV.useState)(!1),
-         yV = aG(GV, fV),
-         {
-           t: IV
-         } = (0, YV.D)();
-       ! function(VV, GV) {
-         (0, kV.useEffect)((() => (0, zV.t)({
-           mark: (FV, kV) => function(VV, GV, FV, kV) {
-             const iV = null === GV.victim.id ? (0, AV.E)(GV.withItem) : null;
-             if (null !== iV) return {
-               tag: null,
-               className: "BedwarsBedRow",
-               victimName: kV(`${AV.e}bedRow`, {
-                 team: (0, AV.m)(kV, iV)
- ... (5 more removed lines; see GitHub link above)
+       const Ui = function(ii) {
+           const [ui, Ui] = (0, ei.useState)((() => ii.get()));
+           return (0, ei.useEffect)((() => {
+             const ui = li.h.subscribe(Zi.d, (ii => {
+               Ui(ii)
```

#### 28. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1463-L1541` → after: `L162-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L162-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L162-L178) · [Before (L1463-L1541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1463-L1541)

```diff
-             return VV.get("finalKills").some((VV => {
-               let {
-                 at: kV,
-                 wire: iV
-               } = VV;
-               return iV[4] === GV.victim.id && (!lV || iV[1] === GV.killer.id) && Math.abs(kV - FV) < 1e3
-             })) ? {
-               tag: kV(`${AV.e}finalTag`),
-               className: null,
-               victimName: null
-             } : null
-           }(VV, FV, kV, GV)
-         })), [VV, GV]), (0, NV.d)(vV("finalKills"), zV.m)
-       }(GV, IV);
-       const dV = iV.wire;
-       if (!dV || "match" !== dV[0] || lV) return null;
- ... (63 more removed lines; see GitHub link above)
+             return Ui(ii.get()), () => {
+               li.h.unsubscribe(ui)
+             }
+           }), [ii]), ui
+         }(ui),
+         Ri = (0, Pi.c)(),
+         Wi = (0, Di.l)().length > 0,
+         mi = !Ri && !Wi;
+       (0, ei.useEffect)((() => {
+         ui.setShowing(mi)
+       }), [ui, mi]);
+       const Qi = Boolean(Ui.path);
+       return (0, ei.useEffect)((() => {
+         if (Qi) return (0, Ii.e)()
+       }), [Qi]), mi ? (0, Xi.jsxs)(Xi.Fragment, {
+         children: [Ui.path && (0, Xi.jsx)(Gi.g, {
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1543` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L180) · [Before (L1543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1543)

```diff
-             result: dV
+             path: Ui.path
```

#### 30. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1545-L1637` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L182) · [Before (L1545-L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1545-L1637)

```diff
-         }), (0, TV.jsx)(UG.b, {
-           killerId: gV ? MV : null,
-           eyebrow: gV && lV(`${cV}killedBy`),
-           title: gV ? fV(LV) : aV(lV, XV),
-           detail: tV || pV,
-           state: kV
-         }), (0, TV.jsxs)("div", {
-           className: "BedwarsDeathLife",
-           children: [IV && wV && (0, TV.jsxs)(QV.e, {
-             as: "span",
-             level: 3,
-             surface: "card",
-             className: yV()("BedwarsDeathChip SmallTextBold", "gone" === wV ? "Bad" : "Good"),
-             children: [(0, TV.jsx)(CV, {
-               team: IV[3],
-               gone: "gone" === wV
- ... (77 more removed lines; see GitHub link above)
+         }), Ui.reward && (0, Xi.jsxs)(Si.e, {
```

#### 31. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1639-L1779` → after: `L184-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L184-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L184-L198) · [Before (L1639-L1779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1639-L1779)

```diff
-           surface: "panel",
-           ref: LV,
-           className: "BedwarsEliminatedCard",
-           children: [dV && (0, TV.jsx)(DV, {
-             result: dV
-           }), !dV && (0, TV.jsxs)(TV.Fragment, {
-             children: [(0, TV.jsxs)("div", {
-               className: "BedwarsEliminatedTitle FullyFancyText",
-               children: [(0, TV.jsx)(RV.e, {
-                 name: "skull"
-               }), fV(`${cV}eliminated`)]
-             }), (0, TV.jsxs)("div", {
-               className: "BedwarsEliminatedPlace FullyFancyText",
-               children: [gV && (0, TV.jsxs)(TV.Fragment, {
-                 children: ["#", gV[2], " ", (0, TV.jsx)("span", {
-                   children: fV(`${cV}ofTeams`, {
- ... (125 more removed lines; see GitHub link above)
+           surface: "hud",
+           className: "Smp2RewardCard",
+           role: "status",
+           style: {
+             "--smp2-reward-show-ms": `${Zi.e}ms`
+           },
+           children: [(0, Xi.jsx)("span", {
+             className: "Smp2RewardBurst",
+             "aria-hidden": "true"
+           }), (0, Xi.jsx)("div", {
+             className: "Smp2RewardIcon",
+             children: (0, Xi.jsx)(vi.c, {
+               itemName: Ui.reward.icon,
+               amount: 1
+             })
```

#### 32. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1781-L1804` → after: `L200-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L200-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L200-L204) · [Before (L1781-L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1781-L1804)

```diff
-             className: "BedwarsResultsActions",
-             children: [(0, TV.jsxs)(gV.N, {
-               onClick: rG.d,
-               disabled: !XV,
-               touchPressOn: "pointerup",
-               children: [(0, TV.jsx)(RV.e, {
-                 name: "door-open"
-               }), " ", fV(`${cV}leave`)]
-             }), (0, TV.jsx)(gV.d, {
-               onClick: lV,
-               disabled: !XV,
-               touchPressOn: "pointerup",
-               children: fV("sessionBasedGame:stayInLobby")
-             }), (0, TV.jsxs)(gV.h, {
-               className: "BedwarsResultsPlayAgain",
-               onClick: KV,
- ... (8 more removed lines; see GitHub link above)
+             className: "Smp2RewardText",
+             children: [(0, Xi.jsx)("strong", {
+               children: Ui.reward.title
+             }), (0, Xi.jsx)("span", {
+               children: Ui.reward.text
```

#### 33. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1809-L1810` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L207-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L207-L208) · [Before (L1809-L1810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1809-L1810)

```diff
-         })
-       })
+         }, Ui.reward.id)]
+       }) : null
```

#### 34. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1815` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L213) · [Before (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1815)

```diff
-         mvp: [GV, FV, kV, , , iV, lV]
+         path: ui
```

#### 35. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1817-L1819` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L215-L216) · [Before (L1817-L1819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1817-L1819)

```diff
-       const {
-         t: fV
-       } = (0, YV.D)(), KV = (0, oV.s)();
+       const Ui = ui.steps[ui.step],
+         ei = (0, mi.j)(Ui);
```

#### 36. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1821-L1824` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L218-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L218-L220) · [Before (L1821-L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1821-L1824)

```diff
-         level: 3,
-         surface: "panel",
-         className: "BedwarsResultsMvp",
-         style: (0, AV.q)(kV),
+         level: 2,
+         surface: "hud",
+         className: "Smp2PathCard",
```

#### 37. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1826-L1837` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L222-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L222-L223) · [Before (L1826-L1837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1826-L1837)

```diff
-           className: "BedwarsResultsCrown",
-           children: (0, TV.jsx)(RV.e, {
-             name: "crown"
-           })
-         }), (0, TV.jsx)("div", {
-           className: "BedwarsResultsMvpHead",
-           children: (0, TV.jsx)(oV.b, {
-             playerId: GV
-           })
-         }), (0, TV.jsx)("div", {
-           className: "BedwarsResultsMvpLabel SmallTextBold",
-           children: fV(`${cV}mvp`)
+           className: "Smp2PathTitle",
+           children: ui.title
```

#### 38. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1839-L1912` → after: `L225-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L225-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/228.js#L225-L250) · [Before (L1839-L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/228.js#L1839-L1912)

```diff
-           className: "BedwarsResultsMvpName SmallTextBold",
-           children: KV(FV)
-         }), (0, TV.jsx)("div", {
-           className: "BedwarsResultsMvpStats SmallTextBold",
-           children: fV(`${cV}mvpStats`, {
-             finalKills: String(iV),
-             beds: String(lV)
-           })
-         })]
-       })
-     }
- 
-     function NG(VV) {
-       let {
-         entry: [GV, FV],
-         mine: kV
- ... (58 more removed lines; see GitHub link above)
+           className: "Smp2PathSegments",
+           "aria-hidden": "true",
+           children: ui.steps.map(((ii, Ui) => (0, Xi.jsx)("span", {
+             className: Wi()("Smp2PathSegment", {
+               Filled: Ui < ui.step,
+               Current: Ui === ui.step
+             })
+           }, ii.key)))
+         }), (0, Xi.jsxs)("div", {
+           className: "Smp2PathStep",
+           children: [(0, Xi.jsx)(Si.e, {
+             level: 2,
+             surface: "tint",
+             className: "Smp2PathStepIcon",
+             children: (0, Xi.jsx)(vi.c, {
+               itemName: Ui.icon,
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/229.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/229.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0)

#### 1. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L4` → after: `L4-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L4-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/229.js#L4-L57) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/229.js#L4)

```diff
-   13144: (VV, GV, FV) => {
+   13241: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi
+     });
+     var ei = Ui(13250),
+       Ri = Ui(458),
+       Wi = Ui(829);
+ 
+     function mi(ii) {
+       var ui, Ui;
+       if ((0, Ri.C)(ii)) return !0;
+       const mi = null !== (ui = null === (Ui = Wi.siteUsedData[Wi.siteUsed]) || void 0 === Ui ? void 0 : Ui.adConfig.showRewardedAds) && void 0 !== ui && ui;
+       for (const Ri in ii) {
+         const ui = ii[Ri];
+         if (null !== ui && void 0 !== ui && ui.items)
+           for (const ii in ui.items)
+ ... (38 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L7-L126` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L60-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/229.js#L60-L63) · [Before (L7-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/229.js#L7-L126)

```diff
-       d: () => KV
-     });
-     var kV = FV(940),
-       iV = FV(2295);
-     class lV {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(VV) || this.marks.set(VV, GV)
-       }
-       markAnswer(VV, GV) {
-         this.mark("ahead" === VV ? "phase_ahead_answered" : "phase_own_answered", GV.at);
-         const FV = "ahead" === VV ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === GV.askedAt || this.asks.has(FV) || this.asks.set(FV, {
- ... (104 more removed lines; see GitHub link above)
+       e: () => Ri,
+       h: () => mi,
+       i: () => ei
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/230.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/230.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26)

#### 1. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L2)

```diff
- export const ids = [229, 230];
+ export const ids = [230];
```

#### 2. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L4)

```diff
-   13144: (VV, GV, FV) => {
+   39514: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L6-L8) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L6-L7)

```diff
-       c: () => lV,
-       d: () => KV
+       b: () => ti,
+       e: () => qi,
+       i: () => Ti
```

#### 4. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L9-L24` → after: `L10-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L10-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L10-L85) · [Before (L9-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L9-L24)

```diff
-     var kV = FV(940),
-       iV = FV(2295);
-     class lV {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(VV) || this.marks.set(VV, GV)
-       }
-       markAnswer(VV, GV) {
-         this.mark("ahead" === VV ? "phase_ahead_answered" : "phase_own_answered", GV.at);
-         const FV = "ahead" === VV ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === GV.askedAt || this.asks.has(FV) || this.asks.set(FV, {
-           sentAtMs: GV.askedAt,
-           readAtMs: GV.at
+     var ei = Ui(80),
+       Ri = Ui(476),
+       Wi = Ui(4538),
+       mi = Ui(1557),
+       li = Ui(1939),
+       Gi = Ui(1845),
+       Ii = Ui(1470),
+       vi = Ui(22),
+       Si = Ui(1347),
+       Pi = Ui(39517),
+       Di = Ui(10422),
+       Zi = Ui(39519);
+     const Xi = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
+ 
+     function Qi(ii, ui) {
+       const Ui = 0 === ii.kills ? null : ui(1 === ii.kills && ii.finalKill ? "postMatch:potgFinalKill" : Xi[Math.min(ii.kills, Xi.length - 1)]);
+ ... (60 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L26-L44` → after: `L87-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L87-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L87-L92) · [Before (L26-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L26-L44)

```diff
-       }
-       arrivals() {
-         return kV.W.flatMap((VV => {
-           const GV = this.asks.get(VV),
-             FV = void 0 === GV ? void 0 : (0, iV.c)(GV.sentAtMs, GV.readAtMs);
-           return void 0 === FV ? [] : [
-             [VV, FV]
-           ]
-         }))
-       }
-       marked() {
-         return kV.W.flatMap((VV => {
-           var GV;
-           const FV = null !== (GV = this.marks.get(VV)) && void 0 !== GV ? GV : fV.marks.get(VV);
-           return void 0 === FV ? [] : [
-             [VV, FV]
- ... (3 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function Ti() {
+       const ii = (0, Wi.o)("matchReplay");
+       return null !== ii && (0, Di.e)(ii.key) ? null : ii
```

#### 6. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L49` → after: `L96-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L96-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L96-L136) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L49)

```diff
-       fV.mark(VV)
+       let {
+         offer: ui,
+         close: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, Ii.H)();
+       return (0, Yi.jsxs)(mi.e, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== ui.play && (0, Yi.jsxs)("div", {
+           className: "MatchReplayCardText",
+           children: [(0, Yi.jsx)("div", {
+             className: "MatchReplayCardTitle SmallTextBold",
+             children: ei("postMatch:playOfTheGame", {
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L52` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L139) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L52)

```diff
-   13153: (VV, GV, FV) => {
+   39523: (ii, ui, Ui) => {
```

#### 8. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L54-L58` → after: `L141-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L141-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L141-L146) · [Before (L54-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L54-L58)

```diff
-       b: () => IV,
-       f: () => lV,
-       g: () => KV,
-       h: () => fV,
-       j: () => yV
+       e: () => Qi,
+       i: () => zi,
+       j: () => Gi,
+       n: () => vi,
+       o: () => Pi,
+       q: () => Xi
```

#### 9. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L60-L61` → after: `L148-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L148-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L148-L152) · [Before (L60-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L60-L61)

```diff
-     let kV = null,
-       iV = 0;
+     var ei = Ui(80),
+       Ri = Ui(1605),
+       Wi = Ui(22);
+     let mi = !1;
+     const li = new Ri.b;
```

#### 10. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L63-L64` → after: `L154-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L154-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L154-L156) · [Before (L63-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L63-L64)

```diff
-     function lV(VV, GV) {
-       return `${GV}\n${null!==VV&&void 0!==VV?VV:""}`
+     function Gi() {
+       const [ii, ui] = (0, ei.useState)(mi);
+       return (0, ei.useEffect)((() => (ui(mi), li.add(ui))), []), ii
```

#### 11. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L68` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L161) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L68)

```diff
-       null === VV && iV++, kV = VV
+       return di(ii + Ii)
```

#### 12. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L71-L72` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L165-L166) · [Before (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L71-L72)

```diff
-     function KV() {
-       return iV
+     function Pi(ii) {
+       return di(ii + Si)
```

#### 13. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L76-L77` → after: `L172-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L172-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L172-L176) · [Before (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L76-L77)

```diff
-       const GV = kV;
-       return kV = null, null !== GV && GV.key === VV ? GV.settled : null
+       (0, ei.useEffect)((() => {
+         if (ii) return Yi(Di + 1, Zi), () => {
+           Yi(Di - 1, Zi)
+         }
+       }), [ii])
```

#### 14. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L80-L87` → after: `L179-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L179-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L179-L188) · [Before (L80-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L80-L87)

```diff
-     function IV(VV, GV, FV, kV) {
-       let iV = !1;
-       const lV = () => {
-         null !== GV && !iV && kV() && (iV = !0, GV())
-       };
-       null !== GV && setTimeout(lV, 0), VV.then((VV => {
-         lV(), FV(VV)
-       }))
+     function Qi(ii) {
+       (0, ei.useEffect)((() => {
+         if (ii) return Wi.c.set({
+           isChatFoldedByPostMatch: !0
+         }), () => {
+           Wi.c.set({
+             isChatFoldedByPostMatch: !1
+           })
+         }
+       }), [ii])
```

#### 15. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L108-L109` → after: `L191-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L191-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L191-L196) · [Before (L108-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L108-L109)

```diff
-     function LV() {
-       return Promise.all([FV.e(104), FV.e(119), FV.e(302), FV.e(204), FV.e(170), FV.e(286), FV.e(309), FV.e(201), FV.e(308), FV.e(82)]).then((() => FV(44034)))
+     function zi(ii) {
+       (0, ei.useEffect)((() => {
+         if (ii) return Yi(Di, Zi + 1), () => {
+           Yi(Di, Zi - 1)
+         }
+       }), [ii])
```

#### 16. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L112-L113` → after: `L199-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L199-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L199-L206) · [Before (L112-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L112-L113)

```diff
-     function jV() {
-       return Promise.all([FV.e(101), FV.e(104), FV.e(119), FV.e(164), FV.e(302), FV.e(204), FV.e(170), FV.e(286), FV.e(309), FV.e(285), FV.e(201), FV.e(344), FV.e(330), FV.e(305), FV.e(316), FV.e(308), FV.e(345), FV.e(121), FV.e(89)]).then((() => FV(44096)))
+     function Yi(ii, ui) {
+       Di = ii, Zi = ui, Wi.c.set({
+         isUiHiddenByPostMatch: ii > 0
+       });
+       const Ui = ii + ui > 0;
+       Ui !== mi && (mi = Ui, li.forEach((ii => {
+         ii(Ui)
+       })))
```

#### 17. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L116-L117` → after: `L209-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L209-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L209-L220) · [Before (L116-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L116-L117)

```diff
-     function RV() {
-       Promise.all([FV.e(100), FV.e(102), FV.e(101), FV.e(103), FV.e(99), FV.e(119), FV.e(342), FV.e(343), FV.e(109), FV.e(330), FV.e(310), FV.e(301), FV.e(121), FV.e(63)]).then((() => FV(44289))).catch((() => {}))
+     function di(ii) {
+       const [ui, Ui] = (0, ei.useState)(null);
+       return (0, ei.useEffect)((() => {
+         const ui = ii - performance.now();
+         if (ui <= 0) return void Ui(ii);
+         const ei = window.setTimeout((() => {
+           Ui(ii)
+         }), ui);
+         return () => {
+           window.clearTimeout(ei)
+         }
+       }), [ii]), ui === ii || performance.now() >= ii
```

#### 18. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L119-L120` → after: `L222-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L222-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L222-L231) · [Before (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L119-L120)

```diff
-     let eV = null,
-       gV = !1;
+   },
+   39519: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Wi,
+       f: () => li,
+       g: () => mi
+     });
+     var ei = Ui(1803),
+       Ri = Ui(10435);
+     const Wi = "Failed to load recording";
```

#### 19. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L122-L127` → after: `L233-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L233-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L233-L239) · [Before (L122-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L122-L127)

```diff
-     function YV() {
-       FV.e(347).then((() => FV(44347))).then((VV => {
-         VV.loadIconPack()
-       }), (VV => {
-         console.warn("[bloxd-wasm-client] the packed icon files did not load", VV)
-       }))
+     function mi(ii, ui, Ui) {
+       var Wi;
+       console.error(ui), ei.NotificationProvider.showAlertPopup({
+         title: ii,
+         subtitle: null !== (Wi = (0, Ri.j)(ui)) && void 0 !== Wi ? Wi : Ui,
+         confirmText: "OK"
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L130-L151` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L242-L243) · [Before (L130-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L130-L151)

```diff
-     function wV() {
-       return fV.b.cancelDownloadForJoin(), (0, KV.e)(), (0, iV.i)(), (0, yV.f)(), (0, lV.j)(), eV = null, (0, dV.q)() && (0, lV.r)(YV), (0, dV.m)() && (gV || (gV = !0, XV.i.subscribe("gameJoined", (() => {
-         eV = null
-       })), XV.i.subscribe("gamePlayable", (() => {
-         eV = performance.now()
-       }))), FV.e(52).then((() => FV(44351))).then((VV => {
-         let {
-           startJsHeapCutReport: GV
-         } = VV;
-         GV(eV)
-       })).catch((VV => {
-         console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", VV)
-       }))), RV(), LV().then((VV => {
-         let {
-           startJoinLoad: GV
-         } = VV;
- ... (6 more removed lines; see GitHub link above)
+     function li(ii) {
+       mi(Wi, ii, Ri.c.cantOpen.text)
```

#### 21. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L155-L157` → after: `L254-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L254-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L254-L256) · [Before (L155-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L155-L157)

```diff
-       return RV(), FV.e(159).then((() => FV(44358))).catch((() => {})), jV().then((() => {
-         (0, IV.d)("phase_chunk")
-       }))
+       const ii = (0, Ri.k)(),
+         ui = (0, ei.i)("replay", (ii => null !== ii));
+       return ii || ui
```

#### 22. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L161-L163` → after: `L284-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L284-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L284-L293) · [Before (L161-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L161-L163)

```diff
-       return jV().then((VV => {
-         VV.startWasmPreviews(), VV.prefetchWasmPreviews()
-       }))
+       const ii = (0, li.useNavigatePreserveSearch)(),
+         {
+           gameNameWithVariation: ui,
+           review: Ui
+         } = (0, Wi.j)("connectedGame");
+       return () => {
+         Ui ? (0, li.navigateToHomePage)() : (0, mi.jb)((() => {
+           (0, Ri.h)("inGameReplay"), ii((0, ei.b)(ui))
+         }), "video_start")
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L166` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L296) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L166)

```diff
-   13150: (VV, GV, FV) => {
+   13363: (ii, ui, Ui) => {
```

#### 24. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L168-L169` → after: `L298-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L298-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L298-L320) · [Before (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L168-L169)

```diff
-       b: () => IV,
-       c: () => dV
+       b: () => Gi
+     });
+     var ei = Ui(22),
+       Ri = Ui(3043),
+       Wi = Ui(1803),
+       mi = Ui(1859),
+       li = Ui(6975);
+     const Gi = async () => {
+       if ((0, mi.l)()) {
+         if (!0 !== await Wi.NotificationProvider.showPromptPopup({
+             title: "controller:menusLeaveGameTitle",
+             confirmText: "controller:menusLeaveGameLeave",
+             cancelText: "controller:menusLeaveGameStay",
+             tone: "destructive"
+           }).getResult() || "inGame" !== ei.c.get("gameState")) return
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L171-L176` → after: `L322-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L322-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L322-L351) · [Before (L171-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L171-L176)

```diff
-     var kV = FV(453),
-       iV = FV(2461),
-       lV = FV(6276),
-       fV = FV(6708),
-       KV = FV(2421);
-     const yV = new WeakSet;
+     var ei = Ui(80);
+     const Ri = "bedwarsLobby";
+     var Wi = Ui(4573),
+       mi = Ui(65337),
+       li = Ui(1320),
+       Gi = Ui.n(li),
+       Ii = Ui(476),
+       vi = Ui(764),
+       Si = Ui(424),
+       Pi = Ui(1329),
+       Di = Ui(13363),
+       Zi = Ui(2659),
+       Xi = Ui(1845),
+       Qi = Ui(2579),
+       zi = Ui(1939),
+       Yi = Ui(1470),
+ ... (14 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L178-L179` → after: `L353-L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L353-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L353-L363) · [Before (L178-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L178-L179)

```diff
-     function IV(VV) {
-       return !0 !== VV.uG && !(0, KV.e)(VV.error)
+     function ji(ii, ui) {
+       return ii(ki["player" === ui ? "other" : ui])
+     }
+ 
+     function ni(ii, ui) {
+       const [, Ui, ei, Ri, Wi] = ui;
+       return "spectated" === Ui ? "" === Ri ? ii(`${ri}matchOver`) : ii(`${ri}teamWins`, {
+         team: (0, qi.m)(ii, Ri)
+       }) : "win" === Ui ? ii(`${ri}victory`) : 0 === ei || Wi.length <= 2 ? ii(`${ri}defeat`) : ii(`${ri}placeTitle`, {
+         place: String(ei)
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L183` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L367-L368) · [Before (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L183)

```diff
-       const GV = VV.asError(),
+       var ui;
+       const Ui = null === (ui = (0, Ti.h)(ii, "hud").wire) || void 0 === ui ? void 0 : ui[0],
```

#### 28. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L185-L190` → after: `L370-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L370-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L370-L380) · [Before (L185-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L185-L190)

```diff
-           debugResult: FV
-         } = GV;
-       if (yV.has(FV) || !IV(FV)) return;
-       yV.add(FV), console.log("Failed to join lobby:", GV.message);
-       const KV = "timedOut" === FV.gameServerUnreachable;
-       (0, iV.reportClientError)("matchmake_failed", GV.message, KV ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : kV.o[GV.code]);
+           wire: ei,
+           lobbyAt: Ri
+         } = (0, Ti.h)(ii, "roundEnd"),
+         Wi = (0, ti.h)(Ri) > 0;
+       return "ended" === Ui && "roundEnd" === ei[0] && "spectated" !== ei[1] && Wi ? ei : null
+     }
+ 
+     function Hi(ii) {
+       let {
+         result: ui
+       } = ii;
```

#### 29. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L192` → after: `L382-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L382-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L382-L481) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L192)

```diff
-         error: dV
+         t: Ui
+       } = (0, Yi.H)(), ei = ui[3];
+       return (0, gi.jsxs)("div", {
+         className: Gi()("BedwarsResultHeading", {
+           Won: "win" === ui[1]
+         }),
+         children: [(0, gi.jsx)("div", {
+           className: "BedwarsResultHeadingTitle FullyFancyText",
+           children: ni(Ui, ui)
+         }), "" !== ei && (0, gi.jsx)("div", {
+           className: "BedwarsResultHeadingWinner SmallTextBold",
+           style: (0, qi.q)(ei),
+           children: Ui(`${ri}teamWins`, {
+             team: (0, qi.m)(Ui, ei)
+           })
+         })]
+ ... (84 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L194-L196` → after: `L483-L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L483-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L483-L686) · [Before (L194-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L194-L196)

```diff
-       if (dV instanceof lV.k && "default" !== dV.packSource) {
-         const VV = (0, fV.h)("js", "game" === dV.packSource ? "game" : "page", (0, fV.j)(dV));
-         (0, iV.reportClientError)("texture_pack", dV, VV)
+       const {
+         t: li
+       } = (0, Yi.H)(), Ii = (0, si.p)(), vi = (0, si.l)(), Si = (0, Zi.j)("lobbyLeaderboardRows"), Pi = (0, Zi.j)("players"), Di = [{
+         key: "name",
+         header: (0, gi.jsxs)("span", {
+           className: "MatchBoardTeam",
+           children: [(0, gi.jsxs)("span", {
+             className: "BedwarsBoardTeamName",
+             children: [(0, gi.jsx)(Ei, {
+               team: ui,
+               gone: "gone" === Ui
+             }), (0, qi.m)(li, ui), Wi && (0, gi.jsxs)("span", {
+               className: "MatchBoardYou",
+               children: [" \xb7 ", li(`${ri}you`)]
+             })]
+           }), (0, gi.jsxs)("span", {
+ ... (188 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L199-L211` → after: `L689-L1223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L689-L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L689-L1223) · [Before (L199-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L199-L211)

```diff
-   },
-   13157: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => MV,
-       h: () => yV,
-       l: () => IV,
-       n: () => XV,
-       q: () => LV
-     });
-     var kV = FV(453),
-       iV = FV(1614),
-       lV = FV(2459);
-     const fV = 5e3;
+     var Ai = Ui(65374),
+       Mi = Ui(65376),
+       bi = Ui(65407);
+ 
+     function Ji(ii) {
+       let {
+         store: ui,
+         votes: Ui,
+         mode: ei
+       } = ii;
+       const Ri = (0, Ti.h)(ui, "lobby");
+       if ("lobby" !== Ri.wire[0]) return null;
+       const Wi = Ri.wire;
+       return (0, gi.jsx)(Ai.e, {
+         status: (0, gi.jsx)(wi, {
+           wire: Wi,
+ ... (519 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L214` → after: `L1226-L1228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R1226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L1226-L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L1226-L1228) · [Before (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L214)

```diff
-       return VV.code !== kV.o.REQUEST_TO_MATCHMAKING || !0 === VV.debugResult.uG ? null : void 0 !== VV.debugResult.error ? (0, lV.c)(VV.debugResult.error) ? "unreachable" : null : VV.message === kV.p || VV.message === kV.m ? "noServer" : null
+       if (ii.length <= 4) return ii;
+       const ui = ii.reduce(((ii, ui) => ui.at < ii.at ? ui : ii));
+       return ii.filter((ii => ii !== ui))
```

#### 33. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L218-L222` → after: `L1233-L1598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R1233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L1233-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L1233-L1598) · [Before (L218-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L218-L222)

```diff
-       return iV.c.errorWithCode(VV, kV.o.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== GV && Number.isFinite(GV) ? {
-           retryAfterMs: GV
-         } : {}
+       var Ui, Ri;
+       const {
+         t: Wi
+       } = (0, Yi.H)(), mi = (0, si.p)(), li = (0, si.l)(), [Gi, Ii] = (0, ei.useState)(ru), vi = (0, ei.useRef)(0), Si = (0, ei.useRef)(0);
+       (0, ei.useEffect)((() => {
+         if (ui) return () => {
+           Si.current = performance.now()
+         }
+       }), [ui]);
+       const [, Pi] = (0, ei.useReducer)((ii => ii + 1), 0), [Di, Xi] = (0, ei.useState)(new Map), [Qi, zi] = (0, ei.useState)(null), [di, Oi] = (0, ei.useState)(null), ti = (0, ei.useRef)(null);
+       ti.current ??= Vu(ii.get("hud"));
+       const Ti = ii => {
+         const ui = performance.now();
+         Ii((Ui => function(ii, ui) {
+           return {
+             ...ii,
+ ... (350 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L227-L229` → after: `L1603-L1681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R1603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L1603-L1681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L1603-L1681) · [Before (L227-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L227-L229)

```diff
-       return iV.c.errorWithCode(String(VV), kV.o.REQUEST_TO_MATCHMAKING, {
-         error: VV,
-         severity: "medium"
+       var ui;
+       let {
+         store: Ui,
+         actions: Ri,
+         showing: Wi
+       } = ii;
+       const {
+         t: mi
+       } = (0, Yi.H)(), li = (0, Ti.h)(Ui, "hud").wire, Gi = (0, Ti.h)(Ui, "eliminations"), Ii = (0, Ti.h)(Ui, "leaderboard"), vi = Vi(Ui), Si = (0, si.l)(), [Pi, Di] = (0, ei.useState)(null);
+       (0, ei.useLayoutEffect)((() => {
+         const ii = null === Pi || void 0 === Pi ? void 0 : Pi.parentElement;
+         if (!Pi || !ii) return;
+         const ui = () => {
+           ii.style.setProperty("--bwCardWidth", `${Pi.offsetWidth+1}px`);
+           const ui = [...ii.querySelectorAll(".RespawnActionLabel")].some((ii => ii.offsetHeight > 1.6 * parseFloat(getComputedStyle(ii).fontSize)));
+           ii.classList.toggle("BedwarsEliminatedWrapped", ui)
+ ... (63 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L232` → after: `L1684-L1690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R1684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L1684-L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L1684-L1690) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L232)

```diff
-     const dV = new WeakSet;
+     var ou = Ui(3043),
+       Fu = Ui(39514),
+       xu = Ui(6938),
+       au = Ui(42357),
+       Au = Ui(39285),
+       Mu = Ui(7291),
+       bu = Ui(65441);
```

#### 36. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L235` → after: `L1693-L1719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R1693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L1693-L1719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L1693-L1719) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L235)

```diff
-       dV.add(VV)
+       var ui;
+       let {
+         store: Ui
+       } = ii;
+       const Ri = (0, Ti.h)(Ui, "roundEnd"),
+         [Wi, , , mi = ""] = null !== (ui = (0, Ti.h)(Ui, "hud").wire) && void 0 !== ui ? ui : [],
+         li = (0, Zi.j)("localPlayerAlive"),
+         Gi = (0, ti.h)(Ri.lobbyAt),
+         Ii = (0, si.m)(),
+         [vi, Si] = (0, ei.useState)(0),
+         {
+           isUiHidden: Pi
+         } = (0, Ci.j)(["isUiHidden"]),
+         Di = !1 === (0, xu.h)(),
+         Xi = "roundEnd" === Ri.wire[0] && "ended" === Wi && li && Gi > 0 && !Ii && vi !== Ri.lobbyAt && !Pi && Di;
+       return (0, fu.q)(Xi), (0, gi.jsx)(Au.d, {
+ ... (11 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L238-L239` → after: `L1917-L1918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R1917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L1917-L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L1917-L1918) · [Before (L238-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L238-L239)

```diff
-       constructor(VV, GV) {
-         this.joinSignal = VV, this.onWaiting = GV, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, dV.has(VV) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
+       constructor(ii) {
+         this.mode = ii, this.store = new ai, this.votes = null, this.unregisterUi = null
```

#### 38. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L241` → after: `L1920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R1920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L1920) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L241)

```diff
-       async waitToAskAgain(VV) {
+       open(ii) {
```

#### 39. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L243-L265` → after: `L1922-L1944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R1922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L1922-L1944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L1922-L1944) · [Before (L243-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L243-L265)

```diff
-         if (this.joinSignal.aborted) return "left";
-         const FV = function(VV, GV) {
-             let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const kV = Math.min(Math.max(VV * 2 ** GV, 2e3), 15e3);
-             return Math.round(kV * (.75 + .5 * FV()))
-           }(VV, null === GV ? this.restartWaits : this.transientWaits),
-           kV = performance.now();
-         let iV;
-         return null === GV ? (this.deadline ??= kV + 18e4, iV = this.deadline) : (this.transientDeadline ??= GV + 6e4, iV = this.transientDeadline), kV + FV > iV ? "over" : (null === GV ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, a … [truncated]
-           function(VV, GV) {
-             if (GV.aborted) return Promise.resolve(!1);
-             return new Promise((FV => {
-               const kV = () => {
-                   clearTimeout(iV), FV(!1)
-                 },
-                 iV = setTimeout((() => {
- ... (7 more removed lines; see GitHub link above)
+         document.body.classList.add(iU);
+         const Ui = (0, mi.e)(ii);
+         this.votes = Ui, this.unregisterUi = (0, Wi.J)((0, ei.createElement)(ei.Fragment, null, (0, ei.createElement)(Cu, {
+           store: this.store,
+           votes: Ui,
+           mode: this.mode
+         }), ui), {
+           content: (0, ei.createElement)(fi, {
+             store: this.store,
+             titleKey: this.mode.boardTitleKey
+           })
+         })
+       }
+       close() {
+         var ii, ui;
+         document.body.classList.remove(iU), null === (ii = this.unregisterUi) || void 0 === ii || ii.call(this), this.unregisterUi = null, null === (ui = this.votes) || void 0 === ui || ui.dispose(), this.votes = null
+ ... (7 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L267-L268` → after: `L1946-L1972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R1946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L1946-L1972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L1946-L1972) · [Before (L267-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L267-L268)

```diff
-       placed() {
-         this.shownWaiting && this.onWaiting(!1)
+     }
+   },
+   39361: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       C: () => Pi,
+       E: () => Gi,
+       I: () => vi,
+       L: () => Yi,
+       c: () => Wi,
+       g: () => Ri,
+       h: () => li,
+       k: () => Si,
+       m: () => Ii,
+       q: () => mi,
+       u: () => Xi,
+       v: () => Qi,
+ ... (11 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L271-L274` → after: `L1975-L2051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R1975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L1975-L2051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L1975-L2051) · [Before (L271-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L271-L274)

```diff
-     async function LV(VV, GV, FV) {
-       let kV = VV,
-         lV = !1;
-       for (;;) {
+ 
+     function li(ii) {
+       return `${(0,ei.K)(ii)} Bed`
+     }
+ 
+     function Gi(ii) {
+       const ui = /^_?(\w+) Bed$/.exec(ii);
+       return ui ? (0, ei.B)(ui[1]) : null
+     }
+ 
+     function Ii(ii, ui) {
+       return ii(`${Ri}team_${ui}`)
+     }
+ 
+     function vi(ii, ui) {
+       return [...ii.filter((ii => {
+ ... (61 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L276-L295` → after: `L2053-L2087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R2053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L2053-L2087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/230.js#L2053-L2087) · [Before (L276-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/230.js#L276-L295)

```diff
-         if (!kV.result.isError()) return FV.placed(), kV;
-         const VV = kV.result.asError(),
-           {
-             retryAfterMs: IV,
-             ...dV
-           } = VV.debugResult,
-           XV = void 0 === IV ? KV(VV) : null;
-         if (void 0 === IV && null === XV) return kV;
-         const MV = await FV.waitToAskAgain(null !== IV && void 0 !== IV ? IV : fV, null === XV ? null : null !== (yV = kV.askedAt) && void 0 !== yV ? yV : kV.at);
-         if ("left" === MV) return null;
-         if ("over" === MV) {
-           if (null !== XV && !lV) return kV;
-           return {
-             result: iV.c.errorWithCode(VV.message, VV.code, {
-               ...dV,
-               serverWaitEnded: !0
- ... (4 more removed lines; see GitHub link above)
+         const Wi = ii[ui],
+           mi = null !== (Ri = null === Wi || void 0 === Wi ? void 0 : Wi.amount) && void 0 !== Ri ? Ri : 0,
+           li = null === Wi || void 0 === Wi ? void 0 : Wi.inventoryAmount;
+         return [ui, Ui && void 0 !== li ? Math.max(0, mi + Ui[ei] - li) : mi]
+       })))
+     }
+ 
+     function di(ii, ui) {
+       const Ui = zi(ui);
+       return Wi.every(((ui, ei) => {
+         var Ri;
+         return (null === (Ri = ii[ui]) || void 0 === Ri ? void 0 : Ri.inventoryAmount) === Ui[ei]
+       }))
+     }
+   },
+   65327: (ii, ui, Ui) => {
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/231.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/231.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26)

#### 1. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L4` → after: `L4-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L4-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/231.js#L4-L52) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/231.js#L4)

```diff
-   13173: (VV, GV, FV) => {
+   13444: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Wi,
+       f: () => li
+     });
+     var ei = Ui(910),
+       Ri = Ui(2260);
+     class Wi {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(ii) || this.marks.set(ii, ui)
+       }
+       markAnswer(ii, ui) {
+ ... (33 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L6` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L54-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/231.js#L54-L57) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/231.js#L6)

```diff
-       pageBody: () => kV
+       importClientLoad: () => Di,
+       loadWasmPlay: () => di,
+       loadWasmPlayAhead: () => si,
+       loadWasmPreviews: () => Oi
```

#### 3. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L8-L41` → after: `L59-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L59-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/231.js#L59-L125) · [Before (L8-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/231.js#L8-L41)

```diff
-     const kV = {
-       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
-       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
-       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
-       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
-       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
-       faq: [{
-         question: "What is Bedwars?",
-         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
-       }, {
-         question: "How do you win Bedwars?",
-         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
-       }, {
-         question: "What happens after your bed is destroyed?",
-         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
-       }, {
- ... (18 more removed lines; see GitHub link above)
+     var ei = Ui(6464),
+       Ri = Ui(3252),
+       Wi = Ui(3045),
+       mi = Ui(7473),
+       li = Ui(5526),
+       Gi = Ui(7513),
+       Ii = Ui(13444),
+       vi = Ui(6264),
+       Si = Ui(31);
+     let Pi = null;
+ 
+     function Di() {
+       return Promise.all([Ui.e(105), Ui.e(121), Ui.e(303), Ui.e(206), Ui.e(172), Ui.e(123), Ui.e(311), Ui.e(312), Ui.e(203), Ui.e(310), Ui.e(83)]).then((() => Ui(44004)))
+     }
+ 
+     function Zi() {
+ ... (51 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/232.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/232.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608)

#### 1. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/232.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/232.js#L2)

```diff
- export const ids = [232];
+ export const ids = [231, 232];
```

#### 2. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L4` → after: `L4-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L4-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/232.js#L4-L90) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/232.js#L4)

```diff
-   13176: (VV, GV, FV) => {
+   13444: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Wi,
+       f: () => li
+     });
+     var ei = Ui(910),
+       Ri = Ui(2260);
+     class Wi {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(ii) || this.marks.set(ii, ui)
+       }
+       markAnswer(ii, ui) {
+ ... (71 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L6-L32` → after: `L92-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L92-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/232.js#L92-L298) · [Before (L6-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/232.js#L6-L32)

```diff
-       pageBody: () => kV
-     });
-     const kV = {
-       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
-       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
-       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
-       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skywars"],
-       faq: [{
-         question: "What is Bloxd Lucky Bedwars?",
-         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
-       }, {
-         question: "How do you play Lucky Bedwars?",
-         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
-       }, {
-         question: "How is Lucky Bedwars different from normal Bedwars?",
- ... (11 more removed lines; see GitHub link above)
+       importClientLoad: () => Di,
+       loadWasmPlay: () => di,
+       loadWasmPlayAhead: () => si,
+       loadWasmPreviews: () => Oi
+     });
+     var ei = Ui(6464),
+       Ri = Ui(3252),
+       Wi = Ui(3045),
+       mi = Ui(7473),
+       li = Ui(5526),
+       Gi = Ui(7513),
+       Ii = Ui(13444),
+       vi = Ui(6264),
+       Si = Ui(31);
+     let Pi = null;
+ 
+ ... (191 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/233.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/233.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c)

#### 1. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/233.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/233.js#L4)

```diff
-   13182: (VV, GV, FV) => {
+   13475: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/233.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/233.js#L9-L13)

```diff
-       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
-       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
-       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
-       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
+       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
+       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
+       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
+       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
+       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
```

#### 3. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/233.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/233.js#L15-L16)

```diff
-         question: "What is Bloxd Skywars?",
-         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
+         question: "What is Bedwars?",
+         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
```

#### 4. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/233.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/233.js#L18-L19)

```diff
-         question: "How do you win in Skywars?",
-         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
+         question: "How do you win Bedwars?",
+         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
```

#### 5. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/233.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/233.js#L21-L22)

```diff
-         question: "Can I play Skywars in my browser?",
-         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
+         question: "What happens after your bed is destroyed?",
+         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
```

#### 6. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/233.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/233.js#L24-L25)

```diff
-         question: "What are the best Skywars kits?",
-         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
+         question: "What do the Bedwars generators do?",
+         answer: "Your island's generators drop Coal, Iron Bars and Diamond for items and upgrades. The generators in the centre drop Diamond and Moonstone for the most powerful items."
```

#### 7. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/233.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/233.js#L27-L28)

```diff
-         question: "What do perks do in Bloxd Skywars?",
-         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
+         question: "What modes can I play in Bloxd Bedwars?",
+         answer: "Solos, Duos, Trios, 4v4, 4v4v4v4 and 1v1. There's also a Ranked Bedwars lobby if you want to climb the leaderboards."
```

#### 8. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/233.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/233.js#L30-L31)

```diff
-         question: "How do I get Gold in Skywars?",
-         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
+         question: "What are match modifiers?",
+         answer: "Some matches add a twist. In Supercharged, every generator starts at Level 2. In Boom, explosives are half price. Weapon Roulette gives you a new random weapon every respawn, and in Specialists you pick a role with special perks."
```

#### 9. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/233.js#L33-L34) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/233.js#L33-L34)

```diff
-         question: "How many players fit in one Skywars match?",
-         answer: "Up to 12 players fight it out in each free-for-all match."
+         question: "Can I attack my teammates?",
+         answer: "No, you can't attack players on your own team."
```

#### 10. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L36-L37` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/233.js#L36-L40) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/233.js#L36-L37)

```diff
-         question: "What does the compass do in Skywars?",
-         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
+         question: "How many Bedwars maps are there?",
+         answer: "Dozens, including Scary Hollow, Wood Factory, Ahoy!, Colosseum and Rooftops."
+       }, {
+         question: "What's the difference between Bedwars and Lucky Bedwars?",
+         answer: "In Bedwars you collect Coal, Iron Bars, Diamond and Moonstone from generators and choose what to buy. Lucky Bedwars hands out gear through Lucky Blocks instead, so no two matches play out the same."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/234.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/234.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7)

#### 1. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/234.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/234.js#L4)

```diff
-   13187: (VV, GV, FV) => {
+   13477: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/234.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/234.js#L9-L13)

```diff
-       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
-       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
-       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
-       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
-       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
+       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
+       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
+       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
+       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skywars"],
```

#### 3. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/234.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/234.js#L15-L16)

```diff
-         question: "What is Lucky Towers?",
-         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
+         question: "What is Bloxd Lucky Bedwars?",
+         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
```

#### 4. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/234.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/234.js#L18-L19)

```diff
-         question: "How do you win in Bloxd Lucky Towers?",
-         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
+         question: "How do you play Lucky Bedwars?",
+         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
```

#### 5. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/234.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/234.js#L21-L22)

```diff
-         question: "How often do you get items in Lucky Towers?",
-         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
+         question: "How is Lucky Bedwars different from normal Bedwars?",
+         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
```

#### 6. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/234.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/234.js#L24-L25)

```diff
-         question: "What items can you get in Lucky Towers?",
-         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
+         question: "What are Clovers in Lucky Bedwars?",
+         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
```

#### 7. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/234.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/234.js#L27-L28)

```diff
-         question: "Which random events can happen in Lucky Towers?",
-         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
+         question: "What's inside Evil Lucky Blocks?",
+         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
```

#### 8. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L30-L34` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/234.js#L30-L31) · [Before (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/234.js#L30-L34)

```diff
-         question: "Which maps are in Lucky Towers?",
-         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
-       }, {
-         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
-         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
+         question: "What are the Lucky Bedwars events?",
+         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/235.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/235.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f)

#### 1. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/235.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/235.js#L4)

```diff
-   13190: (VV, GV, FV) => {
+   13485: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/235.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/235.js#L9-L13)

```diff
-       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
-       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
-       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
-       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
-       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
+       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
+       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
+       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
+       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
```

#### 3. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/235.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/235.js#L15-L16)

```diff
-         question: "What is Lucky Blocks Battlegrounds?",
-         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
+         question: "What is Bloxd Skywars?",
+         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
```

#### 4. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/235.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/235.js#L18-L19)

```diff
-         question: "How do you win Lucky Blocks Battlegrounds?",
-         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
+         question: "How do you win in Skywars?",
+         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
```

#### 5. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/235.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/235.js#L21-L22)

```diff
-         question: "How do I get Lucky Blocks?",
-         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
+         question: "Can I play Skywars in my browser?",
+         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
```

#### 6. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/235.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/235.js#L24-L25)

```diff
-         question: "What is the Ultra Lucky Block?",
-         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
+         question: "What are the best Skywars kits?",
+         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
```

#### 7. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/235.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/235.js#L27-L28)

```diff
-         question: "What's inside Bloxd lucky blocks?",
-         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
+         question: "What do perks do in Bloxd Skywars?",
+         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
```

#### 8. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/235.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/235.js#L30-L31)

```diff
-         question: "Can other players attack me in my base?",
-         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
+         question: "How do I get Gold in Skywars?",
+         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
```

#### 9. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L33-L34` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L33-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/235.js#L33-L37) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/235.js#L33-L34)

```diff
-         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
-         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
+         question: "How many players fit in one Skywars match?",
+         answer: "Up to 12 players fight it out in each free-for-all match."
+       }, {
+         question: "What does the compass do in Skywars?",
+         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/236.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/236.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0)

#### 1. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/236.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/236.js#L4)

```diff
-   13195: (VV, GV, FV) => {
+   13489: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/236.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/236.js#L9-L13)

```diff
-       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
-       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
-       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
-       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
-       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
+       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
+       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
+       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
+       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
+       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
```

#### 3. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/236.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/236.js#L15-L16)

```diff
-         question: "What is Bloxd Survival?",
-         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
+         question: "What is Lucky Towers?",
+         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
```

#### 4. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/236.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/236.js#L18-L19)

```diff
-         question: "How do I protect my base in Bloxd Survival?",
-         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
+         question: "How do you win in Bloxd Lucky Towers?",
+         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
```

#### 5. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/236.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/236.js#L21-L22)

```diff
-         question: "Why did my build disappear?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
+         question: "How often do you get items in Lucky Towers?",
+         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
```

#### 6. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/236.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/236.js#L24-L25)

```diff
-         question: "Is stealing and griefing allowed in Bloxd Survival?",
-         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
+         question: "What items can you get in Lucky Towers?",
+         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
```

#### 7. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/236.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/236.js#L27-L28)

```diff
-         question: "Can I make a private server in Bloxd Survival?",
-         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
+         question: "Which random events can happen in Lucky Towers?",
+         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
```

#### 8. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/236.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/236.js#L30-L31)

```diff
-         question: "What happens if I log out during a fight?",
-         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
+         question: "Which maps are in Lucky Towers?",
+         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
```

#### 9. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L33-L37` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/236.js#L33-L34) · [Before (L33-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/236.js#L33-L37)

```diff
-         question: "Will my world still be there tomorrow?",
-         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
-       }, {
-         question: "Which Bloxd survival mode should I play?",
-         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
+         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
+         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/237.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/237.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3)

#### 1. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/237.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/237.js#L4)

```diff
-   13199: (VV, GV, FV) => {
+   13494: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/237.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/237.js#L9-L13)

```diff
-       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
-       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
-       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
-       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
-       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
+       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
+       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
+       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
+       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
+       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
```

#### 3. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/237.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/237.js#L15-L16)

```diff
-         question: "What is Bloxd Peaceful?",
-         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
+         question: "What is Lucky Blocks Battlegrounds?",
+         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
```

#### 4. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/237.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/237.js#L18-L19)

```diff
-         question: "Can you die in Bloxd Peaceful?",
-         answer: "No. There's no health bar, so mobs and other players can't hurt you."
+         question: "How do you win Lucky Blocks Battlegrounds?",
+         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
```

#### 5. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/237.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/237.js#L21-L22)

```diff
-         question: "Is there PvP in Bloxd Peaceful?",
-         answer: "There isn't. Players can't attack each other in Peaceful."
+         question: "How do I get Lucky Blocks?",
+         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
```

#### 6. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/237.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/237.js#L24-L25)

```diff
-         question: "Are there mobs in Bloxd Peaceful?",
-         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
+         question: "What is the Ultra Lucky Block?",
+         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
```

#### 7. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/237.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/237.js#L27-L28)

```diff
-         question: "What's the difference between Peaceful and Survival in Bloxd?",
-         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
+         question: "What's inside Bloxd lucky blocks?",
+         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
```

#### 8. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/237.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/237.js#L30-L31)

```diff
-         question: "Is Bloxd Peaceful good for beginners?",
-         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
+         question: "Can other players attack me in my base?",
+         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
```

#### 9. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L33-L40` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/237.js#L33-L34) · [Before (L33-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/237.js#L33-L40)

```diff
-         question: "Can I play Bloxd Peaceful with friends?",
-         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
-       }, {
-         question: "How do I keep my builds safe in Peaceful?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
-       }, {
-         question: "How do I save my progress in Bloxd Peaceful?",
-         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
+         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
+         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/238.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/238.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf)

#### 1. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/238.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/238.js#L4)

```diff
-   13203: (VV, GV, FV) => {
+   13498: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/238.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/238.js#L9-L13)

```diff
-       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
-       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
-       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
-       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
-       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
+       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
+       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
+       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
+       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
+       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
```

#### 3. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/238.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/238.js#L15-L16)

```diff
-         question: "What is Bloxd Day and Night Survival?",
-         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
+         question: "What is Bloxd Survival?",
+         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
```

#### 4. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/238.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/238.js#L18-L19)

```diff
-         question: "How do I stop monsters spawning near my base in Bloxd?",
-         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
+         question: "How do I protect my base in Bloxd Survival?",
+         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
```

#### 5. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/238.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/238.js#L21-L22)

```diff
-         question: "How do I skip the night in Day & Night Survival?",
-         answer: "Sleep in a bed. By default the night gets skipped once more than half the players are asleep. Private-server owners can change that or turn sleeping off."
+         question: "Why did my build disappear?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
```

#### 6. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/238.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/238.js#L24-L25)

```diff
-         question: "What happens to monsters when the sun comes up?",
-         answer: "Hostile mobs standing in direct sunlight start to burn. Mobs in caves or under cover are safe, so stay alert if you're underground."
+         question: "Is stealing and griefing allowed in Bloxd Survival?",
+         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
```

#### 7. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/238.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/238.js#L27-L28)

```diff
-         question: "How are Days Survived counted?",
-         answer: "One day is a full cycle of day, dusk, night and dawn. Days Survived is how many days in a row you've stayed alive, and it resets when you die. Days Played keeps going no matter what. You'll see both on the lobby leaderboard."
+         question: "Can I make a private server in Bloxd Survival?",
+         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
```

#### 8. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L30-L31` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L30-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/238.js#L30-L37) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/238.js#L30-L31)

```diff
-         question: "Can I change the day and night settings on my own server?",
-         answer: "Yes. On your free private server you can pause the cycle, set the time, pick how many players need to sleep and turn the leaderboard on or off, plus a few other options."
+         question: "What happens if I log out during a fight?",
+         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
+       }, {
+         question: "Will my world still be there tomorrow?",
+         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
+       }, {
+         question: "Which Bloxd survival mode should I play?",
+         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/239.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/239.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f)

#### 1. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/239.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/239.js#L4)

```diff
-   13205: (VV, GV, FV) => {
+   13502: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/239.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/239.js#L9-L13)

```diff
-       whatIs: ["What if the mobs had guns, and so did you? Bloxd Survival with Guns takes the classic Bloxd Survival world and adds craftable guns and armed mobs. You still mine, craft and build in a shared multiplayer world. The difference is you can also craft guns and vehicles … [truncated]
-       howToPlay: ["Start off by gathering wood. Your first gun, the M1911, only takes 10 Maple Wood Planks. Mine Messy Stone, iron, gold, diamonds and moonstone to craft stronger Bloxd guns, like the AK-47, the Striker-12, the AWP and even the Minigun.", "Be careful, because the  … [truncated]
-       features: ["17 Craftable Guns, from the M1911 to the Minigun", "Armed Mobs That Fight Back", "Tame Pets That Fight with Guns", "Craftable Vehicles: Cars, Karts, Speedboats and Hovercraft", "Salvage Guns Back into Materials", "Gunfights on Top of Mining, Crafting and Base Bu … [truncated]
-       tips: ["Make an M1911 from 10 Maple Wood Planks as soon as you spawn", "Mine iron and gold early on to unlock better guns", "Feed a Sheep an Apple to tame it and get your first armed pet", "Save up Diamonds and Gold Bars for a Deagle", "Got guns you don't use anymore? Salva … [truncated]
-       similarGames: ["classic_survival", "shooting", "classic_survivalDayNight", "classic"],
+       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
+       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
+       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
+       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
+       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
```

#### 3. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/239.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/239.js#L15-L16)

```diff
-         question: "What is Bloxd Survival with Guns?",
-         answer: "It's Bloxd Survival, but with craftable guns and armed mobs. You mine, craft, build and team up or battle in a shared multiplayer world."
+         question: "What is Bloxd Peaceful?",
+         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
```

#### 4. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/239.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/239.js#L18-L19)

```diff
-         question: "How do you make a gun in Bloxd Survival with Guns?",
-         answer: "Craft an M1911 from 10 Maple Wood Planks. Stronger guns need materials like Iron Bars, Gold Bars, Diamonds and Moonstone."
+         question: "Can you die in Bloxd Peaceful?",
+         answer: "No. There's no health bar, so mobs and other players can't hurt you."
```

#### 5. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/239.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/239.js#L21-L22)

```diff
-         question: "How many guns are there in Survival with Guns?",
-         answer: "17 craftable guns, ranging from the M1911 and MP40 up to the AWP and the Minigun."
+         question: "Is there PvP in Bloxd Peaceful?",
+         answer: "There isn't. Players can't attack each other in Peaceful."
```

#### 6. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/239.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/239.js#L24-L25)

```diff
-         question: "Do mobs carry guns in Bloxd?",
-         answer: "They do. Each type of hostile mob carries its own guns. Draugr Skeletons have AK-47s and MP40s, for example, and Magma Golems carry a Minigun."
+         question: "Are there mobs in Bloxd Peaceful?",
+         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
```

#### 7. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/239.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/239.js#L27-L28)

```diff
-         question: "Can my pets use guns?",
-         answer: "Yes. Tamed pets get guns and fight by your side. They won't hurt you or your other pets."
+         question: "What's the difference between Peaceful and Survival in Bloxd?",
+         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
```

#### 8. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/239.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/239.js#L30-L31)

```diff
-         question: "Can I turn guns on in a private server?",
-         answer: "Yes. Private servers have a setting that turns on gun crafting and using. When it's on, mobs and pets get guns too."
+         question: "Is Bloxd Peaceful good for beginners?",
+         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
```

#### 9. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L33-L34` → after: `L33-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L33-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/239.js#L33-L40) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/239.js#L33-L34)

```diff
-         question: "How is Survival with Guns different from regular Survival?",
-         answer: "The world, mining and building all work the same. On top of that you can craft 17 guns and vehicles, mobs carry guns, and tamed pets fight alongside you with guns of their own."
+         question: "Can I play Bloxd Peaceful with friends?",
+         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
+       }, {
+         question: "How do I keep my builds safe in Peaceful?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
+       }, {
+         question: "How do I save my progress in Bloxd Peaceful?",
+         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/240.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/240.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1)

#### 1. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/240.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/240.js#L4)

```diff
-   13212: (VV, GV, FV) => {
+   13508: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/240.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/240.js#L9-L13)

```diff
-       whatIs: ["Infinite blocks, custom tools and no limits on what you build. Bloxd Creative is the free building mode where you can get creating straight away. Build in a shared world with players from all over, or set up your own free build server and create with your friends  … [truncated]
-       howToPlay: ["Open the creative menu and grab any block or item you want. It's all sorted into categories like Building Blocks, Coloured Blocks, Nature, Decoration, Utility, Tools and Vehicles, and World Tools. Place as many as you like, fly around your build and make anythi … [truncated]
-       features: ["Infinite Blocks and Items from the Creative Menu", "Fly Freely Around Your Builds", "Superflat Worlds for Big Builds", "Teleport To Fresh Land for Uninterrupted Building", "Free Private Build Servers to Create with Friends", "Extra Tools for Server Owners, Inclu … [truncated]
-       tips: ["Teleport To Fresh Land is the quickest way to find some empty space", "In public lobbies, build away from spawn, because blocks near spawn reset every few hours", "Put down a Protector so other players can't change your build or open your chests", "Use /tp to get ar … [truncated]
-       similarGames: ["classic", "classic_survival", "plots", "skyblock", "oneBlock"],
+       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
+       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
+       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
+       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
+       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
```

#### 3. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/240.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/240.js#L15-L16)

```diff
-         question: "What is Bloxd Creative?",
-         answer: "Bloxd Creative is the creative building mode in Bloxd.io. You get infinite blocks and custom tools to build whatever you like, on your own or with friends."
+         question: "What is Bloxd Day and Night Survival?",
+         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
```

#### 4. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/240.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/240.js#L18-L19)

```diff
-         question: "Can you fly in Bloxd Creative?",
-         answer: "Yes, you can fly in Creative, so you can reach every bit of your build."
+         question: "How do I stop monsters spawning near my base in Bloxd?",
+         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
```
