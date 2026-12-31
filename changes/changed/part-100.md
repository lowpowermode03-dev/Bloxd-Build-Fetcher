# Changed — Bundle Modifications Report (Part 100 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `100 / 210` (**253** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 099](part-099.md) · [Part 101 →](part-101.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/main.js` (1363 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 487. `bundles/bloxd.io/main.js` (Changed code · before: `L14055` → after: `L40280-L40592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R40280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L40280-L40592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L40280-L40592) · [Before (L14055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14055)

```diff
-             shaderPackPolicy: "allow"
+             cU = {
+               retries: 0,
+               keepalive: aU,
+               pageUnloading: bU.c
+             };
+           return this.makeSocialApiRequest("/social/analytics/report-events", UU, EU, cU)
+         }
+         async getStudioAiGameServer(UU, pU) {
+           return this.makeSocialApiRequest("/social/studio-ai-game-server", UU, {}, {
+             retries: 0,
+             signal: pU
+           })
+         }
+         async setDirectMessagesOff(UU, pU) {
+           return this.makeSocialApiRequest("/social/set-direct-messages-off", UU, {
+             off: pU
+ ... (297 more added lines; see GitHub link above)
```

#### 488. `bundles/bloxd.io/main.js` (Changed code · before: `L14057-L14060` → after: `L40594-L40608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R40594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L40594-L40608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L40594-L40608) · [Before (L14057-L14060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14057-L14060)

```diff
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => cD
-           });
+         }
+         async favouriteLobby(UU, pU) {
+           return this.makeSocialApiRequest("/social/favourite-lobby", UU, {
+             lobbyName: pU
+           })
+         }
+         async unfavouriteLobby(UU, pU) {
+           return this.makeSocialApiRequest("/social/unfavourite-lobby", UU, {
+             lobbyName: pU
+           })
+         }
+         async matchmakePlayer(UU, pU, aU, EU) {
+           let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+             XU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+           UU.markTrafficCodeWanted();
```

#### 489. `bundles/bloxd.io/main.js` (Changed code · before: `L14062-L14088` → after: `L40610-L40655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R40610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L40610-L40655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L40610-L40655) · [Before (L14062-L14088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14062-L14088)

```diff
-             type: "Survival",
-             title: "game:oneBlock",
-             description: "game:oneBlockDescription",
-             smallPicture: "bloxd_oneblock_thumbnail_small_1",
-             largePicture: "bloxd_oneblock_thumbnail_large_1",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-06-23T11:00:00Z")
-             }, {
-               type: "popular"
-             }],
-             useRejoinLastLobbyButton: !0,
-             additionalMetaTags: [],
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
- ... (11 more removed lines; see GitHub link above)
+             gameNameWithVariation: aU,
+             languages: EU,
+             inputClass: (0, TU.e)()
+           };
+           return XU && (dU.review = !0), (0, DU.I)(pU) || (dU.lobbyNameOrDiscordContext = "string" !== typeof pU ? pU.getSerialisableParams() : pU), vU.clientSidePartyStateManager.isInParty() && (vU.clientSidePartyStateManager.isThisClientLeader() ? dU.partyCode = vU.clientSidePa … [truncated]
+             retries: cU ? 0 : 3,
+             minTimeout: 2e3
+           })
+         }
+         async getGame(UU, pU) {
+           let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+           const EU = this.gameCacheGeneration,
+             cU = performance.now(),
+             XU = await this.makeSocialApiRequest("/social/get-game", UU, {
+               schematicId: pU
+             }, void 0, aU ? void 0 : "getGame").catch(this.markTakenDownOnRefusal);
+ ... (30 more added lines; see GitHub link above)
```

#### 490. `bundles/bloxd.io/main.js` (Changed code · before: `L14090-L14102` → after: `L40657-L40672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R40657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L40657-L40672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L40657-L40672) · [Before (L14090-L14102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14090-L14102)

```diff
-             type: "Adventure",
-             title: "Skyblock",
-             description: "game:skyblockDescription",
-             smallPicture: "skyblock_thumbnail_small",
-             largePicture: "skyblock_thumbnail_large",
-             canCreateCustomLobbies: !1,
-             thumbnailUseLongRatio: !1,
-             useRejoinLastLobbyButton: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: aD(505).g
-             }],
-             additionalMetaTags: []
+             noUpdateTTL: !0
+           };
+           this.socialApiRequestCache.getGame.set(this.hashSocialApiRequest("/social/get-game", {
+             schematicId: UU.schematicId
+           }), UU, cU), UU.urlId && this.socialApiRequestCache.getGame.set(this.hashSocialApiRequest("/social/get-game", {
+             urlId: UU.urlId
+           }), UU, cU)
+         }
+         async getGamesByAnalyticsIds(UU, pU) {
+           for (const cU of pU) this.pendingGameAnalyticsIds.add(cU);
+           null === this.pendingGamesByAnalyticsIdsRequest && (this.pendingGamesByAnalyticsIdsRequest = this.sendBatchedGamesByAnalyticsIdsRequest(UU));
+           const aU = await this.pendingGamesByAnalyticsIdsRequest,
+             EU = {};
+           for (const cU of pU) {
+             const UU = aU[cU];
+             void 0 !== UU && (EU[cU] = UU)
```

#### 491. `bundles/bloxd.io/main.js` (Changed code · before: `L14104-L14114` → after: `L40674-L40695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R40674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L40674-L40695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L40674-L40695) · [Before (L14104-L14114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14104-L14114)

```diff
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => cD,
-             g: () => mD
-           });
-           const cD = new Date("2026-10-16T14:00:00Z"),
-             mD = new Date("2026-11-02T14:00:00Z");
-           new Date("2026-11-06T15:00:00Z")
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => cD
+           return EU
+         }
+         async sendBatchedGamesByAnalyticsIdsRequest(UU) {
+           await new Promise((UU => {
+             setTimeout(UU, 50)
+           }));
+           const pU = Array.from(this.pendingGameAnalyticsIds).sort();
+           this.pendingGameAnalyticsIds.clear(), this.pendingGamesByAnalyticsIdsRequest = null;
+           const aU = [];
+           for (let EU = 0; EU < pU.length; EU += sU.ac) {
+             const cU = pU.slice(EU, EU + sU.ac);
+             aU.push(this.makeSocialApiRequest("/social/get-games-by-analytics-ids", UU, {
+               gameAnalyticsIds: cU
+             }, void 0, "getGamesByAnalyticsIds"))
+           }
+           return Object.assign({}, ...await Promise.all(aU))
+ ... (6 more added lines; see GitHub link above)
```

#### 492. `bundles/bloxd.io/main.js` (Changed code · before: `L14116-L14146` → after: `L40697-L40709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R40697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L40697-L40709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L40697-L40709) · [Before (L14116-L14146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14116-L14146)

```diff
-           const cD = {
-             type: "Arena",
-             title: "game:skyWars",
-             description: "game:skyWarsDescription",
-             smallPicture: "bloxd_skywars_thumbnail_small",
-             largePicture: "bloxd_skywars_thumbnail_large",
-             videoPreview: "bloxd_skywars_preview_video",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "newMap",
-               dateAdded: new Date("2026-02-04T12:00:00Z")
-             }, {
-               type: "updated",
-               dateAdded: new Date("2025-10-21T12:30:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (15 more removed lines; see GitHub link above)
+           return this.forgetGame(pU.schematicId), cU
+         }
+         forgetGame(UU) {
+           this.gameCacheGeneration++, this.dropCachedGame(UU)
+         }
+         dropCachedGame(UU) {
+           const pU = this.hashSocialApiRequest("/social/get-game", {
+               schematicId: UU
+             }),
+             aU = this.socialApiRequestCache.getGame.get(pU),
+             EU = new Set((0, KU.d)(UU));
+           null !== aU && void 0 !== aU && aU.urlId && EU.add(aU.urlId), this.invalidateCachedRequest("getGame", "/social/get-game", {
+             schematicId: UU
```

#### 493. `bundles/bloxd.io/main.js` (Changed code · before: `L14148-L14163` → after: `L40711-L40712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R40711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L40711-L40712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L40711-L40712) · [Before (L14148-L14163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14148-L14163)

```diff
-           const cD = {
-             type: "Building",
-             title: "game:plots",
-             description: "game:plotsDescription",
-             smallPicture: "bloxd_plots_thumbnail_small_1",
-             largePicture: "bloxd_plots_thumbnail_large_1",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !0,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19",
-             shaderPackPolicy: "allow"
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => cD
+           for (const XU of EU) this.invalidateCachedRequest("getGame", "/social/get-game", {
+             urlId: XU
```

#### 494. `bundles/bloxd.io/main.js` (Changed code · before: `L14165-L14178` → after: `L40714-L41320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R40714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L40714-L41320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L40714-L41320) · [Before (L14165-L14178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14165-L14178)

```diff
-           const cD = {
-             type: "Arena",
-             title: "game:pirates",
-             description: "game:piratesDescription",
-             smallPicture: "bloxd_pirates_thumbnail_small_2",
-             largePicture: "bloxd_pirates_thumbnail_large_2",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "newMap",
-               dateAdded: new Date("2026-07-01T09:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+           const cU = this.hashSocialApiRequest("/social/get-game", {}).slice(0, -2);
+           for (const XU of this.inFlightCachedRequests.keys()) XU.startsWith(cU) && this.inFlightCachedRequests.delete(XU)
+         }
+         async getPublishedGamePreviews(UU, pU) {
+           const aU = await this.makeSocialApiRequest("/social/get-published-game-previews", UU, pU, void 0, "getPublishedGamePreviews");
+           return {
+             ...aU,
+             results: this.withoutTakenDownGames(aU.results)
+           }
+         }
+         async getTopPublishedGamePreviews(UU, pU, aU, EU, cU) {
+           const XU = await this.makeSocialApiRequest("/social/get-top-published-game-previews", UU, {
+             schematicIdsToExclude: pU,
+             firstPartyGameNames: aU,
+             gamesPerRow: EU,
+             listedCustomGamePlaces: cU,
+ ... (591 more added lines; see GitHub link above)
```

#### 495. `bundles/bloxd.io/main.js` (Changed code · before: `L14180-L14220` → after: `L41322-L41585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R41322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L41322-L41585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L41322-L41585) · [Before (L14180-L14220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14180-L14220)

```diff
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => cD
-           });
-           const cD = {
-             type: "Arena",
-             title: "game:rocketSpleef",
-             description: "Fire rockets and be the last one standing",
-             smallPicture: "bloxd_rocketspleef_thumbnail_small_1",
-             largePicture: "bloxd_rocketspleef_thumbnail_large_1",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             customLobbyCustomSchematicLimit: 10,
-             firebaseConfig: {
- ... (25 more removed lines; see GitHub link above)
+         })
+       }));
+ 
+       function lU(UU) {
+         let {
+           to: pU,
+           replace: aU = !1
+         } = UU;
+         return (0, rU.jsx)(EU.c, {
+           to: IU(pU),
+           replace: aU
+         })
+       }
+ 
+       function RU() {
+         TU(PU())
+ ... (248 more added lines; see GitHub link above)
```

#### 496. `bundles/bloxd.io/main.js` (Changed code · before: `L14222-L14238` → after: `L41587-L41627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R41587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L41587-L41627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L41587-L41627) · [Before (L14222-L14238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14222-L14238)

```diff
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => cD
-           });
-           const cD = {
-             type: "Lucky Block",
-             title: "game:luckyBattlegrounds",
-             description: "game:luckyBattlegroundsDescription",
-             smallPicture: "bloxd_luckybattlegrounds_thumbnail_small_2",
-             largePicture: "bloxd_luckybattlegrounds_thumbnail_large_2",
-             videoPreview: "bloxd_luckybattlegrounds_preview_video",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "luckyblockbattle",
-             additionalMetaTags: [],
- ... (1 more removed lines; see GitHub link above)
+           let rU = (0, cU.q)(MU, {
+               relative: sU
+             }),
+             fU = TU(MU, {
+               replace: DU,
+               state: vU,
+               target: nU,
+               preventScrollReset: KU,
+               relative: sU
+             });
+           return EU.createElement("a", dU({}, bU, {
+             href: aU || rU,
+             onClick: CU || hU ? XU : function(UU) {
+               XU && XU(UU), UU.defaultPrevented || fU(UU)
+             },
+             ref: pU,
+ ... (25 more added lines; see GitHub link above)
```

#### 497. `bundles/bloxd.io/main.js` (Changed code · before: `L14240-L14242` → after: `L41629-L41831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R41629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L41629-L41831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L41629-L41831) · [Before (L14240-L14242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14240-L14242)

```diff
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => cD
+         }), [AU, vU, nU, dU, HU, aU, UU, sU, DU])
+       }
+ 
+       function fU(UU) {
+         let pU = EU.useRef(DU(UU)),
+           aU = EU.useRef(!1),
+           XU = (0, cU.u)(),
+           dU = EU.useMemo((() => vU(XU.search, aU.current ? null : pU.current)), [XU.search]),
+           HU = (0, cU.v)(),
+           sU = EU.useCallback(((UU, pU) => {
+             const EU = DU("function" === typeof UU ? UU(dU) : UU);
+             aU.current = !0, HU("?" + EU, pU)
+           }), [HU, dU]);
+         return [dU, sU]
+       }(function(UU) {
+         UU.UseScrollRestoration = "useScrollRestoration", UU.UseSubmitImpl = "useSubmitImpl", UU.UseFetcher = "useFetcher"
+ ... (187 more added lines; see GitHub link above)
```

#### 498. `bundles/bloxd.io/main.js` (Changed code · before: `L14244-L14266` → after: `L41833-L42336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R41833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L41833-L42336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L41833-L42336) · [Before (L14244-L14266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14244-L14266)

```diff
-           const cD = {
-             type: "Minigames",
-             title: "game:doodleCube",
-             description: "game:doodleCubeDescription",
-             smallPicture: "bloxd_doodle_thumbnail_small",
-             largePicture: "bloxd_doodle_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             listedVariations: ["doodle_solo", "doodle_duo"],
-             variationThumbnailUseBigRatio: !0,
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-               projectId: "bloxd-ee1aa",
-               storageBucket: "bloxd-ee1aa.appspot.com",
- ... (7 more removed lines; see GitHub link above)
+         let qU = uU(TU && TU.map((UU => Object.assign({}, UU, {
+           params: Object.assign({}, hU, UU.params),
+           pathname: (0, cU.v)([DU, aU.encodeLocation ? aU.encodeLocation(UU.pathname).pathname : UU.pathname]),
+           pathnameBase: "/" === UU.pathnameBase ? DU : (0, cU.v)([DU, aU.encodeLocation ? aU.encodeLocation(UU.pathnameBase).pathname : UU.pathnameBase])
+         }))), HU, EU || void 0);
+         return pU && qU ? XU.createElement(bU.Provider, {
+           value: {
+             location: dU({
+               pathname: "/",
+               search: "",
+               hash: "",
+               state: null,
+               key: "default"
+             }, vU),
+             navigationType: cU.f.Pop
+           }
+ ... (488 more added lines; see GitHub link above)
```

#### 499. `bundles/bloxd.io/main.js` (Changed code · before: `L14268-L14359` → after: `L42338-L42607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R42338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L42338-L42607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L42338-L42607) · [Before (L14268-L14359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14268-L14359)

```diff
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => cD
-           });
-           const cD = {
-             type: "Roleplay",
-             title: "game:greenville",
-             description: "game:greenvilleDescription",
-             smallPicture: "bloxd_greenville_thumbnail_small_1",
-             largePicture: "bloxd_greenville_thumbnail_large_1",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-11-27T16:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (76 more removed lines; see GitHub link above)
+           return EU({}, UU, {
+             id: dU,
+             children: UU.children ? KU(UU.children, XU, aU) : void 0
+           })
+         }))
+       }
+ 
+       function VU(UU, pU, aU) {
+         void 0 === aU && (aU = "/");
+         let EU = YU(("string" === typeof pU ? vU(pU) : pU).pathname || "/", aU);
+         if (null == EU) return null;
+         let cU = bU(UU);
+         rU(cU);
+         let XU = null;
+         for (let dU = 0; null == XU && dU < cU.length; ++dU) XU = ZU(cU[dU], BU(EU));
+         return XU
+ ... (254 more added lines; see GitHub link above)
```

#### 500. `bundles/bloxd.io/main.js` (Changed code · before: `L14361-L14389` → after: `L42609-L42777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R42609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L42609-L42777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L42609-L42777) · [Before (L14361-L14389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14361-L14389)

```diff
-         }, , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => cD,
-             h: () => mD
-           });
-           const cD = 40,
-             mD = {
-               type: "Survival",
-               title: "game:sandbox",
-               description: "",
-               smallPicture: "bloxd_peaceful_thumbnail_small",
-               thumbnailUseLongRatio: !1,
-               badges: [],
-               useRejoinLastLobbyButton: !0,
-               additionalMetaTags: [],
-               variationThumbnailUseBigRatio: !0,
- ... (13 more removed lines; see GitHub link above)
+           return pU
+         }
+         get done() {
+           return 0 === this.pendingKeysSet.size
+         }
+         get unwrappedData() {
+           return HU(null !== this.data && this.done, "Can only unwrap data on initialized and settled deferreds"), Object.entries(this.data).reduce(((UU, pU) => {
+             let [aU, EU] = pU;
+             return Object.assign(UU, {
+               [aU]: gU(EU)
+             })
+           }), {})
+         }
+         get pendingKeys() {
+           return Array.from(this.pendingKeysSet)
+         }
+ ... (153 more added lines; see GitHub link above)
```

#### 501. `bundles/bloxd.io/main.js` (Changed code · before: `L14391-L14405` → after: `L42779-L42795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R42779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L42779-L42795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L42779-L42795) · [Before (L14391-L14405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14391-L14405)

```diff
-           const cD = {
-             type: "Minigames",
-             title: "game:infection",
-             description: "game:infectionDescription",
-             smallPicture: "bloxd_infection_thumbnail_small",
-             largePicture: "bloxd_infection_thumbnail_large",
-             videoPreview: "bloxd_infection_preview_video",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "newMap",
-               dateAdded: new Date("2026-12-16T15:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+           var sU, hU;
+           CU = new AbortController;
+           let DU, vU, AU = Tp(UU.history, cU, CU.signal, XU && XU.submission);
+           if (XU && XU.pendingError) vU = {
+             [Rp(HU).route.id]: XU.pendingError
+           };
+           else if (XU && XU.submission && Lp(XU.submission.formMethod)) {
+             let UU = await jU(AU, cU, XU.submission, HU, {
+               replace: XU.replace
+             });
+             if (UU.shortCircuited) return;
+             DU = UU.pendingActionData, vU = UU.pendingActionError, dU = EU({
+               state: "loading",
+               location: cU
+             }, XU.submission), AU = new Request(AU.url, {
+               signal: AU.signal
+ ... (1 more added lines; see GitHub link above)
```

#### 502. `bundles/bloxd.io/main.js` (Changed code · before: `L14407-L14409` → after: `L42797-L42817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R42797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L42797-L42817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L42797-L42817) · [Before (L14407-L14409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14407-L14409)

```diff
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => cD
+           let {
+             shortCircuited: nU,
+             loaderData: MU,
+             errors: KU
+           } = await eU(AU, cU, HU, dU, XU && XU.submission, XU && XU.replace, DU, vU);
+           nU || (CU = null, SU(cU, EU({
+             matches: HU
+           }, DU ? {
+             actionData: DU
+           } : {}, {
+             loaderData: MU,
+             errors: KU
+           })))
+         }
+         async function jU(UU, pU, aU, XU, dU) {
+           let HU;
+ ... (5 more added lines; see GitHub link above)
```

#### 503. `bundles/bloxd.io/main.js` (Changed code · before: `L14411-L14421` → after: `L42819-L42848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R42819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L42819-L42848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L42819-L42848) · [Before (L14411-L14421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14411-L14421)

```diff
-           const cD = {
-             type: "Shooting",
-             title: "game:paintball",
-             description: "Paint the town red... or whatever colour you'd like!",
-             smallPicture: "bloxd_painball_thumbnail_small_1",
-             largePicture: "bloxd_painball_thumbnail_large_1",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+           let sU = ep(XU, pU);
+           if (sU.route.action) {
+             if (HU = await rp("action", UU, sU, XU, bU.basename), UU.signal.aborted) return {
+               shortCircuited: !0
+             }
+           } else HU = {
+             type: nU.error,
+             error: Pp(405, {
+               method: UU.method,
+               pathname: pU.pathname,
+               routeId: sU.route.id
+             })
+           };
+           if (Bp(HU)) {
+             let UU;
+             return UU = dU && null != dU.replace ? dU.replace : HU.location === TU.location.pathname + TU.location.search, await yU(TU, HU, {
+ ... (14 more added lines; see GitHub link above)
```

#### 504. `bundles/bloxd.io/main.js` (Changed code · before: `L14423-L14425` → after: `L42850-L42851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R42850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L42850-L42851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L42850-L42851) · [Before (L14423-L14425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14423-L14425)

```diff
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => cD
+           if (xp(HU)) throw Pp(400, {
+             type: "defer-action"
```

#### 505. `bundles/bloxd.io/main.js` (Changed code · before: `L14427-L14449` → after: `L42853-L42954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R42853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L42853-L42954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L42853-L42954) · [Before (L14427-L14449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14427-L14449)

```diff
-           const cD = {
-             type: "Minigames",
-             title: "Natural Disaster",
-             description: "Be the last player standing in the apocalypse!",
-             largePicture: "bloxd_naturaldisasters_thumbnail_large",
-             smallPicture: "bloxd_naturaldisasters_thumbnail_small",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2025-09-12T09:00:00Z")
-             }, {
-               type: "newMap",
-               dateAdded: new Date("2025-09-12T09:00:00Z")
-             }],
-             countdownInformation: {
-               type: "releaseCountdown",
- ... (7 more removed lines; see GitHub link above)
+           return {
+             pendingActionData: {
+               [sU.route.id]: HU.data
+             }
+           }
+         }
+         async function eU(pU, aU, cU, XU, dU, HU, sU, hU) {
+           let DU = XU;
+           if (!DU) {
+             DU = EU({
+               state: "loading",
+               location: aU,
+               formMethod: void 0,
+               formAction: void 0,
+               formEncType: void 0,
+               formData: void 0
+ ... (86 more added lines; see GitHub link above)
```

#### 506. `bundles/bloxd.io/main.js` (Changed code · before: `L14451-L14453` → after: `L42956-L42964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R42956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L42956-L42964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L42956-L42964) · [Before (L14451-L14453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14451-L14453)

```diff
-         }, , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => cD
+           let DU = TU.fetchers.get(aU),
+             vU = EU({
+               state: "submitting"
+             }, hU, {
+               data: DU && DU.data,
+               " _hasFetcherDoneAnything ": !0
+             });
+           TU.fetchers.set(aU, vU), GU({
+             fetchers: new Map(TU.fetchers)
```

#### 507. `bundles/bloxd.io/main.js` (Changed code · before: `L14455-L14467` → after: `L42966-L42983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R42966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L42966-L42983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L42966-L42983) · [Before (L14455-L14467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14455-L14467)

```diff
-           const cD = {
-             type: "Horror",
-             title: "game:ninetyNineNightsEscapeTheForest",
-             description: "game:ninetyNineNightsDescription",
-             smallPicture: "bloxd_99_nights_thumbnail_small_v4",
-             largePicture: "bloxd_99_nights_thumbnail_large_v4",
-             videoPreview: "bloxd_99_nights_preview_video_2",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "escape-the-forest",
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+           let AU = new AbortController,
+             nU = Tp(UU.history, XU, AU.signal, hU);
+           PU.set(aU, AU);
+           let MU = await rp("action", nU, dU, sU, bU.basename);
+           if (nU.signal.aborted) return void(PU.get(aU) === AU && PU.delete(aU));
+           if (Bp(MU)) {
+             PU.delete(aU), zU.add(aU);
+             let UU = EU({
+               state: "loading"
+             }, hU, {
+               data: void 0,
+               " _hasFetcherDoneAnything ": !0
+             });
+             return TU.fetchers.set(aU, UU), GU({
+               fetchers: new Map(TU.fetchers)
+             }), yU(TU, MU, {
+ ... (2 more added lines; see GitHub link above)
```

#### 508. `bundles/bloxd.io/main.js` (Changed code · before: `L14469-L14471` → after: `L42985-L42987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R42985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L42985-L42987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L42985-L42987) · [Before (L14469-L14471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14469-L14471)

```diff
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => cD
+           if (zp(MU)) return void gU(aU, cU, MU.error);
+           if (xp(MU)) throw Pp(400, {
+             type: "defer-action"
```

#### 509. `bundles/bloxd.io/main.js` (Changed code · before: `L14473-L14801` → after: `L42989-L42999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R42989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L42989-L42999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L42989-L42999) · [Before (L14473-L14801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14473-L14801)

```diff
-           const cD = {
-             type: "PvE",
-             title: "Last Stand",
-             description: "Hold out for as long as possible against endless waves!",
-             smallPicture: "LastStandThumbnail1",
-             largePicture: "LastStandThumbnailLarge1",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2025-07-29T11:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
- ... (313 more removed lines; see GitHub link above)
+           let KU = TU.navigation.location || TU.location,
+             rU = Tp(UU.history, KU, AU.signal),
+             WU = "idle" !== TU.navigation.state ? VU(pU, TU.navigation.location, UU.basename) : TU.matches;
+           HU(WU, "Didn't find any matches after fetcher action");
+           let qU = ++IU;
+           xU.set(aU, qU);
+           let YU = EU({
+             state: "loading",
+             data: MU.data
+           }, hU, {
+             " _hasFetcherDoneAnything ": !0
```

#### 510. `bundles/bloxd.io/main.js` (Changed code · before: `L14803-L14818` → after: `L43001-L43019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43001-L43019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43001-L43019) · [Before (L14803-L14818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14803-L14818)

```diff
-           const cD = {
-             type: "Arena",
-             title: "PvP Civilisation",
-             description: "Climb the tier ladder by killing other players, become a PVP Pro and challenge the PVP God!",
-             smallPicture: "bloxd_pvp_civ_thumbnail_small",
-             largePicture: "bloxd_pvp_civ_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "pvp-civilization",
-             additionalMetaTags: [],
-             canCreateCustomLobbies: !1
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => cD
+           TU.fetchers.set(aU, YU);
+           let [NU, LU] = Kp(UU.history, TU, WU, hU, KU, lU, RU, FU, {
+             [dU.route.id]: MU.data
+           }, void 0, BU);
+           LU.filter((UU => UU.key !== aU)).forEach((UU => {
+             let pU = UU.key,
+               aU = TU.fetchers.get(pU),
+               EU = {
+                 state: "loading",
+                 data: aU && aU.data,
+                 formMethod: void 0,
+                 formAction: void 0,
+                 formEncType: void 0,
+                 formData: void 0,
+                 " _hasFetcherDoneAnything ": !0
+               };
+ ... (3 more added lines; see GitHub link above)
```

#### 511. `bundles/bloxd.io/main.js` (Changed code · before: `L14820-L14833` → after: `L43021-L43069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43021-L43069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43021-L43069) · [Before (L14820-L14833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14820-L14833)

```diff
-           const cD = {
-             type: "Simulator",
-             title: "Eat To Grow",
-             description: "Eat blocks and players to become the biggest in the lobby!",
-             smallPicture: "eat_to_grow_thumbnail_small",
-             largePicture: "eat_to_grow_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: []
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => cD
+           let {
+             results: iU,
+             loaderResults: jU,
+             fetcherResults: eU
+           } = await kU(TU.matches, WU, NU, LU, rU);
+           if (AU.signal.aborted) return;
+           xU.delete(aU), PU.delete(aU), LU.forEach((UU => PU.delete(UU.key)));
+           let QU = Ip(iU);
+           if (QU) return yU(TU, QU);
+           let {
+             loaderData: tU,
+             errors: JU
+           } = qp(TU, TU.matches, NU, jU, void 0, LU, eU, uU), mU = {
+             state: "idle",
+             data: MU.data,
+             formMethod: void 0,
+ ... (33 more added lines; see GitHub link above)
```

#### 512. `bundles/bloxd.io/main.js` (Changed code · before: `L14835-L14845` → after: `L43071-L43084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43071-L43084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43071-L43084) · [Before (L14835-L14845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14835-L14845)

```diff
-           const cD = {
-             type: "Horror",
-             title: "Backrooms",
-             description: "Delve into the endless yellow halls together and see how far you can get! You are not alone.",
-             smallPicture: "bloxd_backrooms_thumbnail_small",
-             largePicture: "bloxd_backrooms_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "backrooms",
-             additionalMetaTags: []
+           let vU = new AbortController,
+             AU = Tp(UU.history, cU, vU.signal);
+           PU.set(pU, vU);
+           let nU = await rp("loader", AU, XU, dU, bU.basename);
+           if (xp(nU) && (nU = await Sp(nU, AU.signal, !0) || nU), PU.get(pU) === vU && PU.delete(pU), AU.signal.aborted) return;
+           if (Bp(nU)) return void await yU(TU, nU);
+           if (zp(nU)) {
+             let UU = Rp(TU.matches, aU);
+             return TU.fetchers.delete(pU), void GU({
+               fetchers: new Map(TU.fetchers),
+               errors: {
+                 [UU.route.id]: nU.error
+               }
+             })
```

#### 513. `bundles/bloxd.io/main.js` (Changed code · before: `L14847-L14886` → after: `L43086-L43118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43086-L43118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43086-L43118) · [Before (L14847-L14886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14847-L14886)

```diff
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => TD
-           });
-           var cD = aD(140),
-             mD = aD(130),
-             kD = aD(711);
-           const TD = {
-             localGameName: null,
-             devOnlyGameNames: ["testGym", "schematicTester"],
-             allowDuplicateIds: !1,
-             useLocalDatabase: !1,
-             useBillingSandbox: !1,
-             useBillingTestProjects: !1,
-             useFakeAppStores: !1,
-             greenlightChecksEnabled: !0,
- ... (24 more removed lines; see GitHub link above)
+           HU(!xp(nU), "Unhandled fetcher deferred data");
+           let MU = {
+             state: "idle",
+             data: nU.data,
+             formMethod: void 0,
+             formAction: void 0,
+             formEncType: void 0,
+             formData: void 0,
+             " _hasFetcherDoneAnything ": !0
+           };
+           TU.fetchers.set(pU, MU), GU({
+             fetchers: new Map(TU.fetchers)
+           })
+         }
+         async function yU(pU, aU, XU) {
+           var dU;
+ ... (17 more added lines; see GitHub link above)
```

#### 514. `bundles/bloxd.io/main.js` (Changed code · before: `L14888-L14984` → after: `L43120-L43162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43120-L43162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43120-L43162) · [Before (L14888-L14984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14888-L14984)

```diff
-               const DD = aD(713);
-               for (const ED of DD.keys()) return DD(ED).localConfigValues
-             }
-           }()), {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
-             WDS_SOCKET_PATH: void 0,
-             WDS_SOCKET_PORT: void 0,
-             FAST_REFRESH: !0,
-             REACT_APP_DEV_URLS: "false"
-           }.REACT_APP_BLOXD_LOCAL_DOMAIN && (TD.localDomain = {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
-             WDS_SOCKET_PATH: void 0,
- ... (81 more removed lines; see GitHub link above)
+               formMethod: MU,
+               formAction: KU,
+               formEncType: VU,
+               formData: bU
+             } = pU.navigation;
+           !sU && MU && KU && bU && VU && (sU = {
+             formMethod: MU,
+             formAction: KU,
+             formEncType: VU,
+             formData: bU
+           }), cp.has(aU.status) && sU && Lp(sU.formMethod) ? await iU(nU, AU, {
+             submission: EU({}, sU, {
+               formAction: aU.location
+             }),
+             preventScrollReset: WU
+           }) : await iU(nU, AU, {
+ ... (27 more added lines; see GitHub link above)
```

#### 515. `bundles/bloxd.io/main.js` (Changed code · before: `L14986-L14997` → after: `L43164-L43273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43164-L43273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43164-L43273) · [Before (L14986-L14997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14986-L14997)

```diff
-           function AD(DD) {
-             if ("string" === typeof DD) {
-               DD = (DD = (DD = DD.replace(/\|/g, "")).replace(/ /g, "")).replace(/\u2800/g, "");
-               const mD = (0, TD.hd)(DD);
-               if (null !== mD) {
-                 var ED, aD, cD;
-                 "-" === DD.charAt(0) && (DD = DD.substring(1));
-                 const kD = (null !== (ED = null === (aD = DD.match(/^0+\d/)) || void 0 === aD || null === (cD = aD[0]) || void 0 === cD ? void 0 : cD.length) && void 0 !== ED ? ED : 1) - 1;
-                 DD = `${"0".repeat(kD)}${mD}`
-               }
-               return DD.toLowerCase()
-             }
+         function gU(UU, pU, aU) {
+           let EU = Rp(TU.matches, pU);
+           mU(UU), GU({
+             errors: {
+               [EU.route.id]: aU
+             },
+             fetchers: new Map(TU.fetchers)
+           })
+         }
+ 
+         function mU(UU) {
+           PU.has(UU) && wU(UU), BU.delete(UU), xU.delete(UU), zU.delete(UU), TU.fetchers.delete(UU)
+         }
+ 
+         function wU(UU) {
+           let pU = PU.get(UU);
+ ... (94 more added lines; see GitHub link above)
```

#### 516. `bundles/bloxd.io/main.js` (Changed code · before: `L14999-L15012` → after: `L43275-L43276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43275-L43276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43275-L43276) · [Before (L14999-L15012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L14999-L15012)

```diff
-           }
- 
-           function PD(DD) {
-             const ED = [],
-               aD = DD.baseOptions.name;
-             var cD;
-             "string" === typeof aD && (!eD(aD) || "" === aD.trim() || AD(aD) !== aD || bD(aD) || (cD = aD, WD.has(AD(cD)))) && ED.push("Lobby name is not valid");
-             const mD = DD.baseOptions.gameNameWithVariation;
-             var TD;
-             if (ND(mD) || ED.push("Game name is not valid"), (0, kD.d)(mD) || ED.push("This game does not support creating custom lobbies"), DD.listedOptions.emojis && (TD = DD.listedOptions.emojis, /^[\p{Emoji}]{1,3}$/u.test(TD) || ED.push("You can only choose up to 3 emojis")), … [truncated]
-               const aD = DD.worldOptions.voidDeathHeight,
-                 cD = DD.worldOptions.worldBorder;
-               DD.worldOptions.voidDeathHeight && (aD < ID.G || aD > ID.E) && ED.push(`Void Death Height must be between ${ID.G} and ${ID.E}`), DD.worldOptions.worldBorder && (cD < ID.I || cD > ID.F) && ED.push(`World Border must be between ${ID.I} and ${ID.F}`), DD.worldOptions.w … [truncated]
-             }
+           },
+           get routes() {
```

#### 517. `bundles/bloxd.io/main.js` (Changed code · before: `L15014-L15026` → after: `L43278-L43321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43278-L43321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43278-L43321) · [Before (L15014-L15026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15014-L15026)

```diff
-           }
- 
-           function ND(DD) {
-             return DD !== cD.n && (void 0 !== (0, CD.b)(kD.c, DD) || (0, vD.k)(DD))
-           }
- 
-           function GD(DD) {
-             let ED;
-             try {
-               const aD = /^[a-z]+:\/\//i.test(DD) ? DD : `https://${DD}`;
-               ED = new URL(aD).hostname
-             } catch {
-               return null
+           },
+           initialize: function() {
+             return aU = UU.history.listen((pU => {
+               let {
+                 action: aU,
+                 location: EU,
+                 delta: cU
+               } = pU;
+               if (LU) return void(LU = !1);
+               NU(0 === YU.size || null != cU, "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushStat … [truncated]
+               let XU = vp({
+                 currentLocation: TU.location,
+                 nextLocation: EU,
+                 historyAction: aU
+               });
+               return XU && null != cU ? (LU = !0, UU.history.go(-1 * cU), void Ep(XU, {
+ ... (28 more added lines; see GitHub link above)
```

#### 518. `bundles/bloxd.io/main.js` (Changed code · before: `L15028-L15037` → after: `L43323-L43324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43323-L43324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43323-L43324) · [Before (L15028-L15037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15028-L15037)

```diff
-             const aD = ED.split(".");
-             if (3 !== aD.length) return null;
-             const [cD, mD, kD] = aD;
-             if (!/^[A-Za-z0-9-]+$/.test(cD)) return null;
-             const TD = Object.values(yD.e).find((DD => DD === `${mD}.${kD}`));
-             return void 0 === TD ? null : {
-               subDomain: cD,
-               domain: mD,
-               topLevelDomain: kD,
-               bloxdDomain: TD
+             return () => {
+               dU = null, DU = null, sU = null
```

#### 519. `bundles/bloxd.io/main.js` (Changed code · before: `L15039-L15058` → after: `L43326-L43364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43326-L43364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43326-L43364) · [Before (L15039-L15058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15039-L15058)

```diff
-           }
-           const tD = 3,
-             KD = 20,
-             HD = 100;
- 
-           function QD(DD, ED) {
-             return DD.length < tD ? {
-               translationKey: "worldBuilder:nameTooShort",
-               params: {
-                 min: String(tD)
-               }
-             } : DD.length > KD ? {
-               translationKey: "worldBuilder:nameTooLong",
-               params: {
-                 max: String(KD)
-               }
- ... (4 more removed lines; see GitHub link above)
+           },
+           navigate: async function pU(aU, XU) {
+             if ("number" === typeof aU) return void UU.history.go(aU);
+             let {
+               path: dU,
+               submission: HU,
+               error: sU
+             } = np(aU, XU), DU = TU.location, vU = hU(TU.location, dU, XU && XU.state);
+             vU = EU({}, vU, UU.history.encodeLocation(vU));
+             let AU = XU && null != XU.replace ? XU.replace : void 0,
+               nU = cU.Push;
+             !0 === AU ? nU = cU.Replace : !1 === AU || null != HU && Lp(HU.formMethod) && HU.formAction === TU.location.pathname + TU.location.search && (nU = cU.Replace);
+             let MU = XU && "preventScrollReset" in XU ? !0 === XU.preventScrollReset : void 0,
+               KU = vp({
+                 currentLocation: DU,
+                 nextLocation: vU,
+ ... (23 more added lines; see GitHub link above)
```

#### 520. `bundles/bloxd.io/main.js` (Changed code · before: `L15060-L15076` → after: `L43366-L43542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43366-L43542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43366-L43542) · [Before (L15060-L15076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15060-L15076)

```diff
-             } : null
-           }
-           const rD = new Set(["null", "boolean", "int", "long", "float", "double", "bytes", "string"]);
- 
-           function qD(DD, ED) {
-             function aD(ED) {
-               if (ED) {
-                 if (Array.isArray(ED))
-                   for (const DD of ED) aD(DD);
-                 if (ED.name && !rD.has(ED.type) && DD.add(ED.name), ED.type)
-                   if ("object" === typeof ED.type) aD(ED.type);
-                   else {
-                     if ("string" !== typeof ED.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof ED.type}. schema.type: ${ED.type}`);
-                     if ("record" === ED.type && ED.fields)
-                       for (const cD of ED.fields) cD.name && DD.add(cD.name), cD.type && aD(cD);
-                     "array" === ED.type && ED.items && aD(ED.items), "map" === ED.type && ED.values && aD(ED.values)
- ... (1 more removed lines; see GitHub link above)
+             })
+           },
+           fetch: function(aU, EU, cU, XU) {
+             if (Dp) throw new Error("router.fetch() was called during the server render, but it shouldn't be. You are likely calling a useFetcher() method in the body of your component. Try moving it to a useEffect or a callback.");
+             PU.has(aU) && wU(aU);
+             let dU = VU(pU, cU, UU.basename);
+             if (!dU) return void gU(aU, EU, Pp(404, {
+               pathname: cU
+             }));
+             let {
+               path: HU,
+               submission: sU
+             } = np(cU, XU, !0), hU = ep(dU, HU);
+             WU = !0 === (XU && XU.preventScrollReset), sU && Lp(sU.formMethod) ? tU(aU, EU, HU, hU, dU, sU) : (BU.set(aU, {
+               routeId: EU,
+               path: HU,
+ ... (161 more added lines; see GitHub link above)
```

#### 521. `bundles/bloxd.io/main.js` (Changed code · before: `L15078-L15140` → after: `L43544-L43548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43544-L43548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43544-L43548) · [Before (L15078-L15140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15078-L15140)

```diff
-             }
-             for (const cD of Object.values(ED)) aD(cD)
-           }
- 
-           function BD(DD) {
-             return DD.replace(/\u2591/g, "")
-           }
- 
-           function JD(DD, ED) {
-             let aD = ED;
-             for (const cD of DD) aD = Math.max(aD, cD);
-             return aD
-           }
- 
-           function RD(DD) {
-             return ArrayBuffer.isView(DD) && !(DD instanceof DataView)
- ... (47 more removed lines; see GitHub link above)
+             } else {
+               let XU = jU(UU, iU(EU.slice(0, EU.indexOf(aU) + 1)).map((UU => UU.pathnameBase)), new URL(pU.url).pathname);
+               if (HU(DU(XU), "Unable to resolve redirect location: " + UU), cU) {
+                 let UU = XU.pathname;
+                 XU.pathname = "/" === UU ? cU : eU([cU, UU])
```

#### 522. `bundles/bloxd.io/main.js` (Changed code · before: `L15142-L15213` → after: `L43550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43550) · [Before (L15142-L15213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15142-L15213)

```diff
-             }]
-           }
- 
-           function aE(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-             return DD > 999999 ? `${(DD/1e6).toFixed(ED)}m` : DD > 999 ? `${(DD/1e3).toFixed(ED)}k` : DD.toString()
-           }
-           DE(xD = {}, iD = ["gx.z;Zc+kXj=3`gd@$XpPTXj,/;RKLbk~xK", "kEWdp{1@ntwh~Lpv0ywpq", "Rl*Xp9*iD", "5k;*5L,O0P{a$K`}FlmllQjMqPxgzZ{dUx*pY$.", "3$a**lDsR", "mKXdmUPF", "Zv:*,Qxjalu/$;7L=lo*L9MOQNopW),6;``jV", "1+tA2Q4Ppg", 'Wbw[rrS@"Bv>y|N3PX}RZTd"F_*3gHOhi]eN!~<<<_U', 'N@Y1 … [truncated]
-             DE(DD[gD[12]] = gD[1], DD[gD[14]] = [function() {
-               return globalThis
-             }, function() {
-               return global
-             }, function() {
-               return window
-             }, function() {
-               return new Function("return this")()
- ... (56 more removed lines; see GitHub link above)
+               UU = DU(XU)
```

#### 523. `bundles/bloxd.io/main.js` (Changed code · before: `L15215-L15223` → after: `L43552-L43557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43552-L43557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43552-L43557) · [Before (L15215-L15223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15215-L15223)

```diff
-             static from(DD) {
-               switch (DD.type) {
-                 case mD.DM:
-                   return new TD(DD);
-                 case mD.GUILD:
-                   return new vD(DD);
-                 default:
-                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(DD)}`)
-               }
+             if (XU) throw vU.headers.set("Location", UU), vU;
+             return {
+               type: nU.redirect,
+               status: sU,
+               location: UU,
+               revalidate: null !== vU.headers.get("X-Remix-Revalidate")
```

#### 524. `bundles/bloxd.io/main.js` (Changed code · before: `L15226-L15241` → after: `L43560-L43758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43560-L43758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43560-L43758) · [Before (L15226-L15241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15226-L15241)

```diff
-           kD.MIN_SNOWFLAKE_LENGTH = 16;
-           class TD extends kD {
-             constructor(DD) {
-               super(DD.type), this.channelId = void 0, this.channelName = void 0, this.channelId = DD.channelId, this.channelName = DD.channelName
-             }
-             static lobbyNameIsDm(DD) {
-               return kD.isLobbyName(TD.DM_LOBBY_NAME_PREFIX, DD)
-             }
-             static lobbyNameOf(DD) {
-               return kD.getLobbyName(TD.DM_LOBBY_NAME_PREFIX, DD)
-             }
-             getLobbyName() {
-               return TD.lobbyNameOf(this.channelId)
-             }
-             getLobbyPlayingString() {
-               return this.channelName
+           if (dU) throw {
+             type: hU || nU.data,
+             response: vU
+           };
+           let AU = vU.headers.get("Content-Type");
+           return UU = AU && /\bapplication\/json\b/.test(AU) ? await vU.json() : await vU.text(), hU === nU.error ? {
+             type: hU,
+             error: new mU(sU, vU.statusText, UU),
+             headers: vU.headers
+           } : {
+             type: nU.data,
+             data: UU,
+             statusCode: vU.status,
+             headers: vU.headers
+           }
+         }
+ ... (183 more added lines; see GitHub link above)
```

#### 525. `bundles/bloxd.io/main.js` (Changed code · before: `L15243-L15247` → after: `L43760-L44232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R43760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L43760-L44232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L43760-L44232) · [Before (L15243-L15247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15243-L15247)

```diff
-             getSerialisableParams() {
-               return {
-                 type: mD.DM,
-                 channelId: this.channelId,
-                 channelName: this.channelName
+           } catch (EU) {
+             return {
+               type: nU.error,
+               error: EU
+             }
+           }
+           return {
+             type: nU.data,
+             data: UU.deferredData.data
+           }
+         }
+       }
+ 
+       function ip(UU) {
+         return new URLSearchParams(UU).getAll("index").some((UU => "" === UU))
+       }
+ ... (457 more added lines; see GitHub link above)
```

#### 526. `bundles/bloxd.io/main.js` (Changed code · before: `L15251-L15272` → after: `L44506-L44605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R44506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L44506-L44605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L44506-L44605) · [Before (L15251-L15272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15251-L15272)

```diff
-           TD.DM_LOBBY_NAME_PREFIX = "discord-dm";
-           class vD extends kD {
-             constructor(DD) {
-               super(DD.type), this.guildId = void 0, this.guildName = void 0, this.guildId = DD.guildId, this.guildName = DD.guildName
-             }
-             static lobbyNameIsGuild(DD) {
-               return kD.isLobbyName(vD.GUILD_LOBBY_NAME_PREFIX, DD)
-             }
-             static lobbyNameOf(DD) {
-               return kD.getLobbyName(vD.GUILD_LOBBY_NAME_PREFIX, DD)
-             }
-             getLobbyName() {
-               return vD.lobbyNameOf(this.guildId)
-             }
-             getLobbyPlayingString() {
-               return `Discord Server: ${this.guildName}`
- ... (6 more removed lines; see GitHub link above)
+         }, {
+           pattern: new RegExp(`^${NU.h}/?$`),
+           resolve: () => ({
+             ...Wp("Bloxd Gift Card: Give SuperGems", NU.h),
+             ...GU(eU)
+           })
+         }, {
+           pattern: new RegExp(`^${NU.l}/?$`),
+           resolve: () => ({
+             ...Wp("Redeem a Bloxd Gift Card", NU.l),
+             description: "Redeem a Bloxd gift card code: log in at bloxd.io and the SuperGems go straight to your account.",
+             robots: "index,follow"
+           })
+         }, {
+           pattern: /^\/privacy-policy\/?$/,
+           resolve: () => Wp("Privacy Policy", "/privacy-policy")
+ ... (84 more added lines; see GitHub link above)
```

#### 527. `bundles/bloxd.io/main.js` (Changed code · before: `L15275-L15332` → after: `L44608-L44823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R44608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L44608-L44823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L44608-L44823) · [Before (L15275-L15332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15275-L15332)

```diff
-           }
-           vD.GUILD_LOBBY_NAME_PREFIX = "discord-guild";
-           const nD = {
-             [cD.d.LOCAL]: "http://localhost:3000/auth-callback/discord",
-             [cD.d.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
-             [cD.d.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
-           }
-         }, , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => TD,
-             c: () => SD,
-             g: () => ID,
-             i: () => vD,
-             j: () => nD,
-             l: () => sD,
-             p: () => mD,
- ... (42 more removed lines; see GitHub link above)
+           })();
+         return {
+           ...Wp(EU, (0, DU.i)(UU, pU)),
+           description: cU,
+           robots: "index,follow"
+         }
+       }
+ 
+       function Wp(UU, pU) {
+         return {
+           title: JU(UU),
+           shareTitle: yU(UU),
+           canonicalUrl: `${VU.c}${pU}`
+         }
+       }
+ 
+ ... (200 more added lines; see GitHub link above)
```

#### 528. `bundles/bloxd.io/main.js` (Changed code · before: `L15334-L15338` → after: `L44825-L45112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R44825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L44825-L45112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L44825-L45112) · [Before (L15334-L15338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15334-L15338)

```diff
-             let kD;
-             try {
-               kD = decodeURIComponent(aD)
-             } catch {
-               return null
+           })
+         }
+         return pU
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => DU,
+         i: () => hU,
+         m: () => vU,
+         q: () => dU
+       });
+       var EU = aU(2116),
+         cU = aU(2132),
+         XU = aU(419);
+       const dU = "/store";
+ 
+ ... (272 more added lines; see GitHub link above)
```

#### 529. `bundles/bloxd.io/main.js` (Changed code · before: `L15379-L15384` → after: `L45115-L45156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R45115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L45115-L45156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L45115-L45156) · [Before (L15379-L15384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15379-L15384)

```diff
-           let vD = function(DD) {
-             return DD[DD.TouchDownLong = 0] = "TouchDownLong", DD[DD.TouchShort = 1] = "TouchShort", DD[DD.DownFirePrimary = 2] = "DownFirePrimary", DD[DD.UpFirePrimary = 3] = "UpFirePrimary", DD[DD.DownFireSecondary = 4] = "DownFireSecondary", DD[DD.UpFireSecondary = 5] = "UpFir … [truncated]
-           }({});
-           const nD = {
-               team: "team",
-               teamDisplay: "teamDisplay"
+         },
+         superRank: {
+           clientSelectable: !0,
+           ugcSelectable: !1,
+           purchasable: !1,
+           grantableByGame: !1,
+           displayName: "HyperRank",
+           tier: "epic"
+         },
+         y2k: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !0,
+           grantableByGame: !1,
+           displayName: "Y2K",
+           tier: "rare",
+ ... (26 more added lines; see GitHub link above)
```

#### 530. `bundles/bloxd.io/main.js` (Changed code · before: `L15386-L15518` → after: `L45158-L45259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R45158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L45158-L45259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L45158-L45259) · [Before (L15386-L15518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15386-L15518)

```diff
-             sD = ["skin", "hat", "head", "eyebrows", "eyes", "back", "body", "legs", "shoes", "cape", "nameColour", "profileEffect", "emote", "pet", "aura", "hands", "walk"],
-             ID = ["skin", "eyes", "eyebrows", "head", "hat"],
-             uD = 6,
-             yD = ["development", "npc", "default", "superRank", "y2k", "spring", "astro", "highSociety", "bee", "medieval", "halloween2026", "christmas2026", "y2kAlice", "y2kRoy", "y2kEla", "y2kTilly", "springHarry", "springGnome", "springPoppy", "springDaisy", "astroZara", "astr … [truncated]
- 
-           function SD(DD) {
-             return yD.includes(DD)
-           }
-           const CD = "index.js",
-             FD = "index.ts",
-             jD = 10,
-             VD = 1e6,
-             eD = -1e5,
-             bD = -100,
-             WD = ["Spawn Block (Yellow)", "Spawn Block (White)", "Spawn Block (Red)", "Spawn Block (Purple)", "Spawn Block (Pink)", "Spawn Block (Orange)", "Spawn Block (Magenta)", "Spawn Block (Lime)", "Spawn Block (Light Gray)", "Spawn Block (Light Blue)", "Spawn Block (Green)" … [truncated]
-         }, , , (DD, ED, aD) => {
- ... (117 more removed lines; see GitHub link above)
+             head: {
+               showSwatchSelector: !0,
+               colours: [{
+                 rbg: [34, 35, 35],
+                 order: 5
+               }, {
+                 rbg: [80, 48, 44],
+                 order: 1
+               }, {
+                 rbg: [214, 165, 89],
+                 order: 2
+               }, {
+                 rbg: [197, 103, 44],
+                 order: 3
+               }, {
+                 rbg: [241, 228, 202],
+ ... (86 more added lines; see GitHub link above)
```

#### 531. `bundles/bloxd.io/main.js` (Changed code · before: `L15521-L15568` → after: `L45262-L45442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R45262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L45262-L45442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L45262-L45442) · [Before (L15521-L15568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15521-L15568)

```diff
-           const RD = 3,
-             XD = 6,
-             oD = "partyCode",
-             LD = "qr",
-             xD = new RegExp(`[?&]${oD}=([0-9a-zA-Z]+)`);
- 
-           function iD(DD) {
-             const ED = BD(DD);
-             return ED.length >= RD && ED.length <= XD ? ED : null
-           }
- 
-           function zD(DD) {
-             var ED, aD;
-             return iD(null !== (ED = null === (aD = xD.exec(DD)) || void 0 === aD ? void 0 : aD[1]) && void 0 !== ED ? ED : DD)
-           }
- 
- ... (32 more removed lines; see GitHub link above)
+         },
+         spring: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !0,
+           grantableByGame: !1,
+           displayName: "Spring",
+           tier: "rare",
+           price: 1e3,
+           colourGroups: {
+             hat: {
+               showSwatchSelector: !0,
+               colours: [{
+                 rbg: [75, 78, 83],
+                 order: 6
+               }, {
+ ... (165 more added lines; see GitHub link above)
```

#### 532. `bundles/bloxd.io/main.js` (Changed code · before: `L15673-L15679` → after: `L45445-L45472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R45445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L45445-L45472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L45445-L45472) · [Before (L15673-L15679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15673-L15679)

```diff
-         }, , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => FD
-           });
-           var cD = "undefined" !== typeof window ? window : {
-               screen: {},
-               navigator: {}
+         },
+         astro: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !0,
+           grantableByGame: !1,
+           displayName: "Astro",
+           tier: "epic",
+           price: 1500,
+           colourGroups: {
+             alienSkins: {
+               showSwatchSelector: !0,
+               colours: [{
+                 rbg: [45, 55, 80],
+                 order: 3
+               }, {
+ ... (12 more added lines; see GitHub link above)
```

#### 533. `bundles/bloxd.io/main.js` (Changed code · before: `L15681-L15689` → after: `L45474-L45494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R45474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L45474-L45494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L45474-L45494) · [Before (L15681-L15689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15681-L15689)

```diff
-             mD = (cD.matchMedia || function() {
-               return {
-                 matches: !1
-               }
-             }).bind(cD),
-             kD = {
-               get passive() {
-                 return !0
-               }
+             head: {
+               showSwatchSelector: !0,
+               colours: [{
+                 rbg: [65, 124, 151],
+                 order: 0
+               }, {
+                 rbg: [55, 55, 65],
+                 order: 1
+               }, {
+                 rbg: [90, 85, 100],
+                 order: 2
+               }, {
+                 rbg: [235, 238, 242],
+                 order: 3
+               }, {
+                 rbg: [85, 115, 60],
+ ... (5 more added lines; see GitHub link above)
```

#### 534. `bundles/bloxd.io/main.js` (Changed code · before: `L15691-L15731` → after: `L45496-L45536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R45496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L45496-L45536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L45496-L45536) · [Before (L15691-L15731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15691-L15731)

```diff
-             TD = function() {};
-           cD.addEventListener && cD.addEventListener("p", TD, kD), cD.removeEventListener && cD.removeEventListener("p", TD, !1);
-           var vD = "ontouchstart" in cD,
-             nD = vD || "TouchEvent" in cD && mD("(any-pointer: coarse)").matches,
-             sD = (cD.navigator.maxTouchPoints || 0) > 0 || nD,
-             ID = cD.navigator.userAgent || "",
-             uD = mD("(pointer: coarse)").matches && /iPad|Macintosh/.test(ID) && Math.min(cD.screen.width || 0, cD.screen.height || 0) >= 768,
-             yD = (mD("(pointer: coarse)").matches || !mD("(pointer: fine)").matches && vD) && !/Windows.*Firefox/.test(ID),
-             SD = mD("(any-pointer: fine)").matches || mD("(any-hover: hover)").matches || uD || !vD,
-             CD = !sD || !SD && yD ? sD ? "touchOnly" : "mouseOnly" : "hybrid";
- 
-           function FD() {
-             return CD
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
- ... (25 more removed lines; see GitHub link above)
+             body_astronauts: {
+               showSwatchSelector: !0,
+               colours: [{
+                 rbg: [30, 30, 35],
+                 order: 5
+               }, {
+                 rbg: [85, 88, 95],
+                 order: 1
+               }, {
+                 rbg: [235, 238, 242],
+                 order: 2
+               }, {
+                 rbg: [40, 50, 80],
+                 order: 3
+               }, {
+                 rbg: [62, 84, 44],
+ ... (25 more added lines; see GitHub link above)
```

#### 535. `bundles/bloxd.io/main.js` (Changed code · before: `L15733-L15737` → after: `L45538-L45640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R45538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L45538-L45640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L45538-L45640) · [Before (L15733-L15737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15733-L15737)

```diff
-           async function vD(DD, ED) {
-             try {
-               return DD ? await (0, kD.k)(DD) : null
-             } catch (aD) {
-               return console.error(`Couldn't get a WebGPU adapter to ${ED}.`, aD), null
+         },
+         highSociety: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !0,
+           grantableByGame: !1,
+           displayName: "High Society",
+           tier: "rare",
+           price: 1e3,
+           colourGroups: {
+             monocle: {
+               showSwatchSelector: !0,
+               colours: [{
+                 rbg: [232, 205, 115],
+                 order: 0
+               }, {
+ ... (87 more added lines; see GitHub link above)
```

#### 536. `bundles/bloxd.io/main.js` (Changed code · before: `L15740-L15743` → after: `L45643-L45699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R45643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L45643-L45699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L45643-L45699) · [Before (L15740-L15743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15740-L15743)

```diff
- 
-           function nD(DD) {
-             var ED;
-             return !1 === (null === (ED = DD.features) || void 0 === ED ? void 0 : ED.has("shader-f16")) && sD(DD)
+         },
+         bee: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !0,
+           grantableByGame: !1,
+           displayName: "Bee",
+           tier: "epic",
+           price: 1500,
+           colourGroups: {
+             bee: {
+               showSwatchSelector: !1,
+               colours: [{
+                 rbg: [255, 188, 78],
+                 order: 0
+               }]
+ ... (41 more added lines; see GitHub link above)
```

#### 537. `bundles/bloxd.io/main.js` (Changed code · before: `L15745-L15750` → after: `L45701-L45790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R45701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L45701-L45790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L45701-L45790) · [Before (L15745-L15750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15745-L15750)

```diff
- 
-           function sD(DD) {
-             var ED;
-             if ("intel" !== (null === (ED = DD.info) || void 0 === ED ? void 0 : ED.vendor) || "gen-9" !== DD.info.architecture) return !1;
-             const aD = mD().getParser(navigator.userAgent);
-             return "windows" === aD.getOSName(!0) && "Blink" === aD.getEngineName()
+         },
+         medieval: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !0,
+           grantableByGame: !1,
+           displayName: "Medieval",
+           tier: "legendary",
+           price: 2750,
+           colourGroups: {
+             knight: {
+               showSwatchSelector: !0,
+               colours: [{
+                 rbg: [16, 93, 162],
+                 order: 1
+               }, {
+ ... (74 more added lines; see GitHub link above)
```

#### 538. `bundles/bloxd.io/main.js` (Changed code · before: `L15752-L15754` → after: `L45792-L47196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R45792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L45792-L47196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L45792-L47196) · [Before (L15752-L15754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15752-L15754)

```diff
- 
-           function ID(DD, ED) {
-             return "chrome_os" === ED && "intel" === DD.vendor && "gen-11" === DD.architecture
+         },
+         halloween2026: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !1,
+           grantableByGame: !0,
+           displayName: "Halloween 2026",
+           tier: "rare"
+         },
+         christmas2026: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !1,
+           grantableByGame: !0,
+           displayName: "Christmas Jumper",
+           tier: "rare"
+ ... (1389 more added lines; see GitHub link above)
```

#### 539. `bundles/bloxd.io/main.js` (Changed code · before: `L15756-L15757` → after: `L47198-L47992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R47198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L47198-L47992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L47198-L47992) · [Before (L15756-L15757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15756-L15757)

```diff
- 
-           function uD(DD) {
+         }];
+       Math.max(...vU.map((UU => UU.tierCount))), new Set(vU.flatMap((UU => {
+         let {
+           gifting: pU
+         } = UU;
+         return pU ? [...pU.tiers.map((UU => {
+           let {
+             pack: pU
+           } = UU;
+           return pU
+         })), ...pU.topPacks.map((UU => {
+           let {
+             pack: pU
+           } = UU;
+           return pU
+         }))] : []
+ ... (779 more added lines; see GitHub link above)
```

#### 540. `bundles/bloxd.io/main.js` (Changed code · before: `L15759` → after: `L47994-L48207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R47994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L47994-L48207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L47994-L48207) · [Before (L15759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15759)

```diff
-             return yD(DD, "gen-12lp", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (ED = null === (aD = globalThis.navigator) || void 0 === aD ? void 0 : aD.userAgent) && void 0 !== ED ? ED : "")
+             let {
+               tag: EU,
+               attributes: cU
+             } = UU;
+             const dU = `${EU}:${null!==(pU=null!==(aU=cU.name)&&void 0!==aU?aU:cU.property)&&void 0!==pU?pU:cU.rel}`;
+             return "link" === EU ? (0, XU.jsx)("link", {
+               ...cU
+             }, dU) : (0, XU.jsx)("meta", {
+               ...cU
+             }, dU)
+           })), pU.jsonLd && (0, XU.jsx)("script", {
+             type: "application/ld+json",
+             children: (0, cU.M)(pU.jsonLd)
+           })]
+         })
+       }
+ ... (198 more added lines; see GitHub link above)
```

#### 541. `bundles/bloxd.io/main.js` (Changed code · before: `L15761-L15763` → after: `L48209-L48268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48209-L48268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48209-L48268) · [Before (L15761-L15763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15761-L15763)

```diff
- 
-           function yD(DD, ED, aD) {
-             return "intel" === DD.vendor && DD.architecture === ED && aD.includes("Windows")
+         },
+         JU = UU => {
+           let {
+             metaTags: pU,
+             linkTags: aU,
+             scriptTags: EU,
+             encode: cU
+           } = UU;
+           const XU = uU(pU, nU),
+             dU = uU(aU, vU),
+             HU = uU(EU, AU);
+           return {
+             priorityMethods: {
+               toComponent: () => [...QU("meta", XU.priority), ...QU("link", dU.priority), ...QU("script", HU.priority)],
+               toString: () => `${tU("meta",XU.priority,cU)} ${tU("link",dU.priority,cU)} ${tU("script",HU.priority,cU)}`
+             },
+ ... (44 more added lines; see GitHub link above)
```

#### 542. `bundles/bloxd.io/main.js` (Changed code · before: `L15765-L15768` → after: `L48270-L48305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48270-L48305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48270-L48305) · [Before (L15765-L15768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15765-L15768)

```diff
- 
-           function SD(DD) {
-             var ED, aD;
-             return yD(DD, "gen-9", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (ED = null === (aD = globalThis.navigator) || void 0 === aD ? void 0 : aD.userAgent) && void 0 !== ED ? ED : "")
+         },
+         kU = [],
+         oU = !("undefined" === typeof window || !window.document || !window.document.createElement),
+         gU = class {
+           instances = [];
+           canUseDOM = oU;
+           context;
+           value = {
+             setHelmet: UU => {
+               this.context.helmet = UU
+             },
+             helmetInstances: {
+               get: () => this.canUseDOM ? kU : this.instances,
+               add: UU => {
+                 (this.canUseDOM ? kU : this.instances).push(UU)
+               },
+ ... (20 more added lines; see GitHub link above)
```

#### 543. `bundles/bloxd.io/main.js` (Changed code · before: `L15770-L15774` → after: `L48307-L48406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48307-L48406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48307-L48406) · [Before (L15770-L15774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15770-L15774)

```diff
- 
-           function CD(DD) {
-             var ED, aD;
-             let cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (ED = null === (aD = globalThis.navigator) || void 0 === aD ? void 0 : aD.userAgent) && void 0 !== ED ? ED : "";
-             return "qualcomm" === DD.vendor && !cD.includes("Windows")
+         },
+         mU = EU.createContext({}),
+         wU = class UU extends EU.Component {
+           static canUseDOM = oU;
+           helmetData;
+           constructor(pU) {
+             super(pU), this.helmetData = new gU(this.props.context || {}, UU.canUseDOM)
+           }
+           render() {
+             return EU.createElement(mU.Provider, {
+               value: this.helmetData.value
+             }, this.props.children)
+           }
+         },
+         OU = (UU, pU) => {
+           const aU = document.head || document.querySelector("head"),
+ ... (84 more added lines; see GitHub link above)
```

#### 544. `bundles/bloxd.io/main.js` (Changed code · before: `L15776-L15778` → after: `L48408-L48409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48408-L48409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48408-L48409) · [Before (L15776-L15778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15776-L15778)

```diff
- 
-           function FD(DD, ED) {
-             return "android" === ED && !DD.vendor && !DD.architecture
+           componentDidUpdate() {
+             this.emitChange()
```

#### 545. `bundles/bloxd.io/main.js` (Changed code · before: `L15780-L15807` → after: `L48411-L48442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48411-L48442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48411-L48442) · [Before (L15780-L15807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15780-L15807)

```diff
- 
-           function jD(DD) {
-             var ED, aD;
-             let cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (ED = null === (aD = globalThis.navigator) || void 0 === aD ? void 0 : aD.userAgent) && void 0 !== ED ? ED : "";
-             return "qualcomm" === DD.vendor && "adreno-7xx" === DD.architecture && cD.includes("Windows")
-           }
-           const VD = "webGpuOldIntelDriver",
-             eD = "webGpuIntelGen9",
-             bD = "webGpuGpuClassWebGl",
-             WD = "webGpuWasmArmWebGl",
-             wD = "webGlHoldbackSpared",
-             MD = "webGpuRestoreLost"
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => TD,
-             e: () => kD,
- ... (12 more removed lines; see GitHub link above)
+           componentWillUnmount() {
+             const {
+               helmetInstances: UU
+             } = this.props.context;
+             UU.remove(this), this.emitChange()
+           }
+           emitChange() {
+             const {
+               helmetInstances: UU,
+               setHelmet: pU
+             } = this.props.context;
+             let aU = null;
+             const EU = (cU = UU.get().map((UU => {
+               const pU = {
+                 ...UU.props
+               };
+ ... (16 more added lines; see GitHub link above)
```

#### 546. `bundles/bloxd.io/main.js` (Changed code · before: `L15809-L15833` → after: `L48444-L48445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48444-L48445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48444-L48445) · [Before (L15809-L15833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15809-L15833)

```diff
-             let sD = mD;
-             if (null === mD && void 0 !== aD) {
-               const ED = await DD.requestAdapter({
-                 powerPreference: cD.b,
-                 featureLevel: "compatibility"
-               });
-               if (null !== ED) {
-                 if (await kD(ED), !aD(ED)) return nD(ED) || vD(ED) ? "no_adapter" : "compatibility_held";
-                 sD = ED
-               }
-             }
-             if (!sD) return "no_adapter";
-             if (await kD(sD), nD(sD)) return "software_adapter";
-             const ID = sD !== mD;
-             if (ED) {
-               const {
- ... (9 more removed lines; see GitHub link above)
+             var cU;
+             wU.canUseDOM ? cp(EU) : yU && (aU = yU(EU)), pU(aU)
```

#### 547. `bundles/bloxd.io/main.js` (Changed code · before: `L15835-L15836` → after: `L48447-L48482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48447-L48482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48447-L48482) · [Before (L15835-L15836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15835-L15836)

```diff
-           async function kD(DD) {
-             void 0 === DD.info && void 0 !== DD.requestAdapterInfo && (DD.info = await DD.requestAdapterInfo())
+           init() {
+             if (this.rendered) return;
+             this.rendered = !0;
+             const {
+               helmetInstances: UU
+             } = this.props.context;
+             UU.add(this), this.emitChange()
+           }
+           render() {
+             return this.init(), null
+           }
+         },
+         dp = class extends EU.Component {
+           static defaultProps = {
+             defer: !0,
+             encodeSpecialCharacters: !0,
+ ... (20 more added lines; see GitHub link above)
```

#### 548. `bundles/bloxd.io/main.js` (Changed code · before: `L15838-L15840` → after: `L48484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48484) · [Before (L15838-L15840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15838-L15840)

```diff
- 
-           function TD(DD) {
-             var ED, aD, cD, mD;
+           flattenArrayTypeChildren(UU, pU, aU, EU) {
```

#### 549. `bundles/bloxd.io/main.js` (Changed code · before: `L15842-L15843` → after: `L48486-L48490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48486-L48490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48486-L48490) · [Before (L15842-L15843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15842-L15843)

```diff
-               vendor: null !== (ED = null === (aD = DD.info) || void 0 === aD ? void 0 : aD.vendor) && void 0 !== ED ? ED : "",
-               architecture: null !== (cD = null === (mD = DD.info) || void 0 === mD ? void 0 : mD.architecture) && void 0 !== cD ? cD : ""
+               ...pU,
+               [UU.type]: [...pU[UU.type] || [], {
+                 ...aU,
+                 ...this.mapNestedChildrenToProps(UU, EU)
+               }]
```

#### 550. `bundles/bloxd.io/main.js` (Changed code · before: `L15846-L15849` → after: `L48493-L48519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48493-L48519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48493-L48519) · [Before (L15846-L15849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15846-L15849)

```diff
- 
-           function vD(DD) {
-             var ED, aD, cD, mD;
-             return /swiftshader/i.test(`${null!==(ED=null===(aD=DD.info)||void 0===aD?void 0:aD.vendor)&&void 0!==ED?ED:""} ${null!==(cD=null===(mD=DD.info)||void 0===mD?void 0:mD.architecture)&&void 0!==cD?cD:""}`)
+           mapObjectTypeChildren(UU, pU, aU, EU) {
+             switch (UU.type) {
+               case "title":
+                 return {
+                   ...pU, [UU.type]: EU, titleAttributes: {
+                     ...aU
+                   }
+                 };
+               case "body":
+                 return {
+                   ...pU, bodyAttributes: {
+                     ...aU
+                   }
+                 };
+               case "html":
+                 return {
+ ... (11 more added lines; see GitHub link above)
```

#### 551. `bundles/bloxd.io/main.js` (Changed code · before: `L15851-L15854` → after: `L48521-L48530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48521-L48530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48521-L48530) · [Before (L15851-L15854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15851-L15854)

```diff
- 
-           function nD(DD) {
-             var ED, aD, cD;
-             return null !== (ED = null !== (aD = null === (cD = DD.info) || void 0 === cD ? void 0 : cD.isFallbackAdapter) && void 0 !== aD ? aD : DD.isFallbackAdapter) && void 0 !== ED && ED
+           mapArrayTypeChildrenToProps(UU, pU) {
+             let aU = {
+               ...pU
+             };
+             return Object.keys(UU).forEach((pU => {
+               aU = {
+                 ...aU,
+                 [pU]: UU[pU]
+               }
+             })), aU
```

#### 552. `bundles/bloxd.io/main.js` (Changed code · before: `L15856-L15882` → after: `L48532-L48533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48532-L48533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48532-L48533) · [Before (L15856-L15882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15856-L15882)

```diff
-           async function sD(DD) {
-             const ED = await mD(DD);
-             return "string" === typeof ED ? null : ED.adapter
-           }
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             C: () => jD,
-             b: () => PD,
-             c: () => AD,
-             d: () => wD,
-             f: () => WD,
-             h: () => eD,
-             i: () => sD,
-             j: () => uD,
-             n: () => ID,
-             q: () => bD,
- ... (11 more removed lines; see GitHub link above)
+           warnOnInvalidChildren(UU, pU) {
+             return HU()(MU.some((pU => UU.type === pU)), "function" === typeof UU.type ? "You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information." : `Only elements types ${MU.join(", ")} are allowed. Helmet … [truncated]
```

#### 553. `bundles/bloxd.io/main.js` (Changed code · before: `L15884-L15915` → after: `L48535-L48558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48535-L48558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48535-L48558) · [Before (L15884-L15915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15884-L15915)

```diff
- 
-           function nD() {
-             return mD = !0, cD ??= function() {
-               let DD = null,
-                 ED = !1;
-               try {
-                 var aD, cD;
-                 let mD = ND({
-                   failIfMajorPerformanceCaveat: !0
-                 });
-                 if (mD || (mD = ND({}), ED = null !== mD), !mD) return null;
-                 DD = mD.gl, kD = mD.webGl2, "webgl2" === mD.contextName && "visible" === document.visibilityState && "function" === typeof document.addEventListener && (TD = !0, document.addEventListener("visibilitychange", vD));
-                 const nD = DD.getExtension("WEBGL_debug_renderer_info"),
-                   sD = {
-                     vendor: null !== (aD = DD.getParameter(null !== (cD = null === nD || void 0 === nD ? void 0 : nD.UNMASKED_VENDOR_WEBGL) && void 0 !== cD ? cD : DD.VENDOR)) && void 0 !== aD ? aD : "",
-                     renderer: nD ? String(DD.getParameter(nD.UNMASKED_RENDERER_WEBGL)) : "",
- ... (16 more removed lines; see GitHub link above)
+           mapChildrenToProps(UU, pU) {
+             let aU = {};
+             return EU.Children.forEach(UU, (UU => {
+               if (!UU || !UU.props) return;
+               const {
+                 children: EU,
+                 ...cU
+               } = UU.props, XU = Object.keys(cU).reduce(((UU, pU) => (UU[VU[pU] || pU] = cU[pU], UU)), {});
+               let {
+                 type: dU
+               } = UU;
+               switch ("symbol" === typeof dU ? dU = dU.toString() : this.warnOnInvalidChildren(UU, EU), dU) {
+                 case "Symbol(react.fragment)":
+                   pU = this.mapChildrenToProps(EU, pU);
+                   break;
+                 case "link":
+ ... (8 more added lines; see GitHub link above)
```

#### 554. `bundles/bloxd.io/main.js` (Changed code · before: `L15917` → after: `L48560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48560) · [Before (L15917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15917)

```diff
-             }(), cD
+             })), this.mapArrayTypeChildrenToProps(aU, pU)
```

#### 555. `bundles/bloxd.io/main.js` (Changed code · before: `L15919-L15921` → after: `L48562-L48582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48562-L48582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48562-L48582) · [Before (L15919-L15921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15919-L15921)

```diff
- 
-           function sD() {
-             return TD
+           render() {
+             const {
+               children: UU,
+               ...pU
+             } = this.props;
+             let aU = {
+                 ...pU
+               },
+               {
+                 helmetData: cU
+               } = pU;
+             if (UU && (aU = this.mapChildrenToProps(UU, aU)), cU && !(cU instanceof gU)) {
+               cU = new gU(cU.context, !0), delete aU.helmetData
+             }
+             return cU ? EU.createElement(Xp, {
+               ...aU,
+ ... (5 more added lines; see GitHub link above)
```

#### 556. `bundles/bloxd.io/main.js` (Changed code · before: `L15923-L15925` → after: `L48584-L48645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48584-L48645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48584-L48645) · [Before (L15923-L15925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15923-L15925)

```diff
- 
-           function ID() {
-             return mD ? cD : void 0
+         }
+     }, , , , , UU => {
+       UU.exports = function(UU, pU, aU, EU, cU, XU, dU, HU) {
+         if (!UU) {
+           var sU;
+           if (void 0 === pU) sU = new Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
+           else {
+             var hU = [aU, EU, cU, XU, dU, HU],
+               DU = 0;
+             (sU = new Error(pU.replace(/%s/g, (function() {
+               return hU[DU++]
+             })))).name = "Invariant Violation"
+           }
+           throw sU.framesToPop = 1, sU
+         }
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 557. `bundles/bloxd.io/main.js` (Changed code · before: `L15928-L15929` → after: `L48650-L48653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48650-L48653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48650-L48653) · [Before (L15928-L15929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15928-L15929)

```diff
-           function uD() {
-             return kD
+         function DU() {
+           if (null !== sU && aU) {
+             const UU = sU;
+             return (0, EU.f)().then((() => UU))
```

#### 558. `bundles/bloxd.io/main.js` (Changed code · before: `L15931-L15939` → after: `L48655-L48677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48655-L48677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48655-L48677) · [Before (L15931-L15939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15931-L15939)

```diff
-           let yD = null,
-             SD = null,
-             CD = !1,
-             FD = null;
- 
-           function jD(DD, ED) {
-             "" !== ED && (yD ??= {
-               vendor: DD,
-               renderer: ED
+           const UU = hU(!1);
+           return HU ? UU.catch((() => hU(!1))) : UU
+         }
+         let vU = function UU() {
+           return (0, cU.lazy)((() => {
+             const pU = DU();
+             return pU.catch((() => {
+               vU = UU()
+             })), pU
+           }))
+         }();
+         return {
+           Page: function(UU) {
+             let {
+               fallback: EU = pU
+             } = UU;
+ ... (7 more added lines; see GitHub link above)
```

#### 559. `bundles/bloxd.io/main.js` (Changed code · before: `L15941-L15950` → after: `L48679-L49026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48679-L49026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48679-L49026) · [Before (L15941-L15950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15941-L15950)

```diff
-           }
- 
-           function VD(DD, ED, aD) {
-             null !== SD || "" === DD && "" === ED || (SD = {
-               vendor: DD,
-               architecture: ED
-             }, CD = aD)
-           }
- 
-           function eD() {
+           },
+           preload: async function() {
+             try {
+               await hU(!0)
+             } catch (UU) {
+               console.warn("Failed to preload a page's chunk", UU)
+             }
+           },
+           rendersInNavigation: function() {
+             return null !== sU && !aU
+           }
+         }
+       }
+       var HU = aU(2223),
+         sU = aU(2027);
+       const hU = "desktop" === (0, aU(2225).d)(),
+ ... (332 more added lines; see GitHub link above)
```

#### 560. `bundles/bloxd.io/main.js` (Changed code · before: `L15952-L15956` → after: `L49028-L49399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R49028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L49028-L49399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L49028-L49399) · [Before (L15952-L15956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15952-L15956)

```diff
-             return mD && null !== (DD = cD) && void 0 !== DD && DD.renderer ? cD : yD
-           }
- 
-           function bD() {
-             return yD
+             null === (UU = this.room) || void 0 === UU || UU.leave(!0)
+           }, this.onVisibilityChange = () => {
+             if (null !== this.room && !document.hidden && Date.now() - this.lastHeardAt > CU) return console.warn("Social updates connection went silent while out of view, reconnecting"), this.detachRoom().leave(!1), void this.onConnectionLost(!0);
+             null !== this.room && document.hidden !== this.reportedHidden && (this.reportedHidden = document.hidden, this.room.send(vU.gb, this.reportedHidden))
+           }
+         }
+         isConnected() {
+           return null !== this.room
+         }
+         cameUpAfterOutage() {
+           return this.outageBeforeConnect
+         }
+         setPartyCode(UU) {
+           this.partyCode = UU, this.reportPartyCode(), this.reportViewingGame()
+         }
+         setViewingGame(UU) {
+ ... (356 more added lines; see GitHub link above)
```

#### 561. `bundles/bloxd.io/main.js` (Changed code · before: `L15958-L15960` → after: `L49401-L49404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R49401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L49401-L49404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L49401-L49404) · [Before (L15958-L15960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15958-L15960)

```diff
- 
-           function WD() {
-             return SD
+         }
+         addStateListener(UU) {
+           return WU.addListener("socialStateUpdated", UU), () => {
+             WU.removeListener("socialStateUpdated", UU)
```

#### 562. `bundles/bloxd.io/main.js` (Changed code · before: `L15962-L15964` → after: `L49406-L49626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R49406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L49406-L49626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L49406-L49626) · [Before (L15962-L15964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15962-L15964)

```diff
- 
-           function wD() {
-             return CD
+         }
+         localiseInvites(UU) {
+           const pU = Date.now(),
+             aU = [],
+             EU = new Set;
+           for (const {
+               sentAgoMs: cU,
+               expiresInMs: XU,
+               ...dU
+             }
+             of UU) {
+             if (EU.add(dU.id), this.answeredInviteIds.has(dU.id)) continue;
+             let UU = this.localInvites.get(dU.id);
+             UU || (UU = {
+               ...dU,
+               sentAt: pU - cU,
+ ... (205 more added lines; see GitHub link above)
```

#### 563. `bundles/bloxd.io/main.js` (Changed code · before: `L15966-L15969` → after: `L49628-L49730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R49628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L49628-L49730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L49628-L49730) · [Before (L15966-L15969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15966-L15969)

```diff
- 
-           function MD(DD) {
-             var ED, aD;
-             FD ??= null !== (ED = null === (aD = DD.getSupportedExtensions()) || void 0 === aD ? void 0 : aD.includes("KHR_parallel_shader_compile")) && void 0 !== ED ? ED : null
+         }
+         hideDirectMessagesFrom(UU) {
+           this.hideWhere((pU => "directMessage" === pU.kind && XU(pU.conversation, UU)))
+         }
+         hideFriendRequests() {
+           this.hideWhere((UU => "friendRequests" === UU.kind || "notification" === UU.kind && "friendRequest" === UU.notification.payload.kind))
+         }
+         showInGamePrompt(UU) {
+           this.add({
+             key: "inGamePrompt" + this.nextMessageKey++,
+             kind: "inGamePrompt",
+             prompt: UU
+           })
+         }
+         showGamePublished(UU, pU) {
+           this.add({
+ ... (87 more added lines; see GitHub link above)
```

#### 564. `bundles/bloxd.io/main.js` (Changed code · before: `L15971-L15973` → after: `L49732-L49797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R49732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L49732-L49797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L49732-L49797) · [Before (L15971-L15973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15971-L15973)

```diff
- 
-           function AD() {
-             return FD
+         }
+         getShownForMs(UU) {
+           const pU = this.firstShownAt.get(UU);
+           return void 0 === pU ? 0 : Date.now() - pU
+         }
+         noteActionShown(UU, pU) {
+           this.actionsShown.set(UU, {
+             actionId: pU,
+             shownAt: Date.now()
+           })
+         }
+         getActionShownForMs(UU, pU) {
+           const aU = this.actionsShown.get(UU);
+           return (null === aU || void 0 === aU ? void 0 : aU.actionId) === pU ? Date.now() - aU.shownAt : 0
+         }
+         hide(UU) {
+ ... (50 more added lines; see GitHub link above)
```

#### 565. `bundles/bloxd.io/main.js` (Changed code · before: `L15975-L15985` → after: `L49799-L50037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R49799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L49799-L50037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L49799-L50037) · [Before (L15975-L15985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15975-L15985)

```diff
-           const PD = "high-performance";
- 
-           function ND(DD) {
-             const ED = document.createElement("canvas");
-             for (const aD of ["webgl2", "experimental-webgl2", "webgl", "experimental-webgl"]) {
-               const cD = ED.getContext(aD, DD);
-               if (cD) return {
-                 gl: cD,
-                 contextName: aD,
-                 webGl2: aD.endsWith("webgl2")
-               }
+         }
+         forgetTimer(UU) {
+           var pU;
+           clearTimeout(null === (pU = this.runningTimers.get(UU)) || void 0 === pU ? void 0 : pU.timeoutId), this.runningTimers.delete(UU), this.remainingMs.delete(UU), this.firstShownAt.delete(UU)
+         }
+         setToasts(UU) {
+           this.toasts = UU;
+           for (const pU of this.listeners) pU()
+         }
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => hU,
+         f: () => dU,
+         g: () => sU,
+         j: () => HU,
+ ... (223 more added lines; see GitHub link above)
```

#### 566. `bundles/bloxd.io/main.js` (Changed code · before: `L15987` → after: `L50039-L50352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R50039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L50039-L50352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L50039-L50352) · [Before (L15987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15987)

```diff
-             return null
+           }), pU);
+           EU.unref && EU.unref(), this.timerExpiration = UU, this.timer = EU
+         }
+         cancelTimer() {
+           this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
+         }
+         cancelTimers() {
+           return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
+         }
+         clear() {
+           const UU = this.dispose !== XU.prototype.dispose ? [...this] : [];
+           this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
+           for (const [pU, aU] of UU) this.dispose(aU, pU, "delete")
+         }
+         setTTL(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
+ ... (298 more added lines; see GitHub link above)
```

#### 567. `bundles/bloxd.io/main.js` (Changed code · before: `L15989-L16014` → after: `L50354-L50539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R50354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L50354-L50539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L50354-L50539) · [Before (L15989-L16014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L15989-L16014)

```diff
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             A: () => MD,
-             c: () => jD,
-             d: () => yD,
-             e: () => PD,
-             i: () => AD,
-             k: () => WD,
-             l: () => GD,
-             o: () => bD,
-             q: () => eD,
-             r: () => SD,
-             v: () => ND,
-             y: () => VD
-           });
-           var cD = aD(802),
- ... (10 more removed lines; see GitHub link above)
+         }
+         fields() {
+           if (null === this.described) return {
+             laterReads: "0"
+           };
+           const {
+             path: UU,
+             startedAt: pU,
+             sameHost: aU,
+             outcome: EU,
+             settledAt: cU
+           } = this.described;
+           return {
+             laterReads: String(this.started),
+             laterReadsAnswered: String(this.answered),
+             laterPath: UU,
+ ... (170 more added lines; see GitHub link above)
```

#### 568. `bundles/bloxd.io/main.js` (Changed code · before: `L16017-L16019` → after: `L50592-L50790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R50592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L50592-L50790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L50592-L50790) · [Before (L16017-L16019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16017-L16019)

```diff
- 
-           function SD() {
-             return uD
+         }
+         const sU = await bp(pU, jU, EU());
+         if (null !== sU.sharedRead) return aU("resumed", sU.sharedRead);
+         if (!sU.back || Mp() || !Kp()) throw dU;
+         return console.warn(`${UU} got no answer while the browser was offline, retrying now it's back:`, dU), aU("resumed")
+       }
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => HU,
+         f: () => XU,
+         g: () => dU
+       });
+       var EU = aU(455);
+       const cU = 2e4;
+ 
+       function XU(UU) {
+ ... (183 more added lines; see GitHub link above)
```

#### 569. `bundles/bloxd.io/main.js` (Changed code · before: `L16021-L16025` → after: `L50792-L51603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R50792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L50792-L51603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L50792-L51603) · [Before (L16021-L16025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16021-L16025)

```diff
-           let CD = !1;
-           const FD = [];
- 
-           function jD(DD) {
-             DD && !bD() && kD.h.setItem(TD, !0), VD()
+         },
+         hU = UU => {
+           if (!XU(UU)) return;
+           const pU = !UU.cancelBubble;
+           UU.stopPropagation(), pU && sU(UU)
+         },
+         DU = (UU, pU) => {
+           const aU = pU;
+           let EU = HU.get(UU);
+           return EU || (EU = new Set, HU.set(UU, EU)), EU.add(aU), document.addEventListener(UU, pU), () => {
+             EU.delete(aU), document.removeEventListener(UU, pU)
+           }
+         },
+         vU = UU => {
+           const pU = new PointerEvent("pointerdown", {
+             bubbles: !0
+ ... (796 more added lines; see GitHub link above)
```

#### 570. `bundles/bloxd.io/main.js` (Changed code · before: `L16027-L16032` → after: `L51605-L51658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R51605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L51605-L51658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L51605-L51658) · [Before (L16027-L16032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16027-L16032)

```diff
- 
-           function VD() {
-             if (!CD) {
-               CD = !0;
-               for (const ED of FD.splice(0)) try {
-                 ED()
+           let HU = !1;
+           const vU = () => {
+               HU = !0, void 0 !== dU && this.heldResources.get(dU) === aU && this.heldResources.delete(dU)
+             },
+             AU = {
+               progress: () => {
+                 HU || this.options.send(sU({
+                   kind: "progress",
+                   id: aU
+                 }))
+               },
+               ...void 0 === pU ? {} : {
+                 origin: pU
+               }
+             };
+           new Promise((UU => {
+ ... (38 more added lines; see GitHub link above)
```

#### 571. `bundles/bloxd.io/main.js` (Changed code · before: `L16034` → after: `L51660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R51660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L51660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L51660) · [Before (L16034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16034)

```diff
-                 console.error("Old Intel verdict listener failed", DD)
+                 console.error(`App bridge: a ${UU} listener threw:`, dU)
```

#### 572. `bundles/bloxd.io/main.js` (Changed code · before: `L16038-L16044` → after: `L51871-L52058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R51871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L51871-L52058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L51871-L52058) · [Before (L16038-L16044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16038-L16044)

```diff
- 
-           function eD(DD) {
-             CD ? DD() : FD.push(DD)
-           }
- 
-           function bD() {
-             return !0 === kD.h.getItem(TD)
+         },
+         NU = {
+           "ads.showBanner": "renderBanner",
+           "ads.hideBanner": "clearBanner",
+           "device.setOrientation": "setOrientation"
+         };
+ 
+       function LU(UU) {
+         return {
+           name: UU,
+           payload: EU.d.events[UU].payload
+         }
+       }
+       const GU = new Map([
+         ["notchSize", LU("device.safeArea")],
+         ["notificationPermission", LU("notifications.permission")],
+ ... (172 more added lines; see GitHub link above)
```

#### 573. `bundles/bloxd.io/main.js` (Changed code · before: `L16046-L16049` → after: `L52060-L52061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52060-L52061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52060-L52061) · [Before (L16046-L16049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16046-L16049)

```diff
- 
-           function WD() {
-             const DD = kD.h.getItem(vD);
-             return cD.j.includes(DD) ? DD : null
+           get appHello() {
+             return this.bridge.appHello
```

#### 574. `bundles/bloxd.io/main.js` (Changed code · before: `L16051-L16054` → after: `L52063-L52064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52063-L52064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52063-L52064) · [Before (L16051-L16054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16051-L16054)

```diff
- 
-           function wD() {
-             const DD = kD.h.getItem(sD);
-             return "number" === typeof DD && Number.isFinite(DD) ? DD : 0
+           get ready() {
+             return this.bridge.ready
```

#### 575. `bundles/bloxd.io/main.js` (Changed code · before: `L16056-L16060` → after: `L52066-L52067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52066-L52067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52066-L52067) · [Before (L16056-L16060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16056-L16060)

```diff
- 
-           function MD(DD, ED) {
-             kD.h.setItem(vD, DD), kD.h.setItem(nD, !ED);
-             const aD = "error" === DD || "timeout" === DD;
-             kD.h.setItem(sD, aD ? wD() + 1 : 0)
+           apply(UU, pU) {
+             this.switchedOff = (0, bU.o)(UU, pU)
```

#### 576. `bundles/bloxd.io/main.js` (Changed code · before: `L16062-L16064` → after: `L52069-L52070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52069-L52070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52069-L52070) · [Before (L16062-L16064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16062-L16064)

```diff
- 
-           function AD() {
-             return !0 === kD.h.getItem(nD)
+           isSwitchedOff(UU) {
+             return this.switchedOff.has(UU)
```

#### 577. `bundles/bloxd.io/main.js` (Changed code · before: `L16066-L16071` → after: `L52072-L52073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52072-L52073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52072-L52073) · [Before (L16066-L16071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16066-L16071)

```diff
- 
-           function PD() {
-             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mD.b.old_intel_webgpu_v1,
-               ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WD(),
-               aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wD();
-             return "old_intel_webgpu" !== DD ? "webgl2" : "pass" === ED ? "passed" : "misdraw" === ED || aD >= ID ? "failed" : "check"
+           supports(UU, pU) {
+             return !this.switchedOff.has(UU) && this.bridge.supports(UU, pU)
```

#### 578. `bundles/bloxd.io/main.js` (Changed code · before: `L16073-L16077` → after: `L52075-L52077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52075-L52077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52075-L52077) · [Before (L16073-L16077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16073-L16077)

```diff
- 
-           function ND() {
-             const DD = WD(),
-               ED = PD(void 0, DD);
-             return null === DD || "passed" !== ED && "failed" !== ED || yD(DD), ED
+           request(UU, pU) {
+             const aU = (0, nU.k)(UU);
+             return this.switchedOff.has(aU) && !rU(UU, pU) ? Promise.reject(new DU.e("unsupported", `${aU} is switched off in this app version`)) : this.bridge.request(UU, pU)
```

#### 579. `bundles/bloxd.io/main.js` (Changed code · before: `L16079-L16107` → after: `L52079-L52080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52079-L52080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52079-L52080) · [Before (L16079-L16107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16079-L16107)

```diff
- 
-           function GD(DD) {
-             return "webgl2" === DD ? "old_intel_driver" : "failed" === DD ? "old_intel_selftest" : null
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => vD,
-             d: () => yD,
-             e: () => nD,
-             g: () => uD
-           });
-           var cD = aD(788),
-             mD = aD(44),
-             kD = aD(795);
- 
-           function TD(DD) {
- ... (13 more removed lines; see GitHub link above)
+           emit(UU, pU) {
+             this.switchedOff.has((0, nU.k)(UU)) || this.bridge.emit(UU, pU)
```

#### 580. `bundles/bloxd.io/main.js` (Changed code · before: `L16109-L16120` → after: `L52082-L52083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52082-L52083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52082-L52083) · [Before (L16109-L16120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16109-L16120)

```diff
-           const vD = function() {
-             const DD = {};
-             for (const ED in kD.Ob) DD[ED] = TD(ED);
-             return DD
-           }();
- 
-           function nD(DD) {
-             const ED = kD.Ob[DD].bucketWeights;
-             return Object.entries(ED).some((DD => {
-               let [ED, aD] = DD;
-               return "control" !== ED && aD > 0
-             }))
+           on(UU, pU) {
+             return this.bridge.on(UU, pU)
```

#### 581. `bundles/bloxd.io/main.js` (Changed code · before: `L16122-L16125` → after: `L52085-L52086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52085-L52086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52085-L52086) · [Before (L16122-L16125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16122-L16125)

```diff
-           const sD = new Set;
- 
-           function ID(DD) {
-             return `ab_exposed_${DD}`
+           handle(UU, pU) {
+             this.bridge.handle(UU, pU)
```

#### 582. `bundles/bloxd.io/main.js` (Changed code · before: `L16127-L16129` → after: `L52088-L52091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52088-L52091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52088-L52091) · [Before (L16127-L16129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16127-L16129)

```diff
- 
-           function uD(DD) {
-             sD.has(DD) || (sD.add(DD), mD.h.setItem(ID(DD), !0))
+         }(JU),
+         kU = null !== yU && void 0 !== yU ? yU : new class {
+           constructor() {
+             this.appHello = null, this.ready = Promise.resolve()
```

#### 583. `bundles/bloxd.io/main.js` (Changed code · before: `L16131-L16133` → after: `L52093-L52094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52093-L52094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52093-L52094) · [Before (L16131-L16133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16131-L16133)

```diff
- 
-           function yD(DD) {
-             return sD.has(DD) || !0 === mD.h.getItem(ID(DD))
+           supports() {
+             return !1
```

#### 584. `bundles/bloxd.io/main.js` (Changed code · before: `L16135-L16142` → after: `L52096-L53217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52096-L53217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52096-L53217) · [Before (L16135-L16142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16135-L16142)

```diff
-         }, , , (DD, ED, aD) => {
-           function cD(DD, ED, aD) {
-             let cD = 0;
-             for (const kD in DD) cD += DD[kD];
-             let mD = 0;
-             for (const kD in DD)
-               if (mD += DD[kD], DD[kD] > 0 && ED <= mD / cD) return kD;
-             throw new Error(`Failed to determine A/B testing bucket: test key=${aD} user percentile=${ED} bucket weights=${JSON.stringify(DD)}`)
+           request() {
+             return Promise.reject(new DU.e("notInApp", "Not in the mobile app"))
+           }
+           emit() {}
+           on() {
+             return () => {}
+           }
+           handle() {}
+         };
+       window.onMessageFromRN = UU => {
+         let pU;
+         try {
+           pU = JSON.parse(UU)
+         } catch (cU) {
+           return void console.warn("App bridge: dropped a message that isn't JSON:", cU)
+         }
+ ... (1106 more added lines; see GitHub link above)
```

#### 585. `bundles/bloxd.io/main.js` (Changed code · before: `L16144-L16145` → after: `L53219-L54265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R53219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L53219-L54265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L53219-L54265) · [Before (L16144-L16145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16144-L16145)

```diff
-           aD.d(ED, {
-             b: () => cD
+           if ("hidden" === document.visibilityState) {
+             const UU = () => {
+               "visible" === document.visibilityState && (document.removeEventListener("visibilitychange", UU), this.reloadOutsideGame())
+             };
+             document.addEventListener("visibilitychange", UU), this.stopShownWait = () => {
+               document.removeEventListener("visibilitychange", UU)
+             }
+           } else this.waitForTurn()
+         }
+         reloadIfScheduled() {
+           this.isScheduled && this.reload()
+         }
+         get isReloading() {
+           return this.hasReloaded || this.wasRefused && (0, dU.t)()
+         }
+         reload() {
+ ... (1031 more added lines; see GitHub link above)
```

#### 586. `bundles/bloxd.io/main.js` (Changed code · before: `L16147-L16190` → after: `L54267-L55352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R54267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L54267-L55352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L54267-L55352) · [Before (L16147-L16190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16147-L16190)

```diff
-         }, , , , , , , (DD, ED, aD) => {
-           function cD(DD) {
-             return DD in zD
-           }
-           aD.d(ED, {
-             Ab: () => iD,
-             B: () => xD,
-             Db: () => uD,
-             F: () => CD,
-             Fb: () => vD,
-             G: () => KD,
-             I: () => yD,
-             Jb: () => mD,
-             M: () => MD,
-             Mb: () => sD,
-             N: () => PD,
- ... (28 more removed lines; see GitHub link above)
+         }), {
+           once: !0
+         })
+       }
+       let rp = 0,
+         Tp = null,
+         fp = hU.e;
+ 
+       function Wp(UU) {
+         if (!fp) return;
+         rp++;
+         const pU = () => {
+           rp--
+         };
+         if (UU.then(pU, pU), null === Tp) {
+           const UU = performance.now();
+ ... (1070 more added lines; see GitHub link above)
```

#### 587. `bundles/bloxd.io/main.js` (Changed code · before: `L16192-L16866` → after: `L55354-L56100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R55354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L55354-L56100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L55354-L56100) · [Before (L16192-L16866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16192-L16866)

```diff
-           const mD = "firefox_exempt",
-             kD = "unexposed",
-             TD = "not_new_device",
-             vD = new Set,
-             nD = "not_old_intel",
-             sD = "not_win_old_chromium",
-             ID = "not_loss_light",
-             uD = "not_vega",
-             yD = "not_iphone_lowmem",
-             SD = "not_ios_mid_frames",
-             CD = "not_ios_bloxd_web",
-             FD = "not_ipad_safari_bloxd",
-             jD = "not_party_home",
-             VD = "not_ios15_app",
-             eD = "not_ios_webkit15",
-             bD = "not_ios_model_workers",
- ... (659 more removed lines; see GitHub link above)
+           bU = !0 === await UU.getResult()
+         }
+         return {
+           accessToken: HU,
+           preferDiscordName: bU
+         }
+       }
+       async function fU(UU, pU) {
+         const aU = await hU.bloxdSdkManager.discordActivity();
+         await aU.authenticate(UU).catch((pU => {
+           if (!(0, sU.j)(pU) || !aU.isAuthenticatedWith(UU)) throw (0, vU.b)(pU), new rU.LoginFailError(XU.c.DISCORD, "auth:discordLoginFailedRetry", {
+             showPopup: !0
+           })
+         })), aU.setCachedAccessToken(UU), aU.setGuilds(pU);
+         const {
+           guildId: EU
+ ... (731 more added lines; see GitHub link above)
```

#### 588. `bundles/bloxd.io/main.js` (Changed code · before: `L16868-L16876` → after: `L56102-L56146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R56102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L56102-L56146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L56102-L56146) · [Before (L16868-L16876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16868-L16876)

```diff
-                 arms: {
-                   tomorrow_gift: {
-                     label: "Come-back gift",
-                     description: "A minute in, a card promises an Iron Pickaxe; a visit at least 12 hours later gives it."
-                   },
-                   control: {
-                     label: "No gift (current)",
-                     description: "Nothing promised."
-                   }
+                 children: AU ? (0, rU.h)((0, vU.d)(UU.entityName, bU)).map(((UU, pU) => (0, lU.jsxs)(EU.Fragment, {
+                   children: [pU > 0 && (0, lU.jsx)("wbr", {}), UU]
+                 }, pU))) : (0, vU.d)(UU.entityName, bU)
+               }), void 0 !== cU && UU.entityName === cU && VU]
+             }, hU);
+             if ("translationKey" in UU) return (0, lU.jsx)("div", {
+               className: `IndividualText ${aU}`,
+               children: qU(UU)
+             }, `${hU}|${UU.translationKey}`);
+             if ((0, HU.Yb)(UU)) return (0, lU.jsx)(zU, {
+               bar: UU
+             }, hU);
+             if ((0, HU.Wb)(UU)) return (0, lU.jsx)(IU, {
+               binding: UU
+             }, hU);
+             if ("icon" in UU || "item" in UU) {
+ ... (29 more added lines; see GitHub link above)
```

#### 589. `bundles/bloxd.io/main.js` (Changed code · before: `L16878-L17327` → after: `L56148-L58379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R56148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L56148-L58379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L56148-L58379) · [Before (L16878-L17327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L16878-L17327)

```diff
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["game_name_with_variation"],
-                 primaryMetric: "return_days_1_to_7"
-               },
-               ios_model_workers_v1: {
-                 name: "One model worker on the iPad app",
-                 summary: "Stopped 12-16: whether one 3D model worker, not two, cuts crashes on A-chip iPads in the iOS app; it read more, so two.",
-                 arms: {
-                   one: {
-                     label: "One model worker",
-                     description: "3D models build on one background worker, to save memory."
-                   },
-                   control: {
-                     label: "Two model workers (current)",
-                     description: "3D models build on two background workers, as before."
-                   }
- ... (434 more removed lines; see GitHub link above)
+                 onPointerDown: dU && (UU => {
+                   UU.preventDefault()
+                 }),
+                 onClick: dU && (() => {
+                   var UU;
+                   dU !== sU.f ? null === (UU = window.open(dU, "_blank")) || void 0 === UU || UU.focus() : (0, TU.b)("chatLink")
+                 }),
+                 children: MU
+               }, hU);
+               return KU ? (0, lU.jsxs)(EU.Fragment, {
+                 children: [CU, VU]
+               }, hU) : CU
+             }
+           }))
+         }) : null
+       }
+ ... (2216 more added lines; see GitHub link above)
```

#### 590. `bundles/bloxd.io/main.js` (Changed code · before: `L17329-L17332` → after: `L58381-L58384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58381-L58384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58381-L58384) · [Before (L17329-L17332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L17329-L17332)

```diff
-                 bucketWeights: {
-                   webgl_hold: 0,
-                   webgpu_packs_paused: 0,
-                   control: 1
+                 googlePlay: {
+                   store: "googlePlay",
+                   productId: `${UU.id}_sub`,
+                   basePlanId: aU
```

#### 591. `bundles/bloxd.io/main.js` (Changed code · before: `L17334-L17341` → after: `L58386-L58388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58386-L58388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58386-L58388) · [Before (L17334-L17341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L17334-L17341)

```diff
-                 recordCcuAnalytics: !0,
-                 extraLabelValues: [ND],
-                 primaryMetric: "visit_play_minutes"
-               },
-               inventory_character_v1: {
-                 bucketWeights: {
-                   control: 1,
-                   beside: 1
+                 xsolla: {
+                   store: "xsolla",
+                   planExternalId: XU
```

#### 592. `bundles/bloxd.io/main.js` (Changed code · before: `L17343-L17357` → after: `L58390-L58392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58390-L58392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58390-L58392) · [Before (L17343-L17357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L17343-L17357)

```diff
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["site_used"],
-                 ccuFromExposure: !0,
-                 primaryMetric: "visit_play_minutes",
-                 name: "Your character in the inventory",
-                 summary: "Whether showing the player's own character, in their skin and armour, beside the inventory makes them play longer.",
-                 arms: {
-                   control: {
-                     label: "Current inventory",
-                     description: "The inventory as today, with no character."
-                   },
-                   beside: {
-                     label: "Beside the inventory",
-                     description: "Your character stands beside the panels on every screen, chests and workbenches too, where there's room."
-                   }
+                 testStore: {
+                   store: "testStore",
+                   productId: XU
```

#### 593. `bundles/bloxd.io/main.js` (Changed code · before: `L17360-L18116` → after: `L58395-L58397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58395-L58397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58395-L58397) · [Before (L17360-L18116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L17360-L18116)

```diff
-               pvr_app_picture_v1: {
-                 name: "Picture sharpness in the Android app on PowerVR",
-                 summary: "In the Android app on PowerVR graphics chips, whether a coarser picture, or one that stays the same, makes players play longer.",
-                 arms: {
-                   coarser: {
-                     label: "Coarser pixels",
-                     description: "The game draws one pixel size coarser than it would, all session."
-                   },
-                   steady: {
-                     label: "One steady sharpness",
-                     description: "The game picks a sharpness in the first minutes of play and keeps it for a week."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "The picture's sharpness steps down and back up as before."
-                   }
- ... (741 more removed lines; see GitHub link above)
+               subscriptionGroup: {
+                 id: `${UU.id}_sub`,
+                 level: 1
```

#### 594. `bundles/bloxd.io/main.js` (Changed code · before: `L18118-L18127` → after: `L58399-L58465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58399-L58465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58399-L58465) · [Before (L18118-L18127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18118-L18127)

```diff
-               y8: {
-                 enabled: !1,
-                 showPrivacyPolicy: !1,
-                 adConfig: {
-                   playPrerollOnJoin: !1,
-                   showRewardedAds: !1,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               displayName: `${CU(UU.id)} SuperGems every ${cU}`,
+               chargePeriod: EU,
+               usdListPrice: UU.usdListPrice
+             }
+           }))
+         })),
+         TU = new Map(nU.flatMap((UU => MU.map((pU => {
+           let {
+             period: aU
+           } = pU;
+           return [KU(UU.id, aU), {
+             packId: UU.id,
+             period: aU
+           }]
+         })))));
+ 
+ ... (51 more added lines; see GitHub link above)
```

#### 595. `bundles/bloxd.io/main.js` (Changed code · before: `L18129-L18138` → after: `L58467-L58470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58467-L58470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58467-L58470) · [Before (L18129-L18138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18129-L18138)

```diff
-               gamemonetize: {
-                 enabled: !1,
-                 showPrivacyPolicy: !1,
-                 adConfig: {
-                   playPrerollOnJoin: !0,
-                   showRewardedAds: !1,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               googlePlay: {
+                 store: "googlePlay",
+                 productId: `member_cores_${aU}`,
+                 basePlanId: EU.id
```

#### 596. `bundles/bloxd.io/main.js` (Changed code · before: `L18140-L18149` → after: `L58472-L58474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58472-L58474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58472-L58474) · [Before (L18140-L18149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18140-L18149)

```diff
-               gamedistribution: {
-                 enabled: !1,
-                 showPrivacyPolicy: !1,
-                 adConfig: {
-                   playPrerollOnJoin: !1,
-                   showRewardedAds: !1,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               xsolla: {
+                 store: "xsolla",
+                 planExternalId: pU
```

#### 597. `bundles/bloxd.io/main.js` (Changed code · before: `L18151-L18160` → after: `L58476-L58540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58476-L58540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58476-L58540) · [Before (L18151-L18160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18151-L18160)

```diff
-               yandex: {
-                 enabled: !1,
-                 showPrivacyPolicy: !1,
-                 adConfig: {
-                   playPrerollOnJoin: !1,
-                   showRewardedAds: !1,
-                   canUseBanners: !1,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               testStore: {
+                 store: "testStore",
+                 productId: pU
+               }
+             },
+             subscriptionGroup: {
+               id: RU,
+               level: aU,
+               upgradesInPlace: !0
+             },
+             displayName: `${zU(aU)} (${EU.id})`,
+             chargePeriod: EU.chargePeriod,
+             usdListPrice: EU.usdCentsPerCore * aU / 100
+           }
+         })),
+         uU = ["bloxd"],
+ ... (49 more added lines; see GitHub link above)
```

#### 598. `bundles/bloxd.io/main.js` (Changed code · before: `L18162-L18171` → after: `L58542-L58545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58542-L58545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58542-L58545) · [Before (L18162-L18171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18162-L18171)

```diff
-               discord: {
-                 enabled: !0,
-                 showPrivacyPolicy: !0,
-                 adConfig: {
-                   playPrerollOnJoin: !1,
-                   showRewardedAds: !1,
-                   canUseBanners: !1,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               googlePlay: {
+                 store: "googlePlay",
+                 productId: "super_rank",
+                 basePlanId: "monthly"
```

#### 599. `bundles/bloxd.io/main.js` (Changed code · before: `L18173-L18182` → after: `L58547-L58549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58547-L58549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58547-L58549) · [Before (L18173-L18182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18173-L18182)

```diff
-               coolmathgames: {
-                 enabled: !0,
-                 showPrivacyPolicy: !1,
-                 adConfig: {
-                   playPrerollOnJoin: !0,
-                   showRewardedAds: !1,
-                   canUseBanners: !1,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               xsolla: {
+                 store: "xsolla",
+                 planExternalId: "super_rank_monthly"
```

#### 600. `bundles/bloxd.io/main.js` (Changed code · before: `L18184-L18193` → after: `L58551-L58570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58551-L58570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58551-L58570) · [Before (L18184-L18193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18184-L18193)

```diff
-               mobileIos: {
-                 enabled: !0,
-                 showPrivacyPolicy: !1,
-                 adConfig: {
-                   playPrerollOnJoin: !0,
-                   showRewardedAds: !0,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               testStore: {
+                 store: "testStore",
+                 productId: "super_rank_monthly"
+               }
+             },
+             subscriptionGroup: {
+               id: "ranks",
+               level: 1
+             },
+             displayName: "Super Rank (monthly)",
+             chargePeriod: dU,
+             usdListPrice: 3.99
+           }, {
+             id: "hyper_rank_monthly",
+             type: "subscription",
+             entitlementIds: ["hyper_rank"],
+ ... (4 more added lines; see GitHub link above)
```

#### 601. `bundles/bloxd.io/main.js` (Changed code · before: `L18195-L18204` → after: `L58572-L58575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58572-L58575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58572-L58575) · [Before (L18195-L18204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18195-L18204)

```diff
-               mobileAndroid: {
-                 enabled: !0,
-                 showPrivacyPolicy: !0,
-                 adConfig: {
-                   playPrerollOnJoin: !0,
-                   showRewardedAds: !0,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               googlePlay: {
+                 store: "googlePlay",
+                 productId: "hyper_rank",
+                 basePlanId: "monthly"
```

#### 602. `bundles/bloxd.io/main.js` (Changed code · before: `L18206-L18215` → after: `L58577-L58579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58577-L58579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58577-L58579) · [Before (L18206-L18215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18206-L18215)

```diff
-               msnPlay: {
-                 enabled: !0,
-                 showPrivacyPolicy: !0,
-                 adConfig: {
-                   playPrerollOnJoin: !1,
-                   showRewardedAds: !0,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !1
-                 }
+               xsolla: {
+                 store: "xsolla",
+                 planExternalId: "hyper_rank_monthly"
```

#### 603. `bundles/bloxd.io/main.js` (Changed code · before: `L18217-L18225` → after: `L58581-L58584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58581-L58584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58581-L58584) · [Before (L18217-L18225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18217-L18225)

```diff
-               desktopMicrosoftStore: {
-                 enabled: !0,
-                 showPrivacyPolicy: !0,
-                 adConfig: {
-                   playPrerollOnJoin: !0,
-                   showRewardedAds: !0,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
+               discord: {
+                 store: "discord",
+                 skuIdByApp: {
+                   production: "1578364108422647899"
```

#### 604. `bundles/bloxd.io/main.js` (Changed code · before: `L18228-L18237` → after: `L58587-L58589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58587-L58589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58587-L58589) · [Before (L18228-L18237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18228-L18237)

```diff
-               gxGames: {
-                 enabled: !0,
-                 showPrivacyPolicy: !0,
-                 adConfig: {
-                   playPrerollOnJoin: !1,
-                   showRewardedAds: !1,
-                   canUseBanners: !1,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               testStore: {
+                 store: "testStore",
+                 productId: "hyper_rank_monthly"
```

#### 605. `bundles/bloxd.io/main.js` (Changed code · before: `L18240-L18246` → after: `L58592-L58606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58592-L58606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58592-L58606) · [Before (L18240-L18246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18240-L18246)

```diff
-             CD = {
-               ...SD,
-               minijuegos: {
-                 enabled: !0
-               },
-               playground123: {
-                 enabled: !0
+             subscriptionGroup: {
+               id: "ranks",
+               level: 2
+             },
+             displayName: "Hyper Rank (monthly)",
+             chargePeriod: dU,
+             usdListPrice: 11.99
+           }, {
+             id: sU,
+             type: "subscription",
+             entitlementIds: ["hyper_rank"],
+             storeProducts: {
+               appStore: {
+                 store: "appStore",
+                 productId: sU
```

#### 606. `bundles/bloxd.io/main.js` (Changed code · before: `L18248-L18249` → after: `L58608-L58611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58608-L58611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58608-L58611) · [Before (L18248-L18249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18248-L18249)

```diff
-               nowgg: {
-                 enabled: !0
+               googlePlay: {
+                 store: "googlePlay",
+                 productId: "hyper_rank",
+                 basePlanId: "weekly"
```

#### 607. `bundles/bloxd.io/main.js` (Changed code · before: `L18251-L18252` → after: `L58613-L58615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58613-L58615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58613-L58615) · [Before (L18251-L18252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18251-L18252)

```diff
-               crazyGamesNinetyNineNightsBundle: {
-                 enabled: !0
+               xsolla: {
+                 store: "xsolla",
+                 planExternalId: sU
```

#### 608. `bundles/bloxd.io/main.js` (Changed code · before: `L18254-L18255` → after: `L58617-L58619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58617-L58619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58617-L58619) · [Before (L18254-L18255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18254-L18255)

```diff
-               viverse: {
-                 enabled: !0
+               testStore: {
+                 store: "testStore",
+                 productId: sU
```

#### 609. `bundles/bloxd.io/main.js` (Changed code · before: `L18258-L18306` → after: `L58622-L58638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58622-L58638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58622-L58638) · [Before (L18258-L18306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18258-L18306)

```diff
-             FD = mD.ib.filter((DD => SD[DD].enabled)),
-             jD = mD.mb.filter((DD => CD[DD].enabled)),
-             VD = "siteUsed",
-             eD = "subsiteUsed",
-             bD = "siteUsed";
- 
-           function WD(DD) {
-             return mD.t.includes(DD) && SD[DD].enabled
-           }
-           const wD = function() {
-             let DD = "bloxd";
-             const ED = (0, vD.b)();
-             if (null !== ED) {
-               TD.currentUrl.removeSearchParam(VD);
-               const DD = "ios" === ED.platform ? "mobileIos" : "mobileAndroid";
-               return kD.j.setItem(bD, DD), DD
- ... (33 more removed lines; see GitHub link above)
+             subscriptionGroup: {
+               id: "ranks",
+               level: 2
+             },
+             displayName: "Hyper Rank (7 days)",
+             chargePeriod: HU,
+             usdListPrice: 7.99
+           }, ...BU],
+           offerings: [{
+             id: "premium_currency",
+             packages: nU.map((UU => {
+               let {
+                 id: pU
+               } = UU;
+               return {
+                 id: pU,
+ ... (1 more added lines; see GitHub link above)
```

#### 610. `bundles/bloxd.io/main.js` (Changed code · before: `L18308-L18432` → after: `L58640-L58665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58640-L58665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58640-L58665) · [Before (L18308-L18432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18308-L18432)

```diff
-               return DD
-             }(wD),
-             AD = function() {
-               const DD = ID();
-               return !(yD(DD) || -1 !== DD.indexOf("localhost:") || -1 !== DD.indexOf("https://bloxdhop") || -1 !== DD.indexOf("https://www.bloxdhop") || -1 !== DD.indexOf("bloxd.io") || -1 !== DD.indexOf("192.168") || !(0, nD.d)() && (0, cD.n)(function(DD) {
-                 try {
-                   return new URL(DD).hostname
-                 } catch {
-                   return ""
-                 }
-               }(DD)))
-             }();
- 
-           function PD() {
-             return "discord" === wD
-           }
- ... (109 more removed lines; see GitHub link above)
+             }))
+           }, {
+             id: "hyper_rank",
+             packages: [{
+               id: "$rc_monthly",
+               productId: "hyper_rank_monthly"
+             }]
+           }, {
+             id: "hyper_rank_weekly_test",
+             packages: [{
+               id: "$rc_weekly",
+               productId: sU
+             }, {
+               id: "$rc_monthly",
+               productId: "hyper_rank_monthly"
+             }]
+ ... (10 more added lines; see GitHub link above)
```

#### 611. `bundles/bloxd.io/main.js` (Changed code · before: `L18481-L18487` → after: `L58668-L58701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58668-L58701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58668-L58701) · [Before (L18481-L18487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18481-L18487)

```diff
-           }
- 
-           function sD(DD, ED) {
-             return "bigint" === typeof ED ? ED.toString() : ED
-           }
- 
-           function ID(DD) {
+           }))), {
+             id: RU,
+             packages: BU.map((UU => {
+               let {
+                 id: pU
+               } = UU;
+               return {
+                 id: pU,
+                 productId: pU
+               }
+             }))
+           }, {
+             id: "supergem_gift_cards",
+             packages: NU.map((UU => {
+               let {
+                 id: pU
+ ... (18 more added lines; see GitHub link above)
```

#### 612. `bundles/bloxd.io/main.js` (Changed code · before: `L18489-L18495` → after: `L58703-L58890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58703-L58890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58703-L58890) · [Before (L18489-L18495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18489-L18495)

```diff
-               get value() {
-                 {
-                   const ED = DD();
-                   return Object.defineProperty(this, "value", {
-                     value: ED
-                   }), ED
-                 }
+               id: pU,
+               offeringId: pU
+             }
+           })), {
+             id: FU,
+             offeringId: RU
+           }, {
+             id: "giftCardPage",
+             offeringId: "supergem_gift_cards"
+           }]
+         }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => cU,
+         g: () => XU,
+         i: () => HU,
+ ... (172 more added lines; see GitHub link above)
```

#### 613. `bundles/bloxd.io/main.js` (Changed code · before: `L18499-L18522` → after: `L59726-L59787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R59726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L59726-L59787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L59726-L59787) · [Before (L18499-L18522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18499-L18522)

```diff
- 
-           function uD(DD) {
-             return null === DD || void 0 === DD
-           }
- 
-           function yD(DD) {
-             const ED = DD.startsWith("^") ? 1 : 0,
-               aD = DD.endsWith("$") ? DD.length - 1 : DD.length;
-             return DD.slice(ED, aD)
-           }
-           const SD = Symbol("evaluating");
- 
-           function CD(DD, ED, aD) {
-             let cD;
-             Object.defineProperty(DD, ED, {
-               get() {
- ... (8 more removed lines; see GitHub link above)
+         }), [pU, hU, EU]), pU ? void 0 !== hU ? YU(UU, EU, hU) : HU ? [] : null : null
+       }
+ 
+       function xU(UU) {
+         var pU;
+         const {
+           showProgressUpdateMessage: aU,
+           linkOnly: EU = !1,
+           onPress: cU
+         } = UU, XU = ZU(UU);
+         return null !== (pU = null === XU || void 0 === XU ? void 0 : XU.map((UU => {
+           var pU;
+           return (0, lU.jsx)(qU.d, {
+             userContextType: UU,
+             showProgressUpdateMessage: aU,
+             operation: EU ? sU.SetUserContextOp.LINK : sU.SetUserContextOp.LOGIN,
+ ... (46 more added lines; see GitHub link above)
```

#### 614. `bundles/bloxd.io/main.js` (Changed code · before: `L18525-L18527` → after: `L59873-L59883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R59873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L59873-L59883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L59873-L59883) · [Before (L18525-L18527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18525-L18527)

```diff
- 
-           function FD(DD, ED, aD) {
-             Object.defineProperty(DD, ED, {
+           case "choice":
+             return {
+               value: pU
+             };
+           case "multi": {
+             const aU = "" === pU ? [] : pU.split("~"),
+               EU = new Set(UU.options.map((UU => UU.value))),
+               cU = aU.filter((UU => !EU.has(UU)));
+             let XU = [...new Set(aU.filter((UU => EU.has(UU))))],
+               dU = cU.length ? `dropped unknown ${cU.join(", ")}` : void 0;
+             return void 0 !== UU.max && XU.length > UU.max && (XU = XU.slice(0, UU.max), dU = `${dU?dU+"; ":""}kept the first ${UU.max}`), {
```

#### 615. `bundles/bloxd.io/main.js` (Changed code · before: `L18529-L18540` → after: `L59885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R59885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L59885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L59885) · [Before (L18529-L18540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18529-L18540)

```diff
-               writable: !0,
-               enumerable: !0,
-               configurable: !0
-             })
-           }
- 
-           function jD() {
-             const DD = {};
-             for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
-             for (const mD of aD) {
-               const ED = Object.getOwnPropertyDescriptors(mD);
-               Object.assign(DD, ED)
+               warning: dU
```

#### 616. `bundles/bloxd.io/main.js` (Changed code · before: `L18544-L18554` → after: `L59888-L59898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R59888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L59888-L59898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L59888-L59898) · [Before (L18544-L18554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18544-L18554)

```diff
-           const VD = "captureStackTrace" in Error ? Error.captureStackTrace : function() {};
- 
-           function eD(DD) {
-             return "object" === typeof DD && null !== DD && !Array.isArray(DD)
-           }
-           ID((() => {
-             if ("undefined" !== typeof navigator && navigator?.userAgent?.includes("Cloudflare")) return !1;
-             try {
-               return new Function(""), !0
-             } catch (DD) {
-               return !1
+           case "slider": {
+             const aU = Number(pU);
+             if ("" === pU.trim() || !Number.isFinite(aU)) return {
+               warning: `"${pU}" is not a number`
+             };
+             const cU = (0, EU.d)(UU, aU);
+             return cU === aU ? {
+               value: cU
+             } : {
+               value: cU,
+               warning: `${pU} moved to ${cU} (${UU.min}-${UU.max}, step ${UU.step})`
```

#### 617. `bundles/bloxd.io/main.js` (Changed code · before: `L18577-L18586` → after: `L59901-L59904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R59901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L59901-L59904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L59901-L59904) · [Before (L18577-L18586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18577-L18586)

```diff
- 
-           function AD(DD) {
-             const ED = DD;
-             if (!ED) return {};
-             if ("string" === typeof ED) return {
-               error: () => ED
-             };
-             if (void 0 !== ED?.message) {
-               if (void 0 !== ED?.error) throw new Error("Cannot specify both `message` and `error` params");
-               ED.error = ED.message
+           case "colour": {
+             let UU = pU.replace(/^#/, "").toLowerCase();
+             return /^[0-9a-f]{3}$/.test(UU) && (UU = UU.replace(/./g, (UU => UU + UU))), {
+               value: "#" + UU
```

#### 618. `bundles/bloxd.io/main.js` (Changed code · before: `L18593` → after: `L59907-L59915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R59907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L59907-L59915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L59907-L59915) · [Before (L18593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18593)

```diff
-           Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER, Number.MAX_VALUE, Number.MAX_VALUE;
+           case "text":
+             return void 0 !== UU.maxLength && pU.length > UU.maxLength ? {
+               value: pU.slice(0, UU.maxLength),
+               warning: `cut to ${UU.maxLength} characters`
+             } : {
+               value: pU
+             }
+         }
+       }
```

#### 619. `bundles/bloxd.io/main.js` (Changed code · before: `L18595-L18600` → after: `L59917-L60107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R59917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L59917-L60107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L59917-L60107) · [Before (L18595-L18600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18595-L18600)

```diff
-           function PD(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-             if (!0 === DD.aborted) return !0;
-             for (let aD = ED; aD < DD.issues.length; aD++)
-               if (!0 !== DD.issues[aD]?.continue) return !0;
-             return !1
+       function HU(UU, pU, aU) {
+         let dU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+         const HU = {};
+         for (const [cU, XU] of Object.entries(aU)) HU[cU] = (0, EU.g)(XU);
+         const sU = `${cU}${UU.id}`,
+           hU = pU.get(sU);
+         if (null !== hU) {
+           var DU;
+           const pU = null === (DU = UU.presets) || void 0 === DU ? void 0 : DU.find((UU => UU.id === hU));
+           if (pU)
+             for (const [aU, cU] of Object.entries(pU.values)) aU in UU.options && (HU[aU] = (0, EU.g)(cU));
+           else dU(`po.${UU.id}=${hU}: no such preset`)
+         }
+         return pU.forEach(((pU, aU) => {
+           if (!aU.startsWith(sU + ".")) return;
+           const EU = aU.slice(sU.length + 1),
+ ... (175 more added lines; see GitHub link above)
```

#### 620. `bundles/bloxd.io/main.js` (Changed code · before: `L18602-L18604` → after: `L60109-L61184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R60109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L60109-L61184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L60109-L61184) · [Before (L18602-L18604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18602-L18604)

```diff
- 
-           function ND(DD, ED) {
-             return ED.map((ED => {
+         }), [UU, pU, aU]), pU && XU
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => dU,
+         f: () => HU
+       });
+       var EU = aU(1243),
+         cU = aU(2395);
+       const XU = new Map([
+         [EU.c.GOOGLE, "google"],
+         [EU.c.APPLE, "apple"]
+       ]);
+ 
+       function dU(UU) {
+         const pU = XU.get(UU);
+ ... (1060 more added lines; see GitHub link above)
```

#### 621. `bundles/bloxd.io/main.js` (Changed code · before: `L18606-L18607` → after: `L61186-L61437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R61186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L61186-L61437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L61186-L61437) · [Before (L18606-L18607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18606-L18607)

```diff
-               return (aD = ED).path ?? (aD.path = []), ED.path.unshift(DD), ED
-             }))
+               null === (pU = (0, VU.i)(UU.payload.notice)) || void 0 === pU || pU()
+           }
+         };
+         return (0, DU.createPortal)((0, FU.jsxs)(GU.e, {
+           level: 3,
+           size: "medium",
+           surface: "panel",
+           className: XU()("NotificationTray", {
+             NotificationTrayPositioned: null !== RU
+           }),
+           ref: cU,
+           style: {
+             left: `${null!==(pU=null===RU||void 0===RU?void 0:RU.left)&&void 0!==pU?pU:sU.left}px`,
+             top: `${null!==(aU=null===RU||void 0===RU?void 0:RU.top)&&void 0!==aU?aU:sU.bottom}px`
+           },
+           children: [(0, FU.jsxs)("div", {
+ ... (236 more added lines; see GitHub link above)
```

#### 622. `bundles/bloxd.io/main.js` (Changed code · before: `L18610-L18611` → after: `L61443-L62519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R61443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L61443-L62519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L61443-L62519) · [Before (L18610-L18611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18610-L18611)

```diff
-           function GD(DD) {
-             return "string" === typeof DD ? DD : DD?.message
+       function bU(UU) {
+         return new Promise((pU => {
+           const aU = aU => {
+               clearTimeout(cU), MU.removeSubscriber(EU), aU && HU.k.announceNotification(UU), pU()
+             },
+             EU = () => {
+               MU.getState().notifications.some((pU => pU.id === UU.id)) && aU(!0)
+             },
+             cU = setTimeout((() => {
+               aU(!1)
+             }), VU);
+           MU.addSubscriber(EU), MU.refresh()
+         }))
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+ ... (1061 more added lines; see GitHub link above)
```

#### 623. `bundles/bloxd.io/main.js` (Changed code · before: `L18613-L18615` → after: `L62521-L62695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R62521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L62521-L62695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L62521-L62695) · [Before (L18613-L18615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18613-L18615)

```diff
- 
-           function tD(DD, ED, aD) {
-             const cD = {
+         }), [pU, hU, aU, cU]), null === HU ? (0, TU.jsx)(fU, {
+           title: XU("accountRecovery:findTitle"),
+           children: (0, TU.jsx)(IU.c, {})
+         }) : (0, TU.jsx)(fU, {
+           title: XU("accountRecovery:findTitle"),
+           error: HU,
+           children: (0, TU.jsx)(dU.c, {
+             className: "AccountRecoveryPrimary",
+             padDefaultFocus: !0,
+             onClick: () => {
+               sU(null), DU(hU + 1)
+             },
+             children: XU("general:tryAgain")
+           })
+         })
+       }
+ ... (159 more added lines; see GitHub link above)
```

#### 624. `bundles/bloxd.io/main.js` (Changed code · before: `L18617` → after: `L62697-L62970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R62697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L62697-L62970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L62697-L62970) · [Before (L18617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18617)

```diff
-               path: DD.path ?? []
+               accounts: EU
+             },
+             byStoreAccount: pU
+           }) : pU ? lU() : ((0, RU.c)(), IU())
+         }), [aU, IU, lU]), YU = (0, EU.useCallback)((UU => {
+           "ok" in UU && null !== UU.ok ? BU(UU.ok, !0) : "ok" in UU ? lU("noAppleMatch") : "unavailable" === UU.error ? rU({
+             kind: "email",
+             error: "unavailable",
+             email: ""
+           }) : lU("appleCheckFailed")
+         }), [BU, lU]);
+         switch (CU.kind) {
+           case "storeAccount":
+             return (0, TU.jsx)(uU, {
+               onChecked: YU
+             });
+ ... (258 more added lines; see GitHub link above)
```

#### 625. `bundles/bloxd.io/main.js` (Changed code · before: `L18619-L18621` → after: `L62972-L62979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R62972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L62972-L62979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L62972-L62979) · [Before (L18619-L18621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18619-L18621)

```diff
-             if (!DD.message) {
-               const mD = GD(DD.inst?._zod.def?.error?.(DD)) ?? GD(ED?.error?.(DD)) ?? GD(aD.customError?.(DD)) ?? GD(aD.localeError?.(DD)) ?? "Invalid input";
-               cD.message = mD
+             try {
+               ({
+                 token: EU
+               } = await this.askAppCheckToken())
+             } catch (XU) {
+               return XU instanceof KU.e && "failed" === XU.code ? console.warn("The app couldn't get an App Check token for its store account:", XU) : console.error("Failed to get an App Check token for the store account:", XU), {
+                 error: "appleCheckFailed"
+               }
```

#### 626. `bundles/bloxd.io/main.js` (Changed code · before: `L18623` → after: `L62981-L62984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R62981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L62981-L62984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L62981-L62984) · [Before (L18623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18623)

```diff
-             return delete cD.inst, delete cD.continue, ED?.reportInput || delete cD.input, cD
+             const cU = await this.api.storeAccount(pU, aU, UU, EU);
+             return "ok" in cU && 0 === cU.ok.accounts.length ? {
+               ok: null
+             } : cU
```

#### 627. `bundles/bloxd.io/main.js` (Changed code · before: `L18626-L18627` → after: `L63335-L75511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R63335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L63335-L75511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L63335-L75511) · [Before (L18626-L18627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18626-L18627)

```diff
-           function KD(DD) {
-             return Array.isArray(DD) ? "array" : "string" === typeof DD ? "string" : "unknown"
+       function CU() {
+         const UU = (0, EU.useRef)(!1),
+           pU = (0, EU.useCallback)((pU => {
+             let {
+               currentLocation: aU,
+               nextLocation: EU,
+               historyAction: XU
+             } = pU;
+             return !(aU.pathname === EU.pathname && aU.search === EU.search || !HU.gameBridge.latest("connectedGame").replay) && (UU.current = XU === cU.f.Pop, !0)
+           }), []),
+           aU = (0, XU.o)(pU);
+         (0, EU.useEffect)((() => {
+           if ("blocked" !== aU.state) return;
+           const {
+             pathname: pU,
+             search: EU,
+ ... (12161 more added lines; see GitHub link above)
```

#### 628. `bundles/bloxd.io/main.js` (Changed code · before: `L18629-L18650` → after: `L75513-L76076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R75513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L75513-L76076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L75513-L76076) · [Before (L18629-L18650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18629-L18650)

```diff
-           const HD = (DD, ED) => {
-               DD.name = "$ZodError", Object.defineProperty(DD, "_zod", {
-                 value: DD._zod,
-                 enumerable: !1
-               }), Object.defineProperty(DD, "issues", {
-                 value: ED,
-                 enumerable: !1
-               }), DD.message = JSON.stringify(ED, sD, 2), Object.defineProperty(DD, "toString", {
-                 value: () => DD.message,
-                 enumerable: !1
-               })
-             },
-             QD = cD("$ZodError", HD),
-             rD = cD("$ZodError", HD, {
-               Parent: Error
-             });
- ... (6 more removed lines; see GitHub link above)
+         },
+         shoes: {
+           shoes_none: {
+             previewTex: "shoes_none_preview",
+             cosmeticPack: "default",
+             texture: "shoes_none"
+           },
+           ...vU("shoes_0", "default", 0, "shoes"),
+           ...vU("shoes_1", "default", 1, "shoes"),
+           ...vU("shoes_2", "default", 2, "shoes"),
+           ...vU("shoes_3", "y2k", 3, "shoes", [{
+             modelGlb: "y2k_set_1_attachable",
+             modelNode: "LegLeftMesh_foot",
+             destNode: "LegLeftMesh",
+             hideOnArmourPartsEquip: ["Boots"]
+           }, {
+ ... (548 more added lines; see GitHub link above)
```

#### 629. `bundles/bloxd.io/main.js` (Changed code · before: `L18652-L18810` → after: `L76078-L76345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76078-L76345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76078-L76345) · [Before (L18652-L18810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18652-L18810)

```diff
- 
-           function BD(DD) {
-             const ED = [],
-               aD = [...DD.issues].sort(((DD, ED) => (DD.path ?? []).length - (ED.path ?? []).length));
-             for (const cD of aD) ED.push(`\u2716 ${cD.message}`), cD.path?.length && ED.push(`  \u2192 at ${qD(cD.path)}`);
-             return ED.join("\n")
-           }
-           const JD = DD => (ED, aD, cD, kD) => {
-               const TD = cD ? Object.assign(cD, {
-                   async: !1
-                 }) : {
-                   async: !1
-                 },
-                 nD = ED._zod.run({
-                   value: aD,
-                   issues: []
- ... (143 more removed lines; see GitHub link above)
+         },
+         eyebrows: {
+           eyebrows_none: {
+             cosmeticPack: "development",
+             texture: "eyebrows_none"
+           },
+           eyebrows_0: {
+             cosmeticPack: "default",
+             texture: "eyebrows_0",
+             previewTex: "eyebrows_0_preview",
+             clientIdx: 300
+           },
+           ...vU("eyebrows_1", "default", 1, "head"),
+           ...vU("eyebrows_2", "default", 0, "head"),
+           ...vU("eyebrows_3", "default", 2, "head"),
+           eyebrows_4: {
+ ... (252 more added lines; see GitHub link above)
```

#### 630. `bundles/bloxd.io/main.js` (Changed code · before: `L18812-L18845` → after: `L76347-L76424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76347-L76424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76347-L76424) · [Before (L18812-L18845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18812-L18845)

```diff
-             }));
-           const ZD = {
-               major: 4,
-               minor: 3,
-               patch: 6
-             },
-             OD = cD("$ZodType", ((DD, ED) => {
-               var aD;
-               DD ?? (DD = {}), DD._zod.def = ED, DD._zod.bag = DD._zod.bag || {}, DD._zod.version = ZD;
-               const cD = [...DD._zod.def.checks ?? []];
-               DD._zod.traits.has("$ZodCheck") && cD.unshift(DD);
-               for (const mD of cD)
-                 for (const ED of mD._zod.onattach) ED(DD);
-               if (0 === cD.length)(aD = DD._zod).deferred ?? (aD.deferred = []), DD._zod.deferred?.push((() => {
-                 DD._zod.run = DD._zod.parse
-               }));
- ... (18 more removed lines; see GitHub link above)
+             }
+           }
+         }
+       };
+       for (const [fU, WU] of Object.entries(DU)) Object.assign(KU[fU], WU);
+       let VU = 0;
+       for (const fU of Object.keys(KU)) {
+         if (!(0, hU.f)(fU)) continue;
+         const UU = KU[fU];
+         for (const pU in UU) {
+           const aU = dU[pU];
+           aU && (UU[pU].atlasIdx = aU.atlasIdx, UU[pU].uOffset = aU.uOffset, UU[pU].vOffset = aU.vOffset), UU[pU].idx = VU++
+         }
+       }
+ 
+       function bU(UU) {
+ ... (62 more added lines; see GitHub link above)
```

#### 631. `bundles/bloxd.io/main.js` (Changed code · before: `L18847-L18854` → after: `L76426-L76448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76426-L76448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76426-L76448) · [Before (L18847-L18854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18847-L18854)

```diff
-                     return cD ? cD.then((() => DD)) : DD
-                   },
-                   aD = (aD, kD, TD) => {
-                     if (PD(aD)) return aD.aborted = !0, aD;
-                     const vD = ED(kD, cD, TD);
-                     if (vD instanceof Promise) {
-                       if (!1 === TD.async) throw new mD;
-                       return vD.then((ED => DD._zod.parse(ED, TD)))
+                   }
+                 },
+                 LeftArm: {
+                   rotation: {
+                     .25: {
+                       post: [0, 0, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .5: {
+                       post: [-7.5, 0, 15],
+                       lerp_mode: "catmullrom"
+                     },
+                     1.75: {
+                       post: [-13.0477, -.3624, 13.3571],
+                       lerp_mode: "catmullrom"
+                     },
+ ... (7 more added lines; see GitHub link above)
```

#### 632. `bundles/bloxd.io/main.js` (Changed code · before: `L18870-L18873` → after: `L76451-L76493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76451-L76493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76451-L76493) · [Before (L18870-L18873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18870-L18873)

```diff
-                   const vD = DD._zod.parse(kD, TD);
-                   if (vD instanceof Promise) {
-                     if (!1 === TD.async) throw new mD;
-                     return vD.then((DD => ED(DD, cD, TD)))
+                 },
+                 RightArm: {
+                   rotation: {
+                     "0.0": {
+                       post: [0, 0, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .5: {
+                       post: [180, 0, 45],
+                       lerp_mode: "catmullrom"
+                     },
+                     .75: {
+                       post: [180, 0, 17.5],
+                       lerp_mode: "catmullrom"
+                     },
+                     "1.0": {
+ ... (27 more added lines; see GitHub link above)
```

#### 633. `bundles/bloxd.io/main.js` (Changed code · before: `L18878-L18892` → after: `L76497-L76531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76497-L76531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76497-L76531) · [Before (L18878-L18892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18878-L18892)

```diff
-               CD(DD, "~standard", (() => ({
-                 validate: ED => {
-                   try {
-                     const aD = xD(DD, ED);
-                     return aD.success ? {
-                       value: aD.data
-                     } : {
-                       issues: aD.error?.issues
-                     }
-                   } catch (aD) {
-                     return zD(DD, ED).then((DD => DD.success ? {
-                       value: DD.data
-                     } : {
-                       issues: DD.error?.issues
-                     }))
+             }
+           },
+           clap: {
+             displayName: "Clap",
+             icon: "hands-clapping",
+             cosmeticPack: "default",
+             animation: {
+               loop: !1,
+               animation_length: 2.6667,
+               bones: {
+                 LeftArm: {
+                   rotation: {
+                     "0.0": [0, 0, 0],
+                     .25: [90, -22.5, 0],
+                     .375: [90, 22.5, 0],
+                     .4167: [90, 22.5, 0],
+ ... (19 more added lines; see GitHub link above)
```

#### 634. `bundles/bloxd.io/main.js` (Changed code · before: `L18895-L19056` → after: `L76534-L76559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76534-L76559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76534-L76559) · [Before (L18895-L19056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L18895-L19056)

```diff
-                 vendor: "zod",
-                 version: 1
-               })))
-             })),
-             dD = cD("$ZodString", ((DD, ED) => {
-               var aD;
-               OD.init(DD, ED), DD._zod.pattern = [...DD?._zod.bag?.patterns ?? []].pop() ?? (aD = DD._zod.bag, new RegExp(`^${aD?`[\\s\\S]{${aD?.minimum??0},${aD?.maximum??""}}`:"[\\s\\S]*"}$`)), DD._zod.parse = (aD, cD) => {
-                 if (ED.coerce) try {
-                   aD.value = String(aD.value)
-                 } catch (cD) {}
-                 return "string" === typeof aD.value || aD.issues.push({
-                   expected: "string",
-                   code: "invalid_type",
-                   input: aD.value,
-                   inst: DD
-                 }), aD
- ... (146 more removed lines; see GitHub link above)
+                 RightArm: {
+                   rotation: {
+                     .0417: [0, 0, 0],
+                     .25: [90, 22.5, 0],
+                     .375: [90, -22.5, 0],
+                     .4167: [90, -22.5, 0],
+                     .5833: [90, 22.5, 0],
+                     .6667: [90, 27.5, 0],
+                     .7917: [90, -22.5, 0],
+                     .8333: [90, -22.5, 0],
+                     "1.0": [90, 22.5, 0],
+                     1.0833: [90, 27.5, 0],
+                     1.2083: [90, -22.5, 0],
+                     1.25: [90, -22.5, 0],
+                     1.4167: [90, 22.5, 0],
+                     1.5: [90, 27.5, 0],
+ ... (10 more added lines; see GitHub link above)
```

#### 635. `bundles/bloxd.io/main.js` (Changed code · before: `L19087-L19123` → after: `L76563-L76595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76563-L76595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76563-L76595) · [Before (L19087-L19123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19087-L19123)

```diff
-           }));
- 
-           function IE(DD, ED, aD, cD) {
-             for (const kD of DD)
-               if (0 === kD.issues.length) return ED.value = kD.value, ED;
-             const mD = DD.filter((DD => !PD(DD)));
-             return 1 === mD.length ? (ED.value = mD[0].value, mD[0]) : (ED.issues.push({
-               code: "invalid_union",
-               input: ED.value,
-               inst: aD,
-               errors: DD.map((DD => DD.issues.map((DD => tD(DD, cD, vD())))))
-             }), ED)
-           }
-           const uE = cD("$ZodUnion", ((DD, ED) => {
-             OD.init(DD, ED), CD(DD._zod, "optin", (() => ED.options.some((DD => "optional" === DD._zod.optin)) ? "optional" : void 0)), CD(DD._zod, "optout", (() => ED.options.some((DD => "optional" === DD._zod.optout)) ? "optional" : void 0)), CD(DD._zod, "values", (() => {
-               if (ED.options.every((DD => DD._zod.values))) return new Set(ED.options.flatMap((DD => Array.from(DD._zod.values))))
- ... (21 more removed lines; see GitHub link above)
+           },
+           point: {
+             displayName: "Point",
+             icon: "hand-point-left",
+             cosmeticPack: "default",
+             animation: {
+               loop: !1,
+               animation_length: 1.75,
+               bones: {
+                 LeftArm: {
+                   rotation: {
+                     "0.0": [0, 0, 0],
+                     .125: [5, 0, 0],
+                     .5: [-12.3964, 1.6189, 7.3241],
+                     1.375: [-12.2128, 2.6851, 12.2126],
+                     1.75: [0, 0, 0]
+ ... (17 more added lines; see GitHub link above)
```

#### 636. `bundles/bloxd.io/main.js` (Changed code · before: `L19128-L19139` → after: `L76599-L76646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76599-L76646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76599-L76646) · [Before (L19128-L19139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19128-L19139)

```diff
-           }));
-           const yE = cD("$ZodDiscriminatedUnion", ((DD, ED) => {
-             ED.inclusive = !1, uE.init(DD, ED);
-             const aD = DD._zod.parse;
-             CD(DD._zod, "propValues", (() => {
-               const DD = {};
-               for (const aD of ED.options) {
-                 const cD = aD._zod.propValues;
-                 if (!cD || 0 === Object.keys(cD).length) throw new Error(`Invalid discriminated union option at index "${ED.options.indexOf(aD)}"`);
-                 for (const [ED, aD] of Object.entries(cD)) {
-                   DD[ED] || (DD[ED] = new Set);
-                   for (const cD of aD) DD[ED].add(cD)
+           },
+           shrug: {
+             displayName: "Shrug",
+             icon: "face-raised-eyebrow",
+             cosmeticPack: "default",
+             animation: {
+               loop: !1,
+               animation_length: 1.0417,
+               bones: {
+                 LeftArm: {
+                   rotation: {
+                     .125: [0, 0, 0],
+                     .2917: [0, 0, 22.5],
+                     .375: [0, 0, 25],
+                     .4583: [0, 0, 22.5],
+                     .7083: [0, 0, 22.5],
+ ... (32 more added lines; see GitHub link above)
```

#### 637. `bundles/bloxd.io/main.js` (Changed code · before: `L19142-L19152` → after: `L76649-L76718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76649-L76718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76649-L76718) · [Before (L19142-L19152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19142-L19152)

```diff
-               return DD
-             }));
-             const cD = ID((() => {
-               const DD = ED.options,
-                 aD = new Map;
-               for (const cD of DD) {
-                 const DD = cD._zod.propValues?.[ED.discriminator];
-                 if (!DD || 0 === DD.size) throw new Error(`Invalid discriminated union option at index "${ED.options.indexOf(cD)}"`);
-                 for (const ED of DD) {
-                   if (aD.has(ED)) throw new Error(`Duplicate discriminator value "${String(ED)}"`);
-                   aD.set(ED, cD)
+             }
+           },
+           cheer: {
+             displayName: "Cheer",
+             icon: "party-horn",
+             cosmeticPack: "default",
+             animation: {
+               loop: !1,
+               animation_length: 2.5417,
+               bones: {
+                 TorsoNode: {
+                   rotation: {
+                     "0.0": [0, 0, 0],
+                     .1667: [-7.5, 0, 0],
+                     .25: [-12.5, 0, 0],
+                     .5: [7.5, 0, 0],
+ ... (54 more added lines; see GitHub link above)
```

#### 638. `bundles/bloxd.io/main.js` (Changed code · before: `L19176-L19224` → after: `L76722-L76739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76722-L76739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76722-L76739) · [Before (L19176-L19224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19176-L19224)

```diff
-           }));
-           const SE = cD("$ZodRecord", ((DD, ED) => {
-             OD.init(DD, ED), DD._zod.parse = (aD, cD) => {
-               const mD = aD.value;
-               if (!bD(mD)) return aD.issues.push({
-                 expected: "record",
-                 code: "invalid_type",
-                 input: mD,
-                 inst: DD
-               }), aD;
-               const kD = [],
-                 TD = ED.keyType._zod.values;
-               if (TD) {
-                 aD.value = {};
-                 const vD = new Set;
-                 for (const DD of TD)
- ... (33 more removed lines; see GitHub link above)
+           },
+           sit: {
+             displayName: "Sit",
+             icon: "person-arrow-down-to-line",
+             cosmeticPack: "default",
+             holdUntilMove: !0,
+             animation: {
+               loop: "hold_on_last_frame",
+               animation_length: .5833,
+               bones: {
+                 TorsoNode: {
+                   position: {
+                     .0833: [0, 0, 0],
+                     .1667: [0, -1.336, 0],
+                     .3333: [0, -8, 0],
+                     .4167: [0, -10, 0],
+ ... (2 more added lines; see GitHub link above)
```

#### 639. `bundles/bloxd.io/main.js` (Changed code · before: `L19226-L19235` → after: `L76741-L76777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76741-L76777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76741-L76777) · [Before (L19226-L19235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19226-L19235)

```diff
-                   if (nD.issues.length) {
-                     "loose" === ED.mode ? aD.value[TD] = mD[TD] : aD.issues.push({
-                       code: "invalid_key",
-                       origin: "record",
-                       issues: nD.issues.map((DD => tD(DD, cD, vD()))),
-                       input: TD,
-                       path: [TD],
-                       inst: DD
-                     });
-                     continue
+                 },
+                 LeftArm: {
+                   rotation: {
+                     "0.0": [0, 0, 0],
+                     .25: [0, 0, 7.5],
+                     .5833: [-7.5, 0, 7.5]
+                   }
+                 },
+                 RightArm: {
+                   rotation: {
+                     "0.0": [0, 0, 0],
+                     .25: [0, 0, -5],
+                     .5833: [-7.5, 0, -5]
+                   }
+                 },
+                 LeftLeg: {
+ ... (21 more added lines; see GitHub link above)
```

#### 640. `bundles/bloxd.io/main.js` (Changed code · before: `L19248-L19281` → after: `L76782-L76963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76782-L76963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76782-L76963) · [Before (L19248-L19281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19248-L19281)

```diff
-           }));
-           const CE = cD("$ZodEnum", ((DD, ED) => {
-               OD.init(DD, ED);
-               const aD = nD(ED.entries),
-                 cD = new Set(aD);
-               DD._zod.values = cD, DD._zod.pattern = new RegExp(`^(${aD.filter((DD=>WD.has(typeof DD))).map((DD=>"string"===typeof DD?wD(DD):DD.toString())).join("|")})$`), DD._zod.parse = (ED, mD) => {
-                 const kD = ED.value;
-                 return cD.has(kD) || ED.issues.push({
-                   code: "invalid_value",
-                   values: aD,
-                   input: kD,
-                   inst: DD
-                 }), ED
-               }
-             })),
-             FE = cD("$ZodLiteral", ((DD, ED) => {
- ... (18 more removed lines; see GitHub link above)
+           },
+           beeFly: {
+             displayName: "Bee Fly",
+             icon: "bee",
+             cosmeticPack: "bee",
+             holdUntilMove: !0,
+             animation: {
+               loop: !0,
+               animation_length: .5417,
+               bones: {
+                 TorsoNode: {
+                   position: {
+                     "0.0": {
+                       post: [0, 2, 0],
+                       lerp_mode: "catmullrom"
+                     },
+ ... (166 more added lines; see GitHub link above)
```

#### 641. `bundles/bloxd.io/main.js` (Changed code · before: `L19286-L19301` → after: `L76966-L77047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76966-L77047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76966-L77047) · [Before (L19286-L19301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19286-L19301)

```diff
-             }));
- 
-           function VE(DD, ED) {
-             return DD.issues.length && void 0 === ED ? {
-               issues: [],
-               value: void 0
-             } : DD
-           }
-           const eE = cD("$ZodOptional", ((DD, ED) => {
-               OD.init(DD, ED), DD._zod.optin = "optional", DD._zod.optout = "optional", CD(DD._zod, "values", (() => ED.innerType._zod.values ? new Set([...ED.innerType._zod.values, void 0]) : void 0)), CD(DD._zod, "pattern", (() => {
-                 const DD = ED.innerType._zod.pattern;
-                 return DD ? new RegExp(`^(${yD(DD.source)})?$`) : void 0
-               })), DD._zod.parse = (DD, aD) => {
-                 if ("optional" === ED.innerType._zod.optin) {
-                   const cD = ED.innerType._zod.run(DD, aD);
-                   return cD instanceof Promise ? cD.then((ED => VE(ED, DD.value))) : VE(cD, DD.value)
+             }
+           },
+           bow: {
+             displayName: "Bow",
+             icon: "chess-knight",
+             cosmeticPack: "medieval",
+             holdUntilMove: !0,
+             animation: {
+               loop: "hold_on_last_frame",
+               animation_length: 1.1667,
+               bones: {
+                 TorsoNode: {
+                   rotation: {
+                     "0.0": {
+                       post: [0, 0, 0],
+                       lerp_mode: "catmullrom"
+ ... (66 more added lines; see GitHub link above)
```

#### 642. `bundles/bloxd.io/main.js` (Changed code · before: `L19305-L19331` → after: `L77050-L77082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77050-L77082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77050-L77082) · [Before (L19305-L19331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19305-L19331)

```diff
-             })),
-             bE = cD("$ZodNullable", ((DD, ED) => {
-               OD.init(DD, ED), CD(DD._zod, "optin", (() => ED.innerType._zod.optin)), CD(DD._zod, "optout", (() => ED.innerType._zod.optout)), CD(DD._zod, "pattern", (() => {
-                 const DD = ED.innerType._zod.pattern;
-                 return DD ? new RegExp(`^(${yD(DD.source)}|null)$`) : void 0
-               })), CD(DD._zod, "values", (() => ED.innerType._zod.values ? new Set([...ED.innerType._zod.values, null]) : void 0)), DD._zod.parse = (DD, aD) => null === DD.value ? DD : ED.innerType._zod.run(DD, aD)
-             })),
-             WE = cD("$ZodDefault", ((DD, ED) => {
-               OD.init(DD, ED), DD._zod.optin = "optional", CD(DD._zod, "values", (() => ED.innerType._zod.values)), DD._zod.parse = (DD, aD) => {
-                 if ("backward" === aD.direction) return ED.innerType._zod.run(DD, aD);
-                 if (void 0 === DD.value) return DD.value = ED.defaultValue, DD;
-                 const cD = ED.innerType._zod.run(DD, aD);
-                 return cD instanceof Promise ? cD.then((DD => wE(DD, ED))) : wE(cD, ED)
-               }
-             }));
- 
- ... (11 more removed lines; see GitHub link above)
+             }
+           },
+           jesterDance: {
+             displayName: "Jester Dance",
+             icon: "child-reaching",
+             cosmeticPack: "medieval",
+             holdUntilMove: !0,
+             animation: {
+               loop: !0,
+               animation_length: 1,
+               bones: {
+                 TorsoNode: {
+                   rotation: {
+                     "0.0": {
+                       post: [0, 0, -22.5],
+                       lerp_mode: "catmullrom"
+ ... (17 more added lines; see GitHub link above)
```

#### 643. `bundles/bloxd.io/main.js` (Changed code · before: `L19333-L19337` → after: `L77084-L77183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77084-L77183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77084-L77183) · [Before (L19333-L19337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19333-L19337)

```diff
-                   input: DD.value
-                 }), DD.issues = []), DD))) : (DD.value = cD.value, cD.issues.length && (DD.value = ED.catchValue({
-                   ...DD,
-                   error: {
-                     issues: cD.issues.map((DD => tD(DD, aD, vD())))
+                   position: {
+                     "0.0": {
+                       post: [0, 0, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .25: {
+                       post: [0, -1, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .375: {
+                       post: [0, 1, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .5: {
+                       post: [0, 0, 0],
+                       lerp_mode: "catmullrom"
+ ... (84 more added lines; see GitHub link above)
```

#### 644. `bundles/bloxd.io/main.js` (Changed code · before: `L19339-L19347` → after: `L77185-L77228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77185-L77228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77185-L77228) · [Before (L19339-L19347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19339-L19347)

```diff
-                   input: DD.value
-                 }), DD.issues = []), DD)
-               }
-             })),
-             AE = cD("$ZodPipe", ((DD, ED) => {
-               OD.init(DD, ED), CD(DD._zod, "values", (() => ED.in._zod.values)), CD(DD._zod, "optin", (() => ED.in._zod.optin)), CD(DD._zod, "optout", (() => ED.out._zod.optout)), CD(DD._zod, "propValues", (() => ED.in._zod.propValues)), DD._zod.parse = (DD, aD) => {
-                 if ("backward" === aD.direction) {
-                   const cD = ED.out._zod.run(DD, aD);
-                   return cD instanceof Promise ? cD.then((DD => PE(DD, ED.in, aD))) : PE(cD, ED.in, aD)
+                   position: {
+                     "0.0": {
+                       post: [0, 0, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .25: [0, 1, 0],
+                     .2917: [0, 0, 0]
+                   }
+                 },
+                 RightLeg: {
+                   rotation: {
+                     "0.0": {
+                       post: [0, 0, -67.5],
+                       lerp_mode: "catmullrom"
+                     },
+                     .25: {
+ ... (28 more added lines; see GitHub link above)
```

#### 645. `bundles/bloxd.io/main.js` (Changed code · before: `L19367-L19387` → after: `L77232-L77310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77232-L77310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77232-L77310) · [Before (L19367-L19387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19367-L19387)

```diff
-           }));
- 
-           function GE(DD, ED, aD, cD) {
-             if (!DD) {
-               const DD = {
-                 code: "custom",
-                 input: aD,
-                 inst: cD,
-                 path: [...cD._zod.def.path ?? []],
-                 continue: !cD._zod.def.abort
-               };
-               cD._zod.def.params && (DD.params = cD._zod.def.params), ED.issues.push(function() {
-                 for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
-                 const [cD, mD, kD] = ED;
-                 return "string" === typeof cD ? {
-                   message: cD,
- ... (5 more removed lines; see GitHub link above)
+           },
+           shiver: {
+             displayName: "Shiver",
+             icon: "icicles",
+             cosmeticPack: "seasonPass1ShiverEmote",
+             holdUntilMove: !0,
+             animation: {
+               loop: !0,
+               animation_length: .25,
+               bones: {
+                 TorsoNode: {
+                   position: {
+                     "0.0": [-.1, 0, 0],
+                     .0417: [.1, 0, 0],
+                     .0625: {
+                       pre: [.05, 0, 0],
+ ... (63 more added lines; see GitHub link above)
```

#### 646. `bundles/bloxd.io/main.js` (Changed code · before: `L19424-L19470` → after: `L77314-L77429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77314-L77429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77314-L77429) · [Before (L19424-L19470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19424-L19470)

```diff
-             has(DD) {
-               return this._map.has(DD)
-             }
-           }(tE = globalThis).__zod_globalRegistry ?? (tE.__zod_globalRegistry = new KE);
-           globalThis.__zod_globalRegistry;
- 
-           function HE(DD, ED) {
-             return new YD({
-               check: "max_length",
-               ...AD(ED),
-               maximum: DD
-             })
-           }
- 
-           function QE(DD, ED) {
-             return new UD({
- ... (31 more removed lines; see GitHub link above)
+           },
+           snowAngel: {
+             displayName: "Snow Angel",
+             icon: "star-christmas",
+             cosmeticPack: "seasonPass1SnowAngelEmote",
+             holdUntilMove: !0,
+             animation: {
+               loop: !0,
+               animation_length: 1,
+               bones: {
+                 TorsoNode: {
+                   rotation: [90, 0, 0],
+                   position: {
+                     "0.0": {
+                       post: [0, -10, 2],
+                       lerp_mode: "catmullrom"
+ ... (100 more added lines; see GitHub link above)
```

#### 647. `bundles/bloxd.io/main.js` (Changed code · before: `L19472-L19586` → after: `L77431-L77523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77431-L77523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77431-L77523) · [Before (L19472-L19586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19472-L19586)

```diff
-                   } : DD))]
-                 }, {
-                   parent: !0
-                 })
-               }, DD.with = DD.check, DD.clone = (ED, aD) => MD(DD, ED, aD), DD.brand = () => DD, DD.register = (ED, aD) => (ED.add(DD, aD), DD), DD.apply = ED => ED(DD)
-             })),
-             BE = cD("ZodMiniString", ((DD, ED) => {
-               dD.init(DD, ED), qE.init(DD, ED)
-             }));
- 
-           function JE(DD) {
-             return function(DD, ED) {
-               return new DD({
-                 type: "string",
-                 ...AD(ED)
-               })
- ... (99 more removed lines; see GitHub link above)
+                   }
+                 },
+                 LeftLeg: {
+                   rotation: {
+                     "0.0": {
+                       post: [90, -5, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .2083: {
+                       post: [90, -5, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .5: {
+                       post: [90, -50, 0],
+                       lerp_mode: "catmullrom"
+                     },
+ ... (77 more added lines; see GitHub link above)
```

#### 648. `bundles/bloxd.io/main.js` (Changed code · before: `L19704` → after: `L77526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77526) · [Before (L19704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19704)

```diff
-             })
+             }
```

#### 649. `bundles/bloxd.io/main.js` (Changed code · before: `L19706-L19708` → after: `L77528-L77604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77528-L77604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77528-L77604) · [Before (L19706-L19708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19706-L19708)

```diff
-           const ja = cD("ZodMiniCatch", ((DD, ED) => {
-             ME.init(DD, ED), qE.init(DD, ED)
-           }));
+         },
+         cU = Object.keys(EU),
+         XU = 1.3,
+         dU = ["wave", "clap", "point", "shrug", "cheer", "sit"];
+ 
+       function HU(UU) {
+         return EU[UU]
+       }
+ 
+       function sU(UU) {
+         return UU in EU
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => XU,
+         h: () => cU,
+ ... (61 more added lines; see GitHub link above)
```

#### 650. `bundles/bloxd.io/main.js` (Changed code · before: `L19710-L19714` → after: `L77606-L77722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77606-L77722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77606-L77722) · [Before (L19710-L19714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19710-L19714)

```diff
-           function Va(DD, ED) {
-             return new ja({
-               type: "catch",
-               innerType: DD,
-               catchValue: "function" === typeof ED ? ED : () => ED
+       function HU(UU) {
+         const [pU, aU] = (0, EU.useState)((() => XU.isOwnedBy(UU)));
+         return (0, EU.useEffect)((() => {
+           const pU = () => {
+             aU(XU.isOwnedBy(UU))
+           };
+           return pU(), XU.subscribe(pU)
+         }), [UU]), pU
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => DU,
+         f: () => hU,
+         g: () => sU
+       });
+       var EU = aU(3817),
+ ... (101 more added lines; see GitHub link above)
```

#### 651. `bundles/bloxd.io/main.js` (Changed code · before: `L19716-L19725` → after: `L77724-L77804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77724-L77804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77724-L77804) · [Before (L19716-L19725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19716-L19725)

```diff
-           }
-           const ea = cD("ZodMiniPipe", ((DD, ED) => {
-             AE.init(DD, ED), qE.init(DD, ED)
-           }));
- 
-           function ba(DD, ED) {
-             return new ea({
-               type: "pipe",
-               in: DD,
-               out: ED
+           })
+         }))
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => nU,
+         h: () => AU
+       });
+       var EU = aU(1423),
+         cU = aU.n(EU),
+         XU = aU(76),
+         dU = aU(3828),
+         HU = aU(3834),
+         sU = aU(1455);
+ 
+       function hU(UU) {
+         return "player" === UU || "inventory" === UU
+ ... (65 more added lines; see GitHub link above)
```

#### 652. `bundles/bloxd.io/main.js` (Changed code · before: `L19727-L19803` → after: `L77806-L77950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77806-L77950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77806-L77950) · [Before (L19727-L19803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19727-L19803)

```diff
-           }
-           const Wa = cD("ZodMiniCustom", ((DD, ED) => {
-             NE.init(DD, ED), qE.init(DD, ED)
-           }));
- 
-           function wa(DD) {
-             return function(DD, ED, aD) {
-               return new DD({
-                 type: "custom",
-                 check: "custom",
-                 fn: ED,
-                 ...AD(aD)
-               })
-             }(Wa, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-           }
-         }, , , , (DD, ED, aD) => {
- ... (61 more removed lines; see GitHub link above)
+           })
+         })
+       }
+ 
+       function nU(UU) {
+         let {
+           framing: pU,
+           ip: aU,
+           turntableFromYaw: EU,
+           openingTurn: cU,
+           zoom: XU,
+           outfit: dU
+         } = UU;
+         return (0, sU.jsx)("div", {
+           className: "CharCustomisationPreview CharCustomisationPreviewLoading",
+           children: (0, sU.jsx)(AU, {
+ ... (129 more added lines; see GitHub link above)
```

#### 653. `bundles/bloxd.io/main.js` (Changed code · before: `L19805-L19815` → after: `L77952-L78249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77952-L78249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77952-L78249) · [Before (L19805-L19815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19805-L19815)

```diff
-         }, , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => kD,
-             f: () => mD
-           });
-           var cD = aD(816);
-           const mD = cD.M({
-               token: cD.lb(),
-               fromRecovery: cD.j(),
-               accountId: cD.Q(cD.lb())
-             }),
+             var aU, EU, cU;
+             return pU.slice(0, -1)
+           };
+         return [...aU(pU), ...aU([...pU].reverse())]
+       }
+ 
+       function CU(UU) {
+         const pU = VU(UU),
+           aU = hU / 16;
+         return vU.map((UU => {
+           let [EU, cU, XU] = UU;
+           const dU = [];
+           for (const HU of [EU[0] - XU, cU[0] + XU])
+             for (const UU of [EU[1] - XU, cU[1] + XU])
+               for (const sU of [EU[2] - XU, cU[2] + XU]) dU.push(pU([HU * aU, UU * aU - hU, sU * aU]));
+           return bU(dU)
+ ... (282 more added lines; see GitHub link above)
```

#### 654. `bundles/bloxd.io/main.js` (Changed code · before: `L19817-L19824` → after: `L78251-L78304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78251-L78304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78251-L78304) · [Before (L19817-L19824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19817-L19824)

```diff
-               store: {
-                 params: cD.M({
-                   token: cD.H(cD.lb()),
-                   fromRecovery: cD.j(),
-                   accountId: cD.Q(cD.lb())
-                 }),
-                 result: cD.M({}),
-                 timeoutMs: 1e4
+               fetchedAt: this.now(),
+               viewer: EU,
+               profile: dU,
+               loaded: null
+             };
+           return this.profiles.set(aU, hU), dU.then((UU => {
+             hU.loaded = UU, this.profiles.get(aU) === hU && (this.profiles.set(HU({
+               lowerCaseName: UU.player.name.toLowerCase()
+             }), hU), UU.urlId && this.profiles.set(HU({
+               urlId: UU.urlId
+             }), hU))
+           }), (() => {
+             this.drop(hU)
+           })), dU
+         }
+         peek(UU, pU) {
+ ... (38 more added lines; see GitHub link above)
```

#### 655. `bundles/bloxd.io/main.js` (Changed code · before: `L19827-L19834` → after: `L78326-L78419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78326-L78419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78326-L78419) · [Before (L19827-L19834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19827-L19834)

```diff
-         }, , , , , , (DD, ED, aD) => {
-           function cD() {
-             try {
-               return window.self !== window.top && window.top.location.origin !== window.location.origin
-             } catch {
-               return !0
-             }
-           }
+           }), [cU, pU, aU]), HU.key === cU && "loading" !== HU.state.status) return HU.state;
+         const vU = UU.isError ? null : DU.peek(pU, hU(UU));
+         return vU ? {
+           status: "loaded",
+           profile: vU
+         } : {
+           status: "loading"
+         }
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => XU,
+         e: () => sU
+       });
+       var EU = aU(2358),
+         cU = aU(3802);
+ ... (78 more added lines; see GitHub link above)
```

#### 656. `bundles/bloxd.io/main.js` (Changed code · before: `L19837-L19855` → after: `L78422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78422) · [Before (L19837-L19855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19837-L19855)

```diff
-             try {
-               return window.self !== window.top
-             } catch {
-               return !0
-             }
-           }
-           aD.d(ED, {
-             b: () => cD,
-             d: () => mD
-           })
-         }, , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => mD,
-             d: () => kD
-           });
-           let cD = null;
- ... (3 more removed lines; see GitHub link above)
+             clearTimeout(HU), HU = void 0, dU.delete(EU), EU.classList.remove(XU)
```

#### 657. `bundles/bloxd.io/main.js` (Changed code · before: `L19859` → after: `L78426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78426) · [Before (L19859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19859)

```diff
-             return cD
+             !hU || performance.now() - sU < cU || (void 0 === HU ? (dU.add(EU), EU.classList.add(XU)) : clearTimeout(HU), HU = setTimeout(nU, cU))
```

#### 658. `bundles/bloxd.io/main.js` (Changed code · before: `L19896` → after: `L78430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78430) · [Before (L19896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19896)

```diff
-             return nD.test(DD.trim())
+             0 === UU.movementX && 0 === UU.movementY || (hU = "mouse" === UU.pointerType, sU = performance.now(), void 0 !== HU && nU())
```

#### 659. `bundles/bloxd.io/main.js` (Changed code · before: `L19900` → after: `L78434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78434) · [Before (L19900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19900)

```diff
-             return kD.test(DD) || TD.test(DD) || vD.test(DD)
+             hU = "mouse" === UU.pointerType, DU = void 0 !== HU, vU = UU.clientX, AU = UU.clientY, DU && nU()
```

#### 660. `bundles/bloxd.io/main.js` (Changed code · before: `L19904-L19906` → after: `L78438-L78456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78438-L78456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78438-L78456) · [Before (L19904-L19906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19904-L19906)

```diff
-             if (null === DD) return "no_webgl";
-             const ED = `${DD.vendor} ${DD.renderer}`;
-             return mD.test(ED) ? "vm" : DD.majorPerformanceCaveat && (ID(ED) || sD(DD.renderer)) ? "browser_fallback" : kD.test(ED) ? "no_driver" : TD.test(ED) ? "mesa" : vD.test(ED) ? "other_software" : "none"
+             if (!DU) return;
+             if (DU = !1, UU.target !== EU || Math.abs(UU.clientX - vU) > 4 || Math.abs(UU.clientY - AU) > 4) return;
+             const pU = document.elementFromPoint(UU.clientX, UU.clientY);
+             pU && pU !== EU && EU.contains(pU) && (UU.stopPropagation(), pU.dispatchEvent(new MouseEvent("click", {
+               bubbles: !0,
+               cancelable: !0,
+               composed: !0,
+               detail: UU.detail,
+               clientX: UU.clientX,
+               clientY: UU.clientY,
+               screenX: UU.screenX,
+               screenY: UU.screenY,
+               button: UU.button,
+               buttons: UU.buttons,
+               ctrlKey: UU.ctrlKey,
+               shiftKey: UU.shiftKey,
+ ... (3 more added lines; see GitHub link above)
```

#### 661. `bundles/bloxd.io/main.js` (Changed code · before: `L19908-L19910` → after: `L78458-L78585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78458-L78585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78458-L78585) · [Before (L19908-L19910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19908-L19910)

```diff
- 
-           function yD(DD) {
-             return "vm" === DD || cD.j.includes(DD)
+           return EU.addEventListener("scroll", MU, {
+             passive: !0
+           }), EU.addEventListener("pointermove", KU, {
+             passive: !0
+           }), EU.addEventListener("pointerdown", VU, {
+             capture: !0,
+             passive: !0
+           }), EU.addEventListener("click", bU, {
+             capture: !0
+           }), () => {
+             EU.removeEventListener("scroll", MU), EU.removeEventListener("pointermove", KU), EU.removeEventListener("pointerdown", VU, {
+               capture: !0
+             }), EU.removeEventListener("click", bU, {
+               capture: !0
+             }), nU()
+           }
+ ... (112 more added lines; see GitHub link above)
```

#### 662. `bundles/bloxd.io/main.js` (Changed code · before: `L19912-L19917` → after: `L78587-L79070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78587-L79070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78587-L79070) · [Before (L19912-L19917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19912-L19917)

```diff
-           const SD = {
-             antiAliasing: !1,
-             pixelScale: 2
-           };
- 
-           function CD(DD, ED) {
+         }))
+       }
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => TU,
+         g: () => fU
+       });
+       var EU = aU(76),
+         cU = aU(3995),
+         XU = aU(1897),
+         dU = aU(2265),
+         HU = aU(3372),
+         sU = aU(2056),
+         hU = aU(1484),
+         DU = aU(28),
+         vU = aU(1901),
+ ... (468 more added lines; see GitHub link above)
```

#### 663. `bundles/bloxd.io/main.js` (Changed code · before: `L19919-L19922` → after: `L79072-L79208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79072-L79208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79072-L79208) · [Before (L19919-L19922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19919-L19922)

```diff
-             const mD = {};
-             (null !== (aD = DD.antiAliasing) && void 0 !== aD ? aD : ED.antiAliasing) && ED.antiAliasing && (mD.antiAliasing = DD.antiAliasing);
-             const kD = null !== (cD = DD.pixelScale) && void 0 !== cD ? cD : ED.pixelScale;
-             return kD < SD.pixelScale && kD === ED.pixelScale && (mD.pixelScale = DD.pixelScale), mD
+             0 === this.listeners.size && 0 === this.stopListening.length && (this.state = {
+               ...this.state,
+               channel: null !== (pU = null === (aU = DU.e.get("chatChannels")) || void 0 === aU ? void 0 : aU[0]) && void 0 !== pU ? pU : null
+             }, this.showReplayChat(), this.stopListening = [HU.gameBridge.subscribe("chatReceived", (UU => {
+               this.addMessage(UU)
+             })), HU.gameBridge.subscribe("chatRemoved", (UU => {
+               this.removeChat(UU)
+             })), nU.e.subscribe((() => {
+               this.showReplayChat()
+             })), DU.e.subscribe("chatChannels", (UU => {
+               var pU;
+               this.setState({
+                 ...this.state,
+                 channel: null !== (pU = null === UU || void 0 === UU ? void 0 : UU[0]) && void 0 !== pU ? pU : null
+               })
+             })), DU.e.subscribeReset((() => {
+ ... (121 more added lines; see GitHub link above)
```

#### 664. `bundles/bloxd.io/main.js` (Changed code · before: `L19925-L19949` → after: `L79227-L79235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79227-L79235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79227-L79235) · [Before (L19925-L19949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19925-L19949)

```diff
-           function FD(DD, ED, aD) {
-             const cD = {};
-             var mD, kD;
-             void 0 !== ED.antiAliasing && DD.antiAliasing === SD.antiAliasing && (cD.antiAliasing = null !== (mD = ED.antiAliasing) && void 0 !== mD ? mD : aD.antiAliasing);
-             void 0 !== ED.pixelScale && DD.pixelScale === SD.pixelScale && (cD.pixelScale = null !== (kD = ED.pixelScale) && void 0 !== kD ? kD : aD.pixelScale);
-             return cD
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             A: () => VD,
-             E: () => kD,
-             I: () => eD,
-             M: () => mD,
-             Q: () => vD,
-             S: () => FD,
-             V: () => jD,
- ... (9 more removed lines; see GitHub link above)
+       function CU(UU) {
+         var pU, aU;
+         if ("/report" === UU || UU.startsWith("/report ")) {
+           var EU;
+           const pU = null !== (EU = UU.replace("/report", "").trim().split(" ")[0]) && void 0 !== EU ? EU : "";
+           if ("" === pU) return void VU.addMessage({
+             content: [{
+               str: "You must type a player's name when reporting them.\nExample:\n/report Bob"
+             }]
```

#### 665. `bundles/bloxd.io/main.js` (Changed code · before: `L19951-L19975` → after: `L79237-L79247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79237-L79247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79237-L79247) · [Before (L19951-L19975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19951-L19975)

```diff
-           const cD = ["intel", "nvidia", "qualcomm", "amd", "arm", "apple", "samsung", "powervr", "other", "_unloaded"],
-             mD = ["rust_webgpu", "rust_webgl2", "rust_webgl1"],
-             kD = ["none", "air", "all"],
-             TD = ["1", "2", "webgpu"],
-             vD = [...TD, ...mD, "_unloaded"];
- 
-           function nD(DD) {
-             return mD.includes(DD)
-           }
-           const sD = ["cap", "high_refresh_main_saturated", "high_refresh_main_partial", "high_refresh_downstream", "high_refresh_unclear", "throttled", "main_saturated", "main_partial", "downstream", "unclear", "unknown", "_unloaded"],
-             ID = ["windows_intel_low", "windows_intel_mid", "windows_intel_arc_igpu", "windows_intel_discrete", "windows_intel_unknown", "windows_nvidia", "windows_amd", "mac_apple", "mac_other", "chromeos_intel", "chromeos_other", "android_qualcomm", "android_arm", "android_othe … [truncated]
-             uD = ["mali_midgard", "mali_bifrost", "mali_valhall", "mali_5th_gen", "adreno_3_5", "adreno_6", "adreno_7", "adreno_8", "powervr_rogue", "powervr_b_d", "intel_gen7_8", "intel_gen9", "intel_gen11", "intel_xe_lp", "intel_xe_lpg_plus", "intel_arc", "nvidia_pre_turing", " … [truncated]
-             yD = ["under_1", "1_to_2", "2_to_4", "4_plus", "_unloaded"],
-             SD = ["on", "off", "auto_off", "_unloaded"],
-             CD = ["850_or_less", "851_1250", "1251_1700", "1701_plus", "_unloaded"],
-             FD = ["none", "compatibility_mode", "not_requested", "webgl_holdback", "off_after_loss", "old_intel_driver", "old_intel_selftest", "intel_gen9", "gpu_class_webgl", "gpu_wasm_arm", "safari_26", "safari_27", "ios_27", "few_wasm_memories", "firefox_148", "win_old_chromiu … [truncated]
- ... (9 more removed lines; see GitHub link above)
+           const aU = HU.gameBridge.latest("players"),
+             cU = HU.gameBridge.latest("hiddenPlayerNames"),
+             XU = UU => {
+               var EU, XU;
+               const dU = null !== (EU = null === (XU = aU.byId[UU]) || void 0 === XU ? void 0 : XU.name) && void 0 !== EU ? EU : null;
+               return null !== dU && (dU === pU || (0, hU.c)(dU, cU) === pU)
+             };
+           if (null !== aU.localId && XU(aU.localId)) return void VU.addMessage({
+             content: [{
+               str: "You cannot report yourself."
+             }]
```

#### 666. `bundles/bloxd.io/main.js` (Changed code · before: `L19977-L19980` → after: `L79249-L79627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79249-L79627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79249-L79627) · [Before (L19977-L19980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19977-L19980)

```diff
-           const cD = ["mobile", "tablet", "desktop"],
-             mD = ["all", ...cD];
- 
-           function kD(DD) {
+           for (const UU of aU.ids)
+             if (XU(UU)) return dU.n.Ov("OpenReportMenu", {
+               playerEId: UU,
+               playerName: aU.byId[UU].name,
+               KH: null,
+               serverChatMsgId: null
+             }), void console.log("Opening report menu...");
+           VU.addMessage({
+             content: [{
+               str: "Player not found in lobby."
+             }]
+           })
+         } else HU.gameBridge.send("sendChatMessage", {
+           KH: UU,
+           channelName: null !== (pU = null === (aU = VU.getState().channel) || void 0 === aU ? void 0 : aU.channelName) && void 0 !== pU ? pU : null
+         }), rU(UU)
+ ... (363 more added lines; see GitHub link above)
```

#### 667. `bundles/bloxd.io/main.js` (Changed code · before: `L19982-L20094` → after: `L79629-L79891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79629-L79891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79629-L79891) · [Before (L19982-L20094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L19982-L20094)

```diff
-             return null !== (ED = function(DD) {
-               return cD.includes(DD) ? DD : null
-             }(DD)) && void 0 !== ED ? ED : "all"
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             A: () => yD,
-             B: () => eD,
-             D: () => nD,
-             E: () => uD,
-             G: () => TD,
-             H: () => jD,
-             K: () => VD,
-             O: () => sD,
-             b: () => wD,
-             f: () => SD,
- ... (97 more removed lines; see GitHub link above)
+             return aU !== pU.localId && (null === (EU = pU.byId[aU]) || void 0 === EU ? void 0 : EU.name) === UU
+           }));
+         return null !== aU && void 0 !== aU ? aU : null
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => dU,
+         h: () => EU
+       });
+       const EU = "findahelpline.com",
+         cU = {
+           translationKey: "aiHelperRefusal:helpline",
+           params: {
+             site: EU
+           }
+         },
+ ... (247 more added lines; see GitHub link above)
```

#### 668. `bundles/bloxd.io/main.js` (Changed code · before: `L20096-L20196` → after: `L79893-L79955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79893-L79955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79893-L79955) · [Before (L20096-L20196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L20096-L20196)

```diff
-               clientArm: "au",
-               clientChoice: "client_choice",
-               killsDecline: "kills_decline",
-               crazyGamesApp: "crazygames_app",
-               diagRule: "diag_rule",
-               diagArm: "diag_arm",
-               diagClaim: "diag_claim",
-               labSession: "lab_session",
-               gpuChip: "gpu_chip",
-               abBucketsDropped: "ab_buckets_dropped"
-             },
-             vD = ["success", "missing", "invalid", "disabled", "updateRequired", "updating", "other"],
-             nD = new RegExp(String.raw`^[\x20-\x7E]{1,${256}}$`),
-             sD = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
-             ID = ["mobileAndroid", "mobileIos"],
-             uD = 1e4,
- ... (85 more removed lines; see GitHub link above)
+               lowerCaseName: UU.toLowerCase()
+             },
+             aU = await (0, FU.t)(ZU.e.get(await GU(), pU), BU);
+           if (!aU) throw ZU.e.invalidate(pU), SU();
+           return {
+             name: aU.player.name
+           }
+         } catch (XU) {
+           var cU;
+           return console.error("Failed to find a player by name", XU), {
+             error: null !== (cU = (0, PU.c)(XU)) && void 0 !== cU ? cU : aU.error
+           }
+         }
+       }
+       async function GU() {
+         const UU = await (0, FU.t)(IU.userContextManager.getCurrentUserContext(), BU);
+ ... (47 more added lines; see GitHub link above)
```

#### 669. `bundles/bloxd.io/main.js` (Changed code · before: `L20198-L20201` → after: `L79957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79957) · [Before (L20198-L20201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L20198-L20201)

```diff
-               ms: aD,
-               frames: cD,
-               longFrames: mD,
-               stalls: kD
+               error: pU
```

#### 670. `bundles/bloxd.io/main.js` (Changed code · before: `L20203-L20339` → after: `L79959-L80087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79959-L80087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79959-L80087) · [Before (L20203-L20339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L20203-L20339)

```diff
-             const TD = DD => Math.min(Number(DD.toPrecision(2)), tE);
-             return `${DD}:fps_${Math.min(Math.round(1e3*cD/aD),tE)}:over100_${TD(mD)}:over300_${TD(kD)}`
-           }
-           const HE = ["fill_done", "fill_60s", "fill_left", "fill_hidden", "fill_stopped"],
-             QE = ["fill_stayed", "fill_moved"],
-             rE = ["dist_1", "dist_2", "dist_3_4", "dist_5_up", "dist_unknown"],
-             qE = ["mesh10_0_49", "mesh10_50_99", "mesh10_100_199", "mesh10_200_399", "mesh10_400_up", "mesh10_cut"],
-             BE = HE.flatMap((DD => QE.flatMap((ED => rE.flatMap((aD => qE.map((cD => `${DD}:${ED}:${aD}:${cD}`)))))))),
-             JE = ["webgl1", "shell", "restored", "no_parallel_links", "engine", "compat_mode", "switch", "untrusted_status", "link_stalled", "long_call", "twin_failed"],
-             RE = ["build_step", "link_read"],
-             XE = ["twins_on", ...JE.map((DD => `twins_off_${DD}`))],
-             oE = SE.flatMap((DD => CE.flatMap((ED => FE.flatMap((aD => jE.map((cD => `${DD}:${ED}:${aD}:${cD}`)))))))),
-             LE = ["loading", "in_game"],
-             xE = ["clip", "press", "gate", "recycle", "edited"].flatMap((DD => LE.map((ED => `${DD}_${ED}`)))),
-             iE = "[a-z][a-z0-9-]{0,39}",
-             zE = "[A-Za-z0-9_-]{1,16}",
- ... (121 more removed lines; see GitHub link above)
+             return null === pU
+           })).length >= nU._ - 1,
+           VU = async UU => {
+             const aU = MU(UU);
+             if (!pU || !DU.current || null === aU || void 0 === aU || !aU.isWanted || null === aU.name || null !== aU.error) return;
+             const EU = await pU(aU.name);
+             null === EU ? fU(UU) : AU(UU, {
+               error: EU
+             })
+           }, bU = UU => {
+             sU.current = sU.current.then((() => VU(UU)))
+           }, CU = UU => {
+             pU && (AU(UU, {
+               isWanted: !0
+             }), bU(UU))
+           }, rU = (UU, pU) => {
+ ... (113 more added lines; see GitHub link above)
```

#### 671. `bundles/bloxd.io/main.js` (Changed code · before: `L20341-L20730` → after: `L80089-L80092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R80089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L80089-L80092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L80089-L80092) · [Before (L20341-L20730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L20341-L20730)

```diff
-             TD = {
-               serverDisconnected: {
-                 code: 4e3,
-                 text: "The server is restarting or there are problems with your internet.",
-                 canReconnect: !0
-               },
-               inactivity: {
-                 code: 4001,
-                 text: "Kicked for inactivity.",
-                 canReconnect: !0
-               },
-               invalidOnjoinArgs: {
-                 code: 4002,
-                 text: "This is a bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
-                 canReconnect: !1
-               },
- ... (374 more removed lines; see GitHub link above)
+             aU = () => {
+               UU = window.setTimeout((() => {
+                 fU.current = !1, WU.current()
+               }), 100)
```

#### 672. `bundles/bloxd.io/main.js` (Changed code · before: `L20732-L20854` → after: `L80094-L80654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R80094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L80094-L80654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L80094-L80654) · [Before (L20732-L20854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L20732-L20854)

```diff
- 
-           function vD(DD) {
-             return DD < TD.serverDisconnected.code
-           }
-           const nD = atob("I0lW"),
-             sD = new Set;
-           for (const uD in TD) {
-             const DD = TD[uD].code;
-             if (sD.has(DD)) throw new Error(`Duplicate leave code: ${DD}`);
-             sD.add(DD)
-           }
-           const ID = 50
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.r(ED), aD.d(ED, {
-             canonicaliseZonesWhenIdle: () => eD,
-             countryTimezones: () => ID,
- ... (107 more removed lines; see GitHub link above)
+           return window.addEventListener("pointerdown", pU, !0), window.addEventListener("pointerup", aU, !0), window.addEventListener("pointercancel", aU, !0), () => {
+             clearTimeout(UU), window.removeEventListener("pointerdown", pU, !0), window.removeEventListener("pointerup", aU, !0), window.removeEventListener("pointercancel", aU, !0)
+           }
+         }), []);
+         const FU = UU => {
+             DU(UU), VU(!0)
+           },
+           PU = () => {
+             sU.current.value.includes(",") && FU(!0)
+           };
+         return (0, TU.jsxs)(TU.Fragment, {
+           children: [(0, TU.jsxs)("div", {
+             className: "DirectMessagePopupComposer",
+             children: [(0, TU.jsx)(CU.e, {
+               domRef: sU,
+               className: "DirectMessagePopupInput",
+ ... (545 more added lines; see GitHub link above)
```

#### 673. `bundles/bloxd.io/main.js` (Changed code · before: `L20857-L20863` → after: `L80718-L80720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R80718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L80718-L80720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L80718-L80720) · [Before (L20857-L20863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L20857-L20863)

```diff
-           const SD = ID,
-             CD = new Map;
- 
-           function FD(DD, ED) {
-             let aD = CD.get(ED);
-             return void 0 === aD && (aD = yD(ED), null === aD && console.error(`LocationDetection: "${ED}" (listed for ${DD}) is not a timezone this browser recognises`), CD.set(ED, aD)), aD
-           }
+         }
+       }
+       const bU = new VU;
```

#### 674. `bundles/bloxd.io/main.js` (Changed code · before: `L20865` → after: `L80722-L80751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R80722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L80722-L80751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L80722-L80751) · [Before (L20865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L20865)

```diff
-           function jD(DD, ED) {
+       function CU() {
+         const [UU, pU] = (0, EU.useState)(bU.getState().data);
+         return (0, EU.useEffect)((() => {
+           const UU = () => {
+             pU(bU.getState().data)
+           };
+           return UU(), bU.subscribe(UU)
+         }), []), UU
+       }
+ 
+       function rU(UU, pU) {
+         if (0 === UU.length || 0 === pU.length) return 0 === UU.length ? pU : UU;
+         if (pU[0].number > UU.at(-1).number + 1) return pU;
+         if (pU.at(-1).number < UU[0].number - 1) return UU;
+         return [...new Map([...UU, ...pU].map((UU => [UU.number, UU]))).values()].sort(((UU, pU) => UU.number - pU.number))
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 675. `bundles/bloxd.io/main.js` (Changed code · before: `L20867-L20875` → after: `L80753-L80782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R80753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L80753-L80782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L80753-L80782) · [Before (L20867-L20875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L20867-L20875)

```diff
-             return (null !== (aD = SD[DD]) && void 0 !== aD ? aD : []).some((aD => FD(DD, aD) === ED))
-           }
- 
-           function VD(DD, ED) {
-             return DD.some((DD => jD(DD, ED)))
-           }
- 
-           function eD(DD) {
-             const ED = [...new Set([...DD, ...Object.keys(SD)])].flatMap((DD => {
+             return {
+               conversation: pU,
+               messages: rU(null !== (EU = null === UU || void 0 === UU ? void 0 : UU.messages) && void 0 !== EU ? EU : [], aU.map(MU))
+             }
+           })), sU(null)
+         }), []), TU = (0, EU.useCallback)((async pU => {
+           try {
+             return VU(await hU.e.openConversation(await nU.userContextManager.getCurrentUserContext(), UU, pU)), !0
+           } catch (EU) {
+             var aU;
+             return console.error("Failed to load a conversation", EU), sU(null !== (aU = (0, vU.c)(EU)) && void 0 !== aU ? aU : "conversation:loadFailed"), !1
+           }
+         }), [UU, VU]);
+         (0, EU.useEffect)((() => (bU.setOpenConversation(UU), () => {
+           bU.setOpenConversation(null)
+         })), [UU]), (0, EU.useEffect)((() => {
+ ... (14 more added lines; see GitHub link above)
```

#### 676. `bundles/bloxd.io/main.js` (Changed code · before: `L20877-L20886` → after: `L80784-L81222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R80784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L80784-L81222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L80784-L81222) · [Before (L20877-L20886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L20877-L20886)

```diff
-               return (null !== (ED = SD[DD]) && void 0 !== ED ? ED : []).map((ED => ({
-                 code: DD,
-                 zone: ED
-               })))
-             }));
-             let aD = 0;
-             const cD = DD => {
-               const mD = Math.min(aD + 8, ED.length);
-               for (; aD < mD && DD.timeRemaining() > 0;) FD(ED[aD].code, ED[aD].zone), aD++;
-               aD < ED.length && (0, sD.f)(cD)
+               return console.error("Failed to send a message", EU), null !== (aU = (0, vU.c)(EU)) && void 0 !== aU ? aU : "conversation:sendFailed"
+             }
+           }), [UU, VU]),
+           lU = (0, EU.useCallback)((async UU => {
+             try {
+               const {
+                 conversation: pU
+               } = await UU(await nU.userContextManager.getCurrentUserContext());
+               return dU((UU => UU && {
+                 ...UU,
+                 conversation: pU
+               })), null
+             } catch (aU) {
+               var pU;
+               return console.error("Failed to change a conversation", aU), null !== (pU = (0, vU.c)(aU)) && void 0 !== pU ? pU : "conversation:changeFailed"
+             }
+ ... (423 more added lines; see GitHub link above)
```

#### 677. `bundles/bloxd.io/main.js` (Changed code · before: `L20888-L20896` → after: `L81224-L81225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R81224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L81224-L81225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L81224-L81225) · [Before (L20888-L20896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L20888-L20896)

```diff
-             (0, sD.f)(cD)
-           }
- 
-           function bD(DD) {
-             const ED = yD(mD().tz.guess());
-             if (null === ED || !VD(DD, ED)) return !1;
-             const aD = Object.keys(SD).find((DD => jD(DD, ED)));
-             return void 0 !== aD && DD.includes(aD)
-           }
+           if (nU(!0), !lU) return;
+           let TU = 0;
```

#### 678. `bundles/bloxd.io/main.js` (Changed code · before: `L20898-L20978` → after: `L81227-L81273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R81227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L81227-L81273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L81227-L81273) · [Before (L20898-L20978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L20898-L20978)

```diff
-             const DD = yD(mD().tz.guess());
-             return null !== DD && VD(uD, DD)
-           }
-         }, , , , , function(DD) {
-           DD.exports = function() {
-             var DD = 1e3,
-               ED = 6e4,
-               aD = 36e5,
-               cD = "millisecond",
-               mD = "second",
-               kD = "minute",
-               TD = "hour",
-               vD = "day",
-               nD = "week",
-               sD = "month",
-               ID = "quarter",
- ... (65 more removed lines; see GitHub link above)
+             0 === TU && (TU = requestAnimationFrame((() => {
+               TU = 0, nU()
+             })))
+           };
+           let FU;
+           const IU = aU => {
+               const EU = aU.target;
+               !EU.contains(UU) || null !== pU && pU !== EU && EU.contains(pU) || ("scroll" === aU.type && (iU.current = Date.now()), GU && "scroll" === aU.type ? (clearTimeout(FU), FU = setTimeout(RU, DU)) : RU())
+             },
+             xU = Date.now() - iU.current;
+           GU && xU < DU && (FU = setTimeout(RU, DU - xU)), document.addEventListener("scroll", IU, !0), document.addEventListener("transitionend", IU, !0), document.addEventListener("animationend", IU, !0), document.fonts.addEventListener("loadingdone", RU), window.addEventListen … [truncated]
+           const YU = new ResizeObserver(RU);
+           YU.observe(UU);
+           for (const cU of pU ? [...aU, pU] : aU) YU.observe(cU);
+           return () => {
+             SU.current = void 0, HU(), cancelAnimationFrame(TU), clearTimeout(FU), document.removeEventListener("scroll", IU, !0), document.removeEventListener("transitionend", IU, !0), document.removeEventListener("animationend", IU, !0), document.fonts.removeEventListener("load … [truncated]
+ ... (31 more added lines; see GitHub link above)
```

#### 679. `bundles/bloxd.io/main.js` (Changed code · before: `L20980-L21297` → after: `L81275-L81284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R81275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L81275-L81284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L81275-L81284) · [Before (L20980-L21297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L20980-L21297)

```diff
-                 if (!ED) return bD;
-                 if ("string" == typeof ED) {
-                   var kD = ED.toLowerCase();
-                   WD[kD] && (mD = kD), aD && (WD[kD] = aD, mD = kD);
-                   var TD = ED.split("-");
-                   if (!mD && TD.length > 1) return DD(TD[0])
-                 } else {
-                   var vD = ED.name;
-                   WD[vD] = ED, mD = vD
-                 }
-                 return !cD && mD && (bD = mD), mD || !cD && bD
-               },
-               PD = function(DD, ED) {
-                 if (MD(DD)) return DD.clone();
-                 var aD = "object" == typeof ED ? ED : {};
-                 return aD.date = DD, aD.args = arguments, new GD(aD)
- ... (302 more removed lines; see GitHub link above)
+                 const cU = aU >= IU.first && aU <= IU.last || aU === IU.pinned,
+                   XU = null !== (EU = pU.key) && void 0 !== EU ? EU : aU;
+                 UU[aU] = XU;
+                 const dU = GU && !cU ? zU.current.get(XU) : void 0;
+                 return (0, hU.jsx)("div", {
+                   className: "LazyLoadedItemWrapper",
+                   style: void 0 !== dU ? {
+                     minHeight: dU
+                   } : void 0,
+                   children: cU && pU
```

#### 680. `bundles/bloxd.io/main.js` (Changed code · before: `L21299-L21462` → after: `L81286-L81587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R81286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L81286-L81587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L81286-L81587) · [Before (L21299-L21462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21299-L21462)

```diff
-               };
-               var vD = TD.parse;
-               TD.parse = function(DD) {
-                 DD.utc && (this.$u = !0), this.$utils().u(DD.$offset) || (this.$offset = DD.$offset), vD.call(this, DD)
-               };
-               var nD = TD.init;
-               TD.init = function() {
-                 if (this.$u) {
-                   var DD = this.$d;
-                   this.$y = DD.getUTCFullYear(), this.$M = DD.getUTCMonth(), this.$D = DD.getUTCDate(), this.$W = DD.getUTCDay(), this.$H = DD.getUTCHours(), this.$m = DD.getUTCMinutes(), this.$s = DD.getUTCSeconds(), this.$ms = DD.getUTCMilliseconds()
-                 } else nD.call(this)
-               };
-               var sD = TD.utcOffset;
-               TD.utcOffset = function(cD, mD) {
-                 var kD = this.$utils().u;
-                 if (kD(cD)) return this.$u ? 0 : kD(this.$offset) ? sD.call(this) : this.$offset;
- ... (148 more removed lines; see GitHub link above)
+               }))
+             })
+           }
+         }), [pU, aU, IU, GU]);
+         return BU.current = eU, jU
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => nU,
+         h: () => AU
+       });
+       var EU = aU(76),
+         cU = aU(1423),
+         XU = aU.n(cU),
+         dU = aU(1609),
+         HU = aU(2018),
+ ... (286 more added lines; see GitHub link above)
```

#### 681. `bundles/bloxd.io/main.js` (Changed code · before: `L21465-L21469` → after: `L81644-L81855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R81644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L81644-L81855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L81644-L81855) · [Before (L21465-L21469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21465-L21469)

```diff
-           }()
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => kD,
-             f: () => TD
+           }))).then((pU => {
+             UU || sU(new Set(pU.flat()))
+           })), () => {
+             UU = !0
+           }
+         }), [DU, pU, aU]), HU
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => nU
+       });
+       var EU = aU(1423),
+         cU = aU.n(EU),
+         XU = aU(153),
+         dU = aU(2038),
+         HU = aU(1609),
+ ... (196 more added lines; see GitHub link above)
```

#### 682. `bundles/bloxd.io/main.js` (Changed code · before: `L21471-L21473` → after: `L81857-L82380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R81857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L81857-L82380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L81857-L82380) · [Before (L21471-L21473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21471-L21473)

```diff
-           const cD = {
-             timeRemaining: () => 1 / 0
-           };
+           sU = null
+         }), []);
+         const XU = (0, EU.useCallback)((UU => {
+           hU = {
+             tab: UU
+           }, cU(UU)
+         }), []);
+         return [aU, XU]
+       }
+ 
+       function bU() {
+         const [UU, pU] = (0, EU.useState)(DU);
+         return nU(pU), (0, EU.useLayoutEffect)((() => {
+           pU(DU)
+         }), []), UU
+       }
+ ... (508 more added lines; see GitHub link above)
```

#### 683. `bundles/bloxd.io/main.js` (Changed code · before: `L21475-L21484` → after: `L82382-L82384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R82382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L82382-L82384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L82382-L82384) · [Before (L21475-L21484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21475-L21484)

```diff
-           function mD() {
-             var DD;
-             const ED = globalThis,
-               aD = null !== (DD = ED.nativeRequestIdleCallback) && void 0 !== DD ? DD : ED.requestIdleCallback,
-               cD = ED.cancelIdleCallback;
-             return "function" === typeof aD && "function" === typeof cD ? {
-               request: aD,
-               cancel: cD
-             } : void 0
-           }
+       function CU(UU, pU) {
+         return bU(hU(UU, pU))
+       }
```

#### 684. `bundles/bloxd.io/main.js` (Changed code · before: `L21486-L21502` → after: `L82386-L82636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R82386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L82386-L82636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L82386-L82636) · [Before (L21486-L21502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21486-L21502)

```diff
-           function kD() {
-             return void 0 !== mD()
-           }
-           const TD = function(DD) {
-             let {
-               timeoutMs: ED
-             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             const aD = mD();
-             if (void 0 !== aD) {
-               const {
-                 request: cD,
-                 cancel: mD
-               } = aD, kD = void 0 === ED ? cD.call(globalThis, DD) : cD.call(globalThis, DD, {
-                 timeout: ED
-               });
-               return () => {
- ... (1 more removed lines; see GitHub link above)
+       function rU(UU) {
+         const pU = new Set;
+         for (const cU of nU(UU)) {
+           var aU, EU;
+           const [UU, dU] = cU.split("|");
+           pU.add(`${UU}|${null!==(aU=null===(EU=(0,XU.g)(dU))||void 0===EU?void 0:EU[0])&&void 0!==aU?aU:dU}`)
+         }
+         return pU.size
+       }
+ 
+       function TU(UU, pU, aU) {
+         const EU = (0, XU.k)(UU, pU);
+         return !!EU && (!!sU(aU, EU.cosmeticPack) || bU(hU(UU, pU)).some((UU => sU(aU, UU))))
+       }
+ 
+       function fU(UU, pU) {
+ ... (235 more added lines; see GitHub link above)
```

#### 685. `bundles/bloxd.io/main.js` (Changed code · before: `L21504-L21510` → after: `L82638-L82893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R82638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L82638-L82893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L82638-L82893) · [Before (L21504-L21510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21504-L21510)

```diff
-             }
-             const kD = setTimeout((() => {
-               DD(cD)
-             }), 100);
-             return () => {
-               clearTimeout(kD)
-             }
+             })),
+             recipientHasSuperRank: HU === dU.t.id && "found" === nU.status && nU.hasSuperRank && !aU
+           }
+         }
+         const CU = bU > 0,
+           rU = (0, EU.Bc)(cU, sU) && cU.tier === HU;
+         return {
+           superRank: {
+             state: rU ? "subscribed" : CU ? "recharge" : "buy",
+             urgent: !rU && CU && bU <= hU
+           },
+           superRankDaysLeft: bU,
+           packs: vU.map((UU => {
+             var pU;
+             return {
+               pack: UU,
+ ... (240 more added lines; see GitHub link above)
```

#### 686. `bundles/bloxd.io/main.js` (Changed code · before: `L21512-L21526` → after: `L82895-L82939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R82895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L82895-L82939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L82895-L82939) · [Before (L21512-L21526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21512-L21526)

```diff
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => yD,
-             h: () => CD,
-             i: () => uD
-           });
-           var cD = aD(918),
-             mD = aD(925),
-             kD = aD(104),
-             TD = aD(934),
-             vD = aD(771);
-           let nD, sD = null;
- 
-           function ID() {
-             return nD ??= "undefined" !== typeof window && (0, TD.e)(), nD
+         }
+       }
+       class FU {
+         constructor(UU) {
+           this.handle = UU, this.kinds = (0, vU.t)().EnvelopeKind, this.type = 0, this.start = 0, this.errorCode = void 0, this.errorMessage = "", this.maxSendHeader = (0, vU.t)().jT.cW(), this.prefixLength = (0, vU.t)().jT.dW(), this.prefixPtr = void 0, this.envelopePtr = void 0 … [truncated]
+             this.live = !1
+           }))
+         }
+         usable() {
+           return this.live
+         }
+         readEnvelope(UU) {
+           0 === this.prefix.length && this.viewEnvelopeBuffers();
+           const pU = UU.length;
+           this.prefix.set(pU > this.prefixLength ? UU.subarray(0, this.prefixLength) : UU);
+           const aU = this.kinds;
+ ... (29 more added lines; see GitHub link above)
```

#### 687. `bundles/bloxd.io/main.js` (Changed code · before: `L21528-L21535` → after: `L82941-L82946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R82941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L82941-L82946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L82941-L82946) · [Before (L21528-L21535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21528-L21535)

```diff
- 
-           function uD() {
-             var DD, ED, aD, mD;
-             if (ID()) return !1;
-             if (null !== sD) return sD;
-             if ("intel" !== (0, kD.getGpuVendor)()) return !0;
-             const TD = null !== (DD = null !== (ED = null === (aD = (0, vD.h)()) || void 0 === aD ? void 0 : aD.renderer) && void 0 !== ED ? ED : null === (mD = (0, vD.t)()) || void 0 === mD ? void 0 : mD.renderer) && void 0 !== DD ? DD : "";
-             return FD((0, cD.m)(TD).family)
+           let cU;
+           this.input.view().set(pU);
+           try {
+             cU = this.handle.jW(UU, aU)
+           } catch (XU) {
+             return this.fail(XU, "building a frame"), null
```

#### 688. `bundles/bloxd.io/main.js` (Changed code · before: `L21537-L21539` → after: `L82948-L83052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R82948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L82948-L83052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L82948-L83052) · [Before (L21537-L21539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21537-L21539)

```diff
- 
-           function yD(DD) {
-             return !ID() && SD(DD)
+           return this.output.view().subarray(0, cU)
+         }
+         roomDataHeader(UU) {
+           if (!this.hasCipherPass) return null;
+           let pU;
+           try {
+             pU = this.handle.eW(UU)
+           } catch (aU) {
+             return this.fail(aU, "building a frame"), null
+           }
+           return this.output.view().subarray(0, pU)
+         }
+         viewEnvelopeBuffers() {
+           const UU = (0, vU.p)().buffer;
+           this.prefix = new fU(UU, this.prefixPtr, this.prefixLength), this.envelope = new WU(UU, this.envelopePtr, 2)
+         }
+ ... (89 more added lines; see GitHub link above)
```

#### 689. `bundles/bloxd.io/main.js` (Changed code · before: `L21542-L21547` → after: `L83100-L83163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83100-L83163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83100-L83163) · [Before (L21542-L21547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21542-L21547)

```diff
-           function SD(DD) {
-             if (null === DD || "" === DD.vendor) return null;
-             if ("intel" !== (0, kD.normaliseGpuVendor)(DD.vendor)) return !0;
-             const ED = (0, mD.g)(DD.vendor, DD.architecture);
-             return "other_intel" === ED ? null : FD(ED)
-           }
+               function aU(...UU) {
+                 return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+               }
+               aU(Xp[26]), np([
+                 [UU[Xp[5]]], UU[Xp[20]]
+               ] = cp, zU(UU[Xp[5]], UU[Xp[20]][aU(Xp[60]) + Xp[151]] ^ mU))
+             },
+             [XU(Xp[61])]: function(UU, pU, aU) {
+               aU || (aU = function(...UU) {
+                 UU[Xp[12]] = Xp[1]
+               }), pU || (pU = function(...pU) {
+                 return pU[Xp[12]] = Xp[2], typeof pp[pU[Xp[1]]] === Xp[17] ? pp[pU[Xp[1]]] = UU(ap[pU[Xp[1]]]) : pp[pU[Xp[1]]]
+               }), UU || (UU = function(...UU) {
+                 for (np(UU[Xp[12]] = Xp[2], UU[-Xp[64]] = '26@?:%<~e`{aB#c!^ufx|K$hR>Gr;w(]vP[F1nQMAZ"IEyodC3zs}),Sl&W5bt.H4p9gDJjk_V*0Li=Y+TX/7NqO8Um', UU[Xp[14]] = "" + (UU[Xp[1]] || ""), UU[Xp[63]] = UU[Xp[14]].length, UU[Xp[41]] = [], UU[Xp[57]] = Xp[1], UU[Xp[9]] = Xp[1], UU … [truncated]
+                   if (UU[Xp[6]] = UU[-Xp[64]].indexOf(UU[Xp[14]][UU[Xp[62]]]), UU[Xp[6]] !== -Xp[2])
+                     if (UU[Xp[36]] < Xp[1]) UU[Xp[36]] = UU[Xp[6]];
+ ... (48 more added lines; see GitHub link above)
```

#### 690. `bundles/bloxd.io/main.js` (Changed code · before: `L21549-L21550` → after: `L83165-L83176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83165-L83176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83165-L83176) · [Before (L21549-L21550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21549-L21550)

```diff
-           function CD(DD) {
-             sD = SD(DD)
+                 function dU(...UU) {
+                   return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = XU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                 }
+                 const HU = eU[cU % eU[dU(Xp[68])]],
+                   sU = eU[(cU + Xp[57]) % eU[dU(Xp[68])]];
+                 aU[cU] = aU[cU] ^ HU ^ EU[dU(Xp[94])] ^ cU + aU[dU(Xp[68])] * Xp[28] ^ sU ^ mU
+               }
+               return aU
+             }
+           }), pU === XU(Xp[0]) + XU(137)) {
+           function hU(...UU) {
+             UU[Xp[12]] = Xp[1]
```

#### 691. `bundles/bloxd.io/main.js` (Changed code · before: `L21553-L21567` → after: `L83201-L83203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83201-L83203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83201-L83203) · [Before (L21553-L21567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21553-L21567)

```diff
-           function FD(DD) {
-             return "intel_arc" === DD || "intel_xe_lpg_plus" === DD
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => eD,
-             h: () => nD,
-             l: () => CD,
-             m: () => uD,
-             n: () => ID,
-             r: () => FD,
-             s: () => VD
-           });
-           var cD = aD(104),
-             mD = aD(771);
+               function dU(UU) {
+                 return typeof pp[UU] === Xp[17] ? pp[UU] = cU(ap[UU]) : pp[UU]
+               }
```

#### 692. `bundles/bloxd.io/main.js` (Changed code · before: `L21569-L21582` → after: `L83205-L83208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83205-L83208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83205-L83208) · [Before (L21569-L21582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21569-L21582)

```diff
-           function kD(DD, ED, aD) {
-             switch (DD) {
-               case "windows":
-                 return "intel" === ED ? `windows_intel_${aD()}` : "nvidia" === ED || "amd" === ED ? `windows_${ED}` : "other";
-               case "macos":
-                 return "apple" === ED ? "mac_apple" : "mac_other";
-               case "chrome_os":
-                 return "intel" === ED ? "chromeos_intel" : "chromeos_other";
-               case "android":
-                 return "qualcomm" === ED || "arm" === ED ? `android_${ED}` : "android_other";
-               case "ios":
-                 return "ios";
-               default:
-                 return "other"
+               function HU(...UU) {
+                 UU[Xp[12]] = Xp[1]
+               }
+               dU(144) in Dp && HU(), Ap(aU, pU[-Xp[72]])
```

#### 693. `bundles/bloxd.io/main.js` (Changed code · before: `L21585-L21642` → after: `L83212-L83213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83212-L83213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83212-L83213) · [Before (L21585-L21642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21585-L21642)

```diff
-           const TD = [
-               [
-                 ["46d0", "46d1", "46d2", "46d3", "46d4"], "intel_xe_lp", "low"
-               ]
-             ],
-             vD = [
-               [
-                 ["01", "04", "0a", "0d", "0f", "16", "22"], "intel_gen7_8", "low"
-               ],
-               [
-                 ["19", "59", "5a", "31", "3e", "87", "9b"], "intel_gen9", "low"
-               ],
-               [
-                 ["45", "4e", "98"], "intel_gen11", "low"
-               ],
-               [
- ... (42 more removed lines; see GitHub link above)
+           HU = Ep[UU] || (Ep[UU] = DU())
+         } else {
```

#### 694. `bundles/bloxd.io/main.js` (Changed code · before: `L21644-L21655` → after: `L83215-L83226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83215-L83226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83215-L83226) · [Before (L21644-L21655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21644-L21655)

```diff
-             const ED = DD.toLowerCase(),
-               aD = ID(ED),
-               cD = void 0 === aD ? void 0 : yD(aD);
-             if (void 0 !== cD) return cD;
-             for (const [mD, kD, TD] of sD)
-               if (mD.test(ED)) return {
-                 family: kD,
-                 tier: TD
-               };
-             return {
-               family: "other_intel",
-               tier: "unknown"
+             var pU, aU, EU, cU, XU, dU, HU;
+             for (np(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = Xp[1], XU = Xp[1], dU = -Xp[2]), HU = Xp[1]; HU < aU; HU++) {
+               var sU = '6105<,u@/U$e&xN.F>a;bL]T`7S=+Ezo!t|I#On:RBQA"9crg{d^)KZvWHwC_yk~8pM*3j4GXfVDl[(PJY?2iqsm%h}'.indexOf(pU[HU]);
+               if (sU !== -Xp[2])
+                 if (dU < Xp[1]) dU = sU;
+                 else {
+                   np(dU += sU * Xp[29], cU |= dU << XU, XU += (dU & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                   do {
+                     np(EU.push(cU & Xp[11]), cU >>= Xp[3], XU -= Xp[3])
+                   } while (XU > Xp[7]);
+                   dU = -Xp[2]
+                 }
```

#### 695. `bundles/bloxd.io/main.js` (Changed code · before: `L21659-L21669` → after: `L83231-L83232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83231-L83232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83231-L83232) · [Before (L21659-L21669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21659-L21669)

```diff
-           function yD(DD) {
-             for (const [ED, aD, cD] of TD)
-               if (ED.includes(DD)) return {
-                 family: aD,
-                 tier: cD
-               };
-             for (const [ED, aD, cD] of vD)
-               if (ED.includes(DD.slice(0, 2))) return {
-                 family: aD,
-                 tier: cD
-               }
+           function AU(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = vU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
```

#### 696. `bundles/bloxd.io/main.js` (Changed code · before: `L21673-L21681` → after: `L83235-L83247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83235-L83247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83235-L83247) · [Before (L21673-L21681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21673-L21681)

```diff
-           function CD() {
-             var DD;
-             return SD ??= function() {
-               const DD = (0, cD.getOperatingSystem)();
-               if ("windows" !== DD) return jD(DD, (0, cD.getGpuVendor)());
-               const ED = (0, mD.t)();
-               return null === ED ? null : VD(ED)
-             }(), null !== (DD = SD) && void 0 !== DD ? DD : "other"
-           }
+           function nU(...UU) {
+             function pU(...UU) {
+               for (np(UU[Xp[12]] = Xp[2], UU[Xp[79]] = 'ZKi~@4SlsfdLQ+RW6u|TPqoYa,"cz?DAG`._C$#*r8vp)HtgO(}=:ehBNmIVXEnbj1JUykF&w^x;29/%!537{>[0<]M', UU[Xp[20]] = "" + (UU[Xp[1]] || ""), UU[Xp[27]] = UU[Xp[20]].length, UU[Xp[80]] = [], UU[Xp[16]] = Xp[1], UU[Xp[22]] = Xp[1], UU[X … [truncated]
+                 if (UU[-Xp[61]] = UU[Xp[79]].indexOf(UU[Xp[20]][UU[-Xp[60]]]), UU[-Xp[61]] !== -Xp[2])
+                   if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[-Xp[61]];
+                   else {
+                     np(UU[Xp[7]] += UU[-Xp[61]] * Xp[29], UU[Xp[16]] |= UU[Xp[7]] << UU[Xp[22]], UU[Xp[22]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                     do {
+                       np(UU[Xp[80]].push(UU[Xp[16]] & Xp[11]), UU[Xp[16]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                     } while (UU[Xp[22]] > Xp[7]);
+                     UU[Xp[7]] = -Xp[2]
+                   } return UU[Xp[7]] > -Xp[2] && UU[Xp[80]].push((UU[Xp[16]] | UU[Xp[7]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[80]])
+             }
```

#### 697. `bundles/bloxd.io/main.js` (Changed code · before: `L21683-L21689` → after: `L83249-L83250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83249-L83250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83249-L83250) · [Before (L21683-L21689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21683-L21689)

```diff
-           function FD(DD) {
-             if (null !== SD) return SD;
-             const ED = (0, cD.getOperatingSystem)(),
-               aD = (0, mD.n)();
-             if ("windows" === ED) {
-               const DD = null === aD ? (0, mD.q)() : aD;
-               return DD ? VD(DD) : null
+             function aU(...UU) {
+               return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
```

#### 698. `bundles/bloxd.io/main.js` (Changed code · before: `L21691-L21693` → after: `L83252-L83265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83252-L83265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83252-L83265) · [Before (L21691-L21693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21691-L21693)

```diff
-             const kD = DD || (null === aD || void 0 === aD ? void 0 : aD.vendor);
-             return kD ? jD(ED, (0, cD.normaliseGpuVendor)(kD)) : null
-           }
+             UU[Xp[12]] = Xp[1],
+               function(...UU) {
+                 function pU(...UU) {
+                   for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = 'yQaiPmrRbcEspkgT3+/2tvZ[^.=1,6|8!)&;H}]`K_oF:$#l7z>WS*A(nC5V"N?BYXDqIOwxhf@M4Gd9u<{%UJL0je~', UU[-Xp[8]] = "" + (UU[Xp[1]] || ""), UU[-Xp[81]] = UU[-Xp[8]].length, UU[Xp[10]] = [], UU[-Xp[84]] = Xp[1], UU[Xp[22]] = Xp[1], … [truncated]
+                     if (UU[-Xp[82]] = UU[Xp[5]].indexOf(UU[-Xp[8]][UU[Xp[43]]]), UU[-Xp[82]] !== -Xp[2])
+                       if (UU[-Xp[83]] < Xp[1]) UU[-Xp[83]] = UU[-Xp[82]];
+                       else {
+                         np(UU[-Xp[83]] += UU[-Xp[82]] * Xp[29], UU[-Xp[84]] |= UU[-Xp[83]] << UU[Xp[22]], UU[Xp[22]] += (UU[-Xp[83]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                         do {
+                           np(UU[Xp[10]].push(UU[-Xp[84]] & Xp[11]), UU[-Xp[84]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                         } while (UU[Xp[22]] > Xp[7]);
+                         UU[-Xp[83]] = -Xp[2]
+                       } return UU[-Xp[83]] > -Xp[2] && UU[Xp[10]].push((UU[-Xp[84]] | UU[-Xp[83]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[10]])
+                 }
```

#### 699. `bundles/bloxd.io/main.js` (Changed code · before: `L21695-L21697` → after: `L83267-L83271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83267-L83271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83267-L83271) · [Before (L21695-L21697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21695-L21697)

```diff
-           function jD(DD, ED) {
-             return kD(DD, ED, (() => "unknown"))
-           }
+                 function aU(UU) {
+                   var pU, aU, EU, cU, XU = [];
+                   for (np(pU = Xp[1], aU = UU.length, EU = void 0, cU = void 0); pU < aU;) np(EU = UU.charCodeAt(pU++), EU >= Xp[89] && EU <= Xp[125] && pU < aU ? (64512 & (cU = UU.charCodeAt(pU++))) == Xp[90] ? XU.push(((EU & Xp[85]) << Xp[88]) + (cU & Xp[85]) + Xp[86]) : (XU.pu … [truncated]
+                   return XU
+                 }
```

#### 700. `bundles/bloxd.io/main.js` (Changed code · before: `L21699-L21701` → after: `L83273-L83276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83273-L83276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83273-L83276) · [Before (L21699-L21701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21699-L21701)

```diff
-           function VD(DD) {
-             return kD("windows", (0, cD.normaliseGpuVendor)(DD.vendor), (() => uD(DD.renderer).tier))
-           }
+                 function EU(...pU) {
+                   for (np(pU[Xp[12]] = Xp[2], pU[Xp[5]] = pU[Xp[1]].length, pU[Xp[37]] = -Xp[2], pU[Xp[27]] = Xp[18], pU[Xp[87]] = ""); ++pU[Xp[37]] < pU[Xp[5]];) pU[Xp[27]] = pU[Xp[1]][pU[Xp[37]]], pU[Xp[27]] > Xp[127] && np(pU[Xp[27]] -= Xp[86], pU[Xp[87]] += UU[Xp[2]](pU[Xp[27 … [truncated]
+                   return pU[Xp[87]]
+                 }
```

#### 701. `bundles/bloxd.io/main.js` (Changed code · before: `L21703-L21826` → after: `L83278-L83291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83278-L83291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83278-L83291) · [Before (L21703-L21826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21703-L21826)

```diff
-           function eD(DD, ED) {
-             const aD = DD * ED / 1e6;
-             return aD < 1 ? "under_1" : aD < 2 ? "1_to_2" : aD < 4 ? "2_to_4" : "4_plus"
-           }
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             B: () => PD,
-             b: () => QD,
-             e: () => tD,
-             g: () => bD,
-             j: () => eD,
-             m: () => rD,
-             q: () => WD,
-             s: () => ND,
-             t: () => KD,
-             w: () => qD,
- ... (108 more removed lines; see GitHub link above)
+                 function cU(...UU) {
+                   if (UU[Xp[12]] = Xp[2], UU[Xp[1]] >= Xp[89] && UU[Xp[1]] <= Xp[126]) {
+                     function pU(...UU) {
+                       for (np(UU[Xp[12]] = Xp[2], UU[Xp[93]] = 'G6bjICkNB.V]vm7<U1uRHTsSF/nM>~r9;Qfh)4(,5`A^3LZW*+82a_&gzt}w@|xEiOXJ%lDY#[o?eqKyd:$c=0Pp!"{', UU[-Xp[91]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[-Xp[91]].length, UU[Xp[10]] = [], UU[Xp[16]] = Xp[1], UU[Xp[22]] = X … [truncated]
+                         if (UU[Xp[6]] = UU[Xp[93]].indexOf(UU[-Xp[91]][UU[Xp[3]]]), UU[Xp[6]] !== -Xp[2])
+                           if (UU[-Xp[92]] < Xp[1]) UU[-Xp[92]] = UU[Xp[6]];
+                           else {
+                             np(UU[-Xp[92]] += UU[Xp[6]] * Xp[29], UU[Xp[16]] |= UU[-Xp[92]] << UU[Xp[22]], UU[Xp[22]] += (UU[-Xp[92]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                             do {
+                               np(UU[Xp[10]].push(UU[Xp[16]] & Xp[11]), UU[Xp[16]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                             } while (UU[Xp[22]] > Xp[7]);
+                             UU[-Xp[92]] = -Xp[2]
+                           } return UU[-Xp[92]] > -Xp[2] && UU[Xp[10]].push((UU[Xp[16]] | UU[-Xp[92]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[10]])
+                     }
```

#### 702. `bundles/bloxd.io/main.js` (Changed code · before: `L21828-L21834` → after: `L83293-L83298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83293-L83298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83293-L83298) · [Before (L21828-L21834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21828-L21834)

```diff
-           function VD(DD, ED) {
-             var aD;
-             return null === (aD = DD.find((DD => {
-               let [aD] = DD;
-               return aD.test(ED)
-             }))) || void 0 === aD ? void 0 : aD[1]
-           }
+                     function aU(...UU) {
+                       return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                     }
+                     throw Error(aU(Xp[99]) + aU(149) + aU(150) + UU[Xp[1]].toString(Xp[114]).toUpperCase() + (aU(151) + aU(152) + aU(Xp[69]) + Xp[16]))
+                   }
+                 }
```

#### 703. `bundles/bloxd.io/main.js` (Changed code · before: `L21836-L21862` → after: `L83300-L83319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83300-L83319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83300-L83319) · [Before (L21836-L21862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21836-L21862)

```diff
-           function eD(DD, ED) {
-             var aD, cD;
-             if ((0, TD.e)(ED)) return "unknown";
-             if ((0, TD.i)(ED)) return "other";
-             const kD = ED.toLowerCase().trim();
-             var vD;
-             if (/\b(mali|immortalis)\b/.test(kD)) return null !== (vD = VD(sD, kD)) && void 0 !== vD ? vD : "other_arm";
-             const jD = /\badreno\D*(\d)\d\d/.exec(kD);
-             var eD;
-             if (jD) return null !== (eD = ID[jD[1]]) && void 0 !== eD ? eD : "other_qualcomm";
-             if (/powervr|\bimg\b/.test(kD)) return /rogue|\bg[emt]\d{4}/.test(kD) ? "powervr_rogue" : /[bd]-series|\b[bd]x[met]\b/.test(kD) ? "powervr_b_d" : "other_powervr";
-             if (/xclipse/.test(kD)) return "samsung_xclipse";
-             if (/\bapple\b/.test(kD)) return "apple";
-             const bD = null !== (aD = VD(CD, kD)) && void 0 !== aD ? aD : (0, mD.normaliseGpuVendor)(DD),
-               WD = nD.h.test(kD) ? void 0 : function(DD, ED) {
-                 switch (DD) {
- ... (11 more removed lines; see GitHub link above)
+                 function XU(...pU) {
+                   return pU[Xp[12]] = Xp[14], UU[Xp[2]](pU[Xp[1]] >> pU[Xp[2]] & Xp[21] | Xp[61])
+                 }
+ 
+                 function dU(...pU) {
+                   return pU[Xp[12]] = Xp[2], (4294967168 & pU[Xp[1]]) == Xp[1] ? UU[Xp[2]](pU[Xp[1]]) : (pU[-Xp[94]] = "", (4294965248 & pU[Xp[1]]) == Xp[1] ? pU[-Xp[94]] = UU[Xp[2]](pU[Xp[1]] >> Xp[22] & Xp[95] | Xp[101]) : (4294901760 & pU[Xp[1]]) == Xp[1] ? np(cU(pU[Xp[1]]), p … [truncated]
+                 }
+ 
+                 function HU(...pU) {
+                   function aU(...UU) {
+                     for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = '(Pad>0Hkpqr#=!EK<,hz.jleLWmgi_:AfY}y;`QDGCo[I@^Vb~7x53{?6MZUw/B2%XsSO]+"RNT&$1)tJ9nF|vuc48*', UU[Xp[99]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[Xp[99]].length, UU[Xp[41]] = [], UU[-Xp[52]] = Xp[1], UU[Xp[22]] = Xp[1] … [truncated]
+                       if (UU[Xp[39]] = UU[Xp[5]].indexOf(UU[Xp[99]][UU[Xp[93]]]), UU[Xp[39]] !== -Xp[2])
+                         if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[39]];
+                         else {
+                           np(UU[Xp[7]] += UU[Xp[39]] * Xp[29], UU[-Xp[52]] |= UU[Xp[7]] << UU[Xp[22]], UU[Xp[22]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                           do {
+ ... (4 more added lines; see GitHub link above)
```

#### 704. `bundles/bloxd.io/main.js` (Changed code · before: `L21864-L21867` → after: `L83321-L83325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83321-L83325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83321-L83325) · [Before (L21864-L21867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21864-L21867)

```diff
-                   case "amd":
-                     return VD(SD, ED);
-                   default:
-                     return
+                   if (pU[Xp[12]] = Xp[1], UU[Xp[20]] >= UU[Xp[27]]) throw Error(AU(Xp[56]));
+                   if (np(pU[Xp[20]] = UU[Xp[100]][UU[Xp[20]]] & Xp[11], UU[Xp[20]]++), (pU[Xp[20]] & Xp[101]) == Xp[61]) return pU[Xp[20]] & Xp[21];
+                   throw Error(function(...UU) {
+                     return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = aU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                   }(155))
```

#### 705. `bundles/bloxd.io/main.js` (Changed code · before: `L21873-L21878` → after: `L83328-L83353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83328-L83353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83328-L83353) · [Before (L21873-L21878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21873-L21878)

```diff
-           function bD(DD, ED) {
-             var aD, cD, kD;
-             const TD = (0, mD.normaliseGpuVendor)(DD),
-               vD = ED.toLowerCase().replace(/[^a-z0-9]/g, "");
-             return null !== (aD = null !== (cD = null === (kD = jD[TD]) || void 0 === kD ? void 0 : kD[vD]) && void 0 !== cD ? cD : FD[TD]) && void 0 !== aD ? aD : "other"
-           }
+                 function sU(...pU) {
+                   function aU(...UU) {
+                     for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = 'r?["4`]=!6+^%:_u039*|~QO{BP1.XAJfnGbHNcLRIoKeEmhFadiYUk7Zq/&2Tt>vVwDC,l(};)gz8$xy#5pSWsM<j@', UU[Xp[102]] = "" + (UU[Xp[1]] || ""), UU[Xp[27]] = UU[Xp[102]].length, UU[Xp[41]] = [], UU[Xp[16]] = Xp[1], UU[Xp[22]] = Xp[1 … [truncated]
+                       if (UU[Xp[6]] = UU[Xp[5]].indexOf(UU[Xp[102]][UU[Xp[43]]]), UU[Xp[6]] !== -Xp[2])
+                         if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[6]];
+                         else {
+                           np(UU[Xp[7]] += UU[Xp[6]] * Xp[29], UU[Xp[16]] |= UU[Xp[7]] << UU[Xp[22]], UU[Xp[22]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                           do {
+                             np(UU[Xp[41]].push(UU[Xp[16]] & Xp[11]), UU[Xp[16]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                           } while (UU[Xp[22]] > Xp[7]);
+                           UU[Xp[7]] = -Xp[2]
+                         } return UU[Xp[7]] > -Xp[2] && UU[Xp[41]].push((UU[Xp[16]] | UU[Xp[7]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[41]])
+                   }
+                   if (pU[Xp[12]] = Xp[1], np(pU[Xp[5]] = Xp[18], pU[Xp[2]] = Xp[18], pU[Xp[14]] = Xp[18], pU[Xp[10]] = Xp[18], pU[-Xp[106]] = Xp[18]), UU[Xp[20]] > UU[Xp[27]]) {
+                     function EU(...UU) {
+                       for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = '4w]&XD$vP6y!2L"cV+Ga:eont3%<7JWC=~jQE.sR|Smq(9T;Y)l}B{,x/hF?rifH0pgd`Z5Oku^I1z>K*AUb@#M_8N[', UU[-Xp[103]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[-Xp[103]].length, UU[Xp[10]] = [], UU[Xp[16]] = Xp[1], UU[Xp[0]] = X … [truncated]
+ ... (10 more added lines; see GitHub link above)
```

#### 706. `bundles/bloxd.io/main.js` (Changed code · before: `L21880-L21884` → after: `L83355-L83376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83355-L83376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83355-L83376) · [Before (L21880-L21884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21880-L21884)

```diff
-           function WD(DD, ED) {
-             const aD = jD[(0, mD.normaliseGpuVendor)(DD)];
-             return void 0 !== aD && Object.values(aD).includes(ED)
-           }
-           const wD = "wasmRendererGlFamily";
+                     function XU(...UU) {
+                       return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = EU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                     }
+                     throw Error(XU(156))
+                   }
+                   if (UU[Xp[20]] == UU[Xp[27]]) return Xp[42];
+                   if (np(pU[Xp[5]] = UU[Xp[100]][UU[Xp[20]]] & Xp[11], UU[Xp[20]]++), (pU[Xp[5]] & Xp[61]) == Xp[1]) return pU[Xp[5]];
+                   if ((pU[Xp[5]] & Xp[64]) == Xp[101]) {
+                     if (np(pU[Xp[2]] = HU(), pU[-Xp[106]] = (pU[Xp[5]] & Xp[95]) << Xp[22] | pU[Xp[2]]), pU[-Xp[106]] >= Xp[61]) return pU[-Xp[106]];
+                     {
+                       function dU(...UU) {
+                         for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = ',DGIdaXKeQ5Z;[Mi|^>lm{p"rqhf%x(JsPb~&HC<+?.B}#1$]c4F*8oR3!S6TW0v=`:AnygV9juO2NYk)_EUtwz7/@L', UU[Xp[20]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[Xp[20]].length, UU[Xp[10]] = [], UU[Xp[16]] = Xp[1], UU[Xp[107]] = X … [truncated]
+                           if (UU[Xp[39]] = UU[Xp[2]].indexOf(UU[Xp[20]][UU[Xp[3]]]), UU[Xp[39]] !== -Xp[2])
+                             if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[39]];
+                             else {
+                               np(UU[Xp[7]] += UU[Xp[39]] * Xp[29], UU[Xp[16]] |= UU[Xp[7]] << UU[Xp[107]], UU[Xp[107]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+ ... (6 more added lines; see GitHub link above)
```

#### 707. `bundles/bloxd.io/main.js` (Changed code · before: `L21886-L21888` → after: `L83378-L83403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83378-L83403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83378-L83403) · [Before (L21886-L21888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21886-L21888)

```diff
-           function MD(DD, ED) {
-             const aD = eD(DD, ED);
-             vD.h.getItem(wD) !== aD && vD.h.setItem(wD, aD)
+                       function sU(...UU) {
+                         return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = dU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                       }
+                       throw Error(sU(Xp[132]))
+                     }
+                   }
+                   if ((pU[Xp[5]] & Xp[108]) == Xp[64]) {
+                     if (np(pU[Xp[2]] = HU(), pU[Xp[14]] = HU(), pU[-Xp[106]] = (pU[Xp[5]] & Xp[81]) << Xp[24] | pU[Xp[2]] << Xp[22] | pU[Xp[14]]), pU[-Xp[106]] >= 2048) return cU(pU[-Xp[106]]), pU[-Xp[106]];
+                     throw Error(AU(158))
+                   }
+                   if ((pU[Xp[5]] & Xp[98]) == Xp[108] && (np(pU[Xp[2]] = HU(), pU[Xp[14]] = HU(), pU[Xp[10]] = HU(), pU[-Xp[106]] = (pU[Xp[5]] & Xp[7]) << Xp[96] | pU[Xp[2]] << Xp[24] | pU[Xp[14]] << Xp[22] | pU[Xp[10]]), pU[-Xp[106]] >= Xp[86] && pU[-Xp[106]] <= 1114111)) return … [truncated]
+                   throw Error(function(...UU) {
+                     return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = aU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                   }(159))
+                 }
+                 UU[Xp[12]] = Xp[2], UU[Xp[2]] = String.fromCharCode, np(UU[Xp[100]] = Xp[18], UU[Xp[27]] = Xp[18], UU[Xp[20]] = Xp[18]), np(UU[Xp[1]].version = function(...UU) {
+ ... (10 more added lines; see GitHub link above)
```

#### 708. `bundles/bloxd.io/main.js` (Changed code · before: `L21890-L21894` → after: `L83405-L83418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83405-L83418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83405-L83418) · [Before (L21890-L21894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21890-L21894)

```diff
- 
-           function AD() {
-             var DD;
-             const ED = vD.h.getItem(wD);
-             return null !== (DD = cD.p.find((DD => DD === ED && "_unloaded" !== DD))) && void 0 !== DD ? DD : null
+           AU(Xp[58]) in Dp && nU(), HU = sU[UU]()
+         }
+         if (aU === XU(Xp[113]) + XU(164)) {
+           function MU(...UU) {
+             for (np(UU[Xp[12]] = Xp[2], UU[-Xp[109]] = '9RZpmBWnTgqXcGbeY$A~{|s7P#;<uDyE1,Fvol)+Qh[(C3zV"JN`HxwLIS.kM2O^4=&0@?jKa5}fU8i/r*t6_d!%>:]', UU[-Xp[108]] = "" + (UU[Xp[1]] || ""), UU[Xp[27]] = UU[-Xp[108]].length, UU[-Xp[110]] = [], UU[Xp[57]] = Xp[1], UU[Xp[22]] = Xp[1] … [truncated]
+               if (UU[Xp[6]] = UU[-Xp[109]].indexOf(UU[-Xp[108]][UU[Xp[43]]]), UU[Xp[6]] !== -Xp[2])
+                 if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[6]];
+                 else {
+                   np(UU[Xp[7]] += UU[Xp[6]] * Xp[29], UU[Xp[57]] |= UU[Xp[7]] << UU[Xp[22]], UU[Xp[22]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                   do {
+                     np(UU[-Xp[110]].push(UU[Xp[57]] & Xp[11]), UU[Xp[57]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                   } while (UU[Xp[22]] > Xp[7]);
+                   UU[Xp[7]] = -Xp[2]
+                 } return UU[Xp[7]] > -Xp[2] && UU[-Xp[110]].push((UU[Xp[57]] | UU[Xp[7]] << UU[Xp[22]]) & Xp[11]), sp(UU[-Xp[110]])
```

#### 709. `bundles/bloxd.io/main.js` (Changed code · before: `L21897-L21899` → after: `L83421-L83422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83421-L83422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83421-L83422) · [Before (L21897-L21899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21897-L21899)

```diff
-           function PD(DD) {
-             const ED = AD();
-             return null !== ED && WD(DD, ED) ? ED : bD(DD, "")
+           function KU(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = MU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
```

#### 710. `bundles/bloxd.io/main.js` (Changed code · before: `L21902-L21904` → after: `L83425-L83426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83425-L83426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83425-L83426) · [Before (L21902-L21904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21902-L21904)

```diff
-           function ND() {
-             const DD = (0, kD.h)();
-             return null === DD ? AD() : eD(DD.vendor, DD.renderer)
+           function VU(...UU) {
+             UU[Xp[12]] = Xp[1]
```

#### 711. `bundles/bloxd.io/main.js` (Changed code · before: `L21906-L21909` → after: `L83428-L83429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83428-L83429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83428-L83429) · [Before (L21906-L21909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21906-L21909)

```diff
-           let GD = null;
- 
-           function tD() {
-             return GD ??= HD(), GD
+           return KU(165) + "r" in Dp && VU(), {
+             [KU(168) + KU(169)]: HU
```

#### 712. `bundles/bloxd.io/main.js` (Changed code · before: `L21911-L21914` → after: `L83431-L83442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83431-L83442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83431-L83442) · [Before (L21911-L21914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21911-L21914)

```diff
- 
-           function KD() {
-             var DD;
-             return null !== (DD = GD) && void 0 !== DD ? DD : HD()
+         } {
+           function bU(...UU) {
+             for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = '3ijSQWpB8aNA@V6XP2h9Lkt)_Ke7rfzOd~*U:ZqF}Hg%`<JM{]yo4In>Y/^RG!5TDExC=mlw&0;+b($vs#.c[1"?u|,', UU[Xp[20]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[Xp[20]].length, UU[Xp[45]] = [], UU[Xp[57]] = Xp[1], UU[Xp[9]] = Xp[1], UU[Xp[11 … [truncated]
+               if (UU[Xp[39]] = UU[Xp[5]].indexOf(UU[Xp[20]][UU[Xp[3]]]), UU[Xp[39]] !== -Xp[2])
+                 if (UU[Xp[112]] < Xp[1]) UU[Xp[112]] = UU[Xp[39]];
+                 else {
+                   np(UU[Xp[112]] += UU[Xp[39]] * Xp[29], UU[Xp[57]] |= UU[Xp[112]] << UU[Xp[9]], UU[Xp[9]] += (UU[Xp[112]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                   do {
+                     np(UU[Xp[45]].push(UU[Xp[57]] & Xp[11]), UU[Xp[57]] >>= Xp[3], UU[Xp[9]] -= Xp[3])
+                   } while (UU[Xp[9]] > Xp[7]);
+                   UU[Xp[112]] = -Xp[2]
+                 } return UU[Xp[112]] > -Xp[2] && UU[Xp[45]].push((UU[Xp[57]] | UU[Xp[112]] << UU[Xp[9]]) & Xp[11]), sp(UU[Xp[45]])
```

#### 713. `bundles/bloxd.io/main.js` (Changed code · before: `L21917-L21920` → after: `L83445-L83446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83445-L83446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83445-L83446) · [Before (L21917-L21920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21917-L21920)

```diff
-           function HD() {
-             var DD;
-             const ED = (0, kD.f)();
-             return null !== (DD = QD()) && void 0 !== DD ? DD : null === ED ? null : bD(ED.vendor, ED.architecture)
+           function CU(UU) {
+             return typeof pp[UU] === Xp[17] ? pp[UU] = bU(ap[UU]) : pp[UU]
```

#### 714. `bundles/bloxd.io/main.js` (Changed code · before: `L21923-L21933` → after: `L83449-L83453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83449-L83453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83449-L83453) · [Before (L21923-L21933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21923-L21933)

```diff
-           function QD() {
-             const DD = (0, kD.h)();
-             if (null !== DD) return eD(DD.vendor, DD.renderer);
-             const ED = (0, kD.f)();
-             if (null === ED) return null;
-             if ("" === ED.architecture || (0, kD.d)()) {
-               const DD = AD();
-               return null !== DD && WD(ED.vendor, DD) ? DD : null
-             }
-             return bD(ED.vendor, ED.architecture)
-           }
+           function rU(...UU) {
+             np(UU[Xp[12]] = Xp[1], UU[Xp[5]] = function(...UU) {
+               function pU(...UU) {
+                 return UU[Xp[12]] = Xp[14], dU(cU(sU(UU[Xp[1]]), sU(UU[Xp[2]])))
+               }
```

#### 715. `bundles/bloxd.io/main.js` (Changed code · before: `L21935-L21956` → after: `L83455-L83457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83455-L83457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83455-L83457) · [Before (L21935-L21956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21935-L21956)

```diff
-           function rD(DD, ED) {
-             if (DD) {
-               const ED = DD.trim(),
-                 aD = nD.h.test(ED),
-                 cD = function(DD) {
-                   var ED, aD, cD;
-                   const mD = /^angle \((.*)\)$/i.exec(DD);
-                   if (!mD) return DD;
-                   const kD = mD[1].split(", "),
-                     TD = null !== (ED = kD[1]) && void 0 !== ED ? ED : kD[0];
-                   return null !== (aD = null === (cD = /^vulkan [\d.]+ \((.*)\)$/i.exec(TD)) || void 0 === cD ? void 0 : cD[1]) && void 0 !== aD ? aD : TD.replace(/^angle metal renderer:\s*/i, "")
-                 }(ED.replace(nD.h, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
-                 mD = (0, nD.n)(cD),
-                 kD = `${void 0===mD?"":`:${mD}`}${aD?":similar":""}`;
-               return `${cD.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-kD.length)}${kD}`
-             }
- ... (6 more removed lines; see GitHub link above)
+               function aU(...UU) {
+                 return UU[Xp[12]] = Xp[28], HU(cU(sU(UU[Xp[1]]), sU(UU[Xp[2]])), UU[Xp[14]])
+               }
```

#### 716. `bundles/bloxd.io/main.js` (Changed code · before: `L21958-L21975` → after: `L83459-L83461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83459-L83461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83459-L83461) · [Before (L21958-L21975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21958-L21975)

```diff
-           function qD() {
-             var DD, ED;
-             return rD(null !== (DD = null === (ED = (0, kD.h)()) || void 0 === ED ? void 0 : ED.renderer) && void 0 !== DD ? DD : null, (0, kD.f)())
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => vD
-           });
-           var cD = aD(951),
-             mD = aD(104),
-             kD = aD(938);
-           const TD = new Set(Object.values(cD.e).flatMap((DD => DD.filter((DD => {
-             let [ED] = DD;
-             return cD.j.includes(ED)
-           })).flatMap((DD => {
-             let [, ED] = DD;
- ... (2 more removed lines; see GitHub link above)
+               function EU(UU) {
+                 return DU(TU(hU(UU), UU.length * Xp[3]))
+               }
```

#### 717. `bundles/bloxd.io/main.js` (Changed code · before: `L21977-L21996` → after: `L83463-L83470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83463-L83470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83463-L83470) · [Before (L21977-L21996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21977-L21996)

```diff
-           function vD() {
-             if ("ios" !== (0, mD.getOperatingSystem)()) return !1;
-             const {
-               screenWidth: DD,
-               screenHeight: ED,
-               devicePixelRatio: aD
-             } = (0, kD.f)();
-             return function(DD, ED, aD) {
-               return TD.has((0, cD.n)(DD, ED, aD))
-             }(DD, ED, aD)
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => ID,
-             e: () => sD,
-             f: () => TD
- ... (4 more removed lines; see GitHub link above)
+               function cU(UU, pU) {
+                 var aU, EU, cU = hU(UU);
+                 cU.length > Xp[114] && (cU = TU(cU, UU.length * Xp[3]));
+                 var XU = Array(Xp[114]),
+                   dU = Array(Xp[114]);
+                 for (aU = Xp[1]; aU < Xp[114]; aU++) np(XU[aU] = 909522486 ^ cU[aU], dU[aU] = 1549556828 ^ cU[aU]);
+                 return EU = TU(XU.concat(hU(pU)), Xp[116] + pU.length * Xp[3]), DU(TU(dU.concat(EU), hp(CU(176) + Xp[115], Xp[116], 256)))
+               }
```

#### 718. `bundles/bloxd.io/main.js` (Changed code · before: `L21998-L22005` → after: `L83472-L83473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83472-L83473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83472-L83473) · [Before (L21998-L22005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L21998-L22005)

```diff
-           function TD() {
-             return {
-               ...(0, kD.k)(),
-               hardwareConcurrency: navigator.hardwareConcurrency
-             }
-           }
-           const vD = new Set(["428x926@3", "393x852@3", "430x932@3", "402x874@3", "440x956@3", "420x912@3"]),
-             nD = 8;
+               function XU(pU) {
+                 var aU, EU, cU, XU;
```

#### 719. `bundles/bloxd.io/main.js` (Changed code · before: `L22007-L22009` → after: `L83475-L83486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83475-L83486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83475-L83486) · [Before (L22007-L22009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22007-L22009)

```diff
-           function sD(DD) {
-             return Math.min(DD.screenWidth, DD.screenHeight) >= cD.i ? DD.hardwareConcurrency >= nD ? "ipad_m" : "ipad" : vD.has((0, cD.n)(DD.screenWidth, DD.screenHeight, DD.devicePixelRatio)) ? "iphone_6gb" : "iphone"
-           }
+                 function HU(...UU) {
+                   for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = 'zdTVo*pi;9uc0vaRNqt`}GbD>lKJhCH~P7|M:w3Qf[YZ.B]k+Os)"m^&I5j%$x1?S_6X!n#4EgF,Ae@=yUL2/W{(8r<', UU[Xp[20]] = "" + (UU[Xp[1]] || ""), UU[-Xp[117]] = UU[Xp[20]].length, UU[Xp[110]] = [], UU[Xp[57]] = Xp[1], UU[-Xp[119]] = Xp[ … [truncated]
+                     if (UU[Xp[118]] = UU[Xp[5]].indexOf(UU[Xp[20]][UU[Xp[43]]]), UU[Xp[118]] !== -Xp[2])
+                       if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[118]];
+                       else {
+                         np(UU[Xp[7]] += UU[Xp[118]] * Xp[29], UU[Xp[57]] |= UU[Xp[7]] << UU[-Xp[119]], UU[-Xp[119]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                         do {
+                           np(UU[Xp[110]].push(UU[Xp[57]] & Xp[11]), UU[Xp[57]] >>= Xp[3], UU[-Xp[119]] -= Xp[3])
+                         } while (UU[-Xp[119]] > Xp[7]);
+                         UU[Xp[7]] = -Xp[2]
+                       } return UU[Xp[7]] > -Xp[2] && UU[Xp[110]].push((UU[Xp[57]] | UU[Xp[7]] << UU[-Xp[119]]) & Xp[11]), sp(UU[Xp[110]])
+                 }
```

#### 720. `bundles/bloxd.io/main.js` (Changed code · before: `L22011-L22026` → after: `L83488-L83498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83488-L83498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83488-L83498) · [Before (L22011-L22026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22011-L22026)

```diff
-           function ID() {
-             return "ios" !== (0, mD.getOperatingSystem)() ? "not_ios" : sD(TD())
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => KD,
-             e: () => HD,
-             i: () => QD,
-             k: () => kD,
-             o: () => rD,
-             q: () => GD,
-             s: () => tD,
-             t: () => FD
-           });
-           var cD = aD(104),
-             mD = aD(837);
+                 function sU(...UU) {
+                   return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = HU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                 }
+                 try {
+                   UU[-Xp[113]]
+                 } catch (dU) {
+                   UU[-Xp[113]] = Xp[1]
+                 }
+                 for (np(aU = UU[-Xp[113]] ? CU(Xp[110]) + CU(Xp[84]) + CU(179) : sU(180) + sU(181) + sU(182), EU = "", cU = void 0), XU = Xp[1]; XU < pU.length; XU++) np(cU = pU.charCodeAt(XU), EU += aU.charAt(cU >>> Xp[41] & Xp[81]) + aU.charAt(cU & Xp[81]));
+                 return EU
+               }
```

#### 721. `bundles/bloxd.io/main.js` (Changed code · before: `L22028-L22034` → after: `L83500-L83526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83500-L83526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83500-L83526) · [Before (L22028-L22034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22028-L22034)

```diff
-           function kD() {
-             return {
-               screenWidth: window.screen.width,
-               screenHeight: window.screen.height,
-               devicePixelRatio: window.devicePixelRatio
-             }
-           }
+               function dU(...pU) {
+                 function EU(...UU) {
+                   for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = 'F$<cWE^zyD[ZJ0,GhQO%+8KeMsp;]@U>HfSr}/v_qk1)7*Va#2!T635mx{Ng~4oCLbYnuRBP&t(AlIi"`?|Xwd.=:9j', UU[Xp[14]] = "" + (UU[Xp[1]] || ""), UU[-Xp[120]] = UU[Xp[14]].length, UU[-Xp[122]] = [], UU[Xp[16]] = Xp[1], UU[-Xp[121]] = Xp … [truncated]
+                     if (UU[Xp[6]] = UU[Xp[2]].indexOf(UU[Xp[14]][UU[Xp[3]]]), UU[Xp[6]] !== -Xp[2])
+                       if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[6]];
+                       else {
+                         np(UU[Xp[7]] += UU[Xp[6]] * Xp[29], UU[Xp[16]] |= UU[Xp[7]] << UU[-Xp[121]], UU[-Xp[121]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                         do {
+                           np(UU[-Xp[122]].push(UU[Xp[16]] & Xp[11]), UU[Xp[16]] >>= Xp[3], UU[-Xp[121]] -= Xp[3])
+                         } while (UU[-Xp[121]] > Xp[7]);
+                         UU[Xp[7]] = -Xp[2]
+                       } return UU[Xp[7]] > -Xp[2] && UU[-Xp[122]].push((UU[Xp[16]] | UU[Xp[7]] << UU[-Xp[121]]) & Xp[11]), sp(UU[-Xp[122]])
+                 }
+ 
+                 function cU(...UU) {
+                   return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = EU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+ ... (11 more added lines; see GitHub link above)
```

#### 722. `bundles/bloxd.io/main.js` (Changed code · before: `L22036-L22085` → after: `L83528-L83538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83528-L83538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83528-L83538) · [Before (L22036-L22085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22036-L22085)

```diff
-           function TD() {
-             return {
-               outerWidth: window.outerWidth,
-               innerWidth: window.innerWidth,
-               outerHeight: window.outerHeight,
-               innerHeight: window.innerHeight,
-               availWidth: window.screen.availWidth,
-               topLevel: !(0, mD.d)()
-             }
-           }
-           const vD = [1, 1.1, .9, 1.25, .8, .75, 1.5, 2 / 3, 1.75, 2, .5, 2.5, 3, 1 / 3, 4, .25, 5],
-             nD = [
-               [600, 800],
-               [600, 1024],
-               [720, 1280],
-               [768, 1024],
- ... (34 more removed lines; see GitHub link above)
+               function HU(...UU) {
+                 var pU, aU, EU, cU;
+                 for (np(UU[Xp[12]] = Xp[14], UU[Xp[57]] = UU[Xp[2]].length, UU[Xp[20]] = Array()), UU[Xp[27]] = Array(Math.ceil(UU[Xp[1]].length / Xp[14])), pU = Xp[1]; pU < UU[Xp[27]].length; pU++) UU[Xp[27]][pU] = UU[Xp[1]].charCodeAt(pU * Xp[14]) << Xp[3] | UU[Xp[1]].charCodeA … [truncated]
+                 for (; UU[Xp[27]].length > Xp[1];) {
+                   for (np(cU = Array(), EU = Xp[1]), pU = Xp[1]; pU < UU[Xp[27]].length; pU++) np(EU = (EU << Xp[114]) + UU[Xp[27]][pU], aU = Math.floor(EU / UU[Xp[57]]), EU -= aU * UU[Xp[57]]), (cU.length > Xp[1] || aU > Xp[1]) && (cU[cU.length] = aU);
+                   np(UU[Xp[20]][UU[Xp[20]].length] = EU, UU[Xp[27]] = cU)
+                 }
+                 for (UU[Xp[9]] = "", pU = UU[Xp[20]].length - Xp[2]; pU >= Xp[1]; pU--) UU[Xp[9]] += UU[Xp[2]].charAt(UU[Xp[20]][pU]);
+                 for (UU[Xp[22]] = Math.ceil(UU[Xp[1]].length * Xp[3] / (Math.log(UU[Xp[2]].length) / Math.log(Xp[14]))), pU = UU[Xp[9]].length; pU < UU[Xp[22]]; pU++) UU[Xp[9]] = UU[Xp[2]][Xp[1]] + UU[Xp[9]];
+                 return UU[Xp[9]]
+               }
```

#### 723. `bundles/bloxd.io/main.js` (Changed code · before: `L22087-L22089` → after: `L83540-L83544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83540-L83544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83540-L83544) · [Before (L22087-L22089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22087-L22089)

```diff
-           function ID(DD, ED) {
-             return Math.abs(DD - ED) <= ED * sD
-           }
+               function sU(...UU) {
+                 var pU, aU;
+                 for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = "", UU[Xp[14]] = -Xp[2]); ++UU[Xp[14]] < UU[Xp[1]].length;) np(pU = UU[Xp[1]].charCodeAt(UU[Xp[14]]), aU = UU[Xp[14]] + Xp[2] < UU[Xp[1]].length ? UU[Xp[1]].charCodeAt(UU[Xp[14]] + Xp[2]) : Xp[1]), Xp[89] <= pU && pU <= Xp[1 … [truncated]
+                 return UU[Xp[2]]
+               }
```

#### 724. `bundles/bloxd.io/main.js` (Changed code · before: `L22091-L22093` → after: `L83546-L83550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83546-L83550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83546-L83550) · [Before (L22091-L22093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22091-L22093)

```diff
-           function uD(DD, ED) {
-             return "windows" === DD ? ED > 1 - sD : "macos" !== DD || (ID(ED, 1) || ID(ED, 2))
-           }
+               function hU(...UU) {
+                 for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = Array(UU[Xp[1]].length >> Xp[14])), UU[Xp[14]] = Xp[1]; UU[Xp[14]] < UU[Xp[2]].length; UU[Xp[14]]++) UU[Xp[2]][UU[Xp[14]]] = Xp[1];
+                 for (UU[Xp[14]] = Xp[1]; UU[Xp[14]] < UU[Xp[1]].length * Xp[3]; UU[Xp[14]] += Xp[3]) UU[Xp[2]][UU[Xp[14]] >> Xp[57]] |= (UU[Xp[1]].charCodeAt(UU[Xp[14]] / Xp[3]) & Xp[11]) << Xp[75] - UU[Xp[14]] % Xp[130];
+                 return UU[Xp[2]]
+               }
```

#### 725. `bundles/bloxd.io/main.js` (Changed code · before: `L22095-L22097` → after: `L83552-L83555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83552-L83555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83552-L83555) · [Before (L22095-L22097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22095-L22097)

```diff
-           function yD(DD) {
-             return uD("windows", DD) && ID(4 * DD, Math.round(4 * DD))
-           }
+               function DU(...UU) {
+                 for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = ""), UU[Xp[20]] = Xp[1]; UU[Xp[20]] < UU[Xp[1]].length * Xp[130]; UU[Xp[20]] += Xp[3]) UU[Xp[2]] += String.fromCharCode(UU[Xp[1]][UU[Xp[20]] >> Xp[57]] >>> Xp[75] - UU[Xp[20]] % Xp[130] & Xp[11]);
+                 return UU[Xp[2]]
+               }
```

#### 726. `bundles/bloxd.io/main.js` (Changed code · before: `L22099-L22110` → after: `L83557-L83559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83557-L83559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83557-L83559) · [Before (L22099-L22110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22099-L22110)

```diff
-           function SD(DD, ED) {
-             const aD = DD.devicePixelRatio;
-             return vD.filter((cD => "macos" === ED ? uD(ED, aD / cD) : function(DD, ED) {
-               const aD = Math.min(DD.screenWidth, DD.screenHeight) * DD.devicePixelRatio / ED,
-                 cD = Math.max(DD.screenWidth, DD.screenHeight) * DD.devicePixelRatio / ED;
-               return nD.some((DD => {
-                 let [ED, mD] = DD;
-                 return ID(aD, ED) && ID(cD, mD)
-               }))
-             }(DD, cD) && ("windows" !== ED || yD(aD / cD))))
-           }
-           const CD = 16;
+               function vU(...UU) {
+                 return UU[Xp[12]] = Xp[14], UU[Xp[1]] >>> UU[Xp[2]] | UU[Xp[1]] << Xp[130] - UU[Xp[2]]
+               }
```

#### 727. `bundles/bloxd.io/main.js` (Changed code · before: `L22112-L22115` → after: `L83561-L83563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83561-L83563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83561-L83563) · [Before (L22112-L22115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22112-L22115)

```diff
-           function FD() {
-             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cD.getOperatingSystem)();
-             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, cD.isBlink)()) && ("windows" === DD || "macos" === DD || "chrome_os" === DD || "linux" === DD)
-           }
+               function AU(...UU) {
+                 return UU[Xp[12]] = Xp[14], UU[Xp[1]] >>> UU[Xp[2]]
+               }
```

#### 728. `bundles/bloxd.io/main.js` (Changed code · before: `L22117-L22128` → after: `L83565-L83567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83565-L83567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83565-L83567) · [Before (L22117-L22128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22117-L22128)

```diff
-           function jD(DD, ED, aD) {
-             const cD = "windows" === aD && DD.outerWidth < DD.availWidth ? CD : 0,
-               mD = Math.abs(DD.outerWidth - ED.screenWidth) <= 1 && Math.abs(DD.outerHeight - ED.screenHeight) <= 1,
-               kD = vD.filter((kD => {
-                 if (!uD(aD, ED.devicePixelRatio / kD)) return !1;
-                 const TD = mD && Math.abs(DD.innerWidth * kD - ED.screenWidth) <= kD + 1 && Math.abs(DD.innerHeight * kD - ED.screenHeight) <= kD + 1,
-                   vD = DD.outerWidth - DD.innerWidth * kD,
-                   nD = DD.outerHeight - DD.innerHeight * kD >= -kD - 1;
-                 return TD || DD.topLevel && vD >= -kD - 1 && vD <= cD + kD + 1 && nD
-               }));
-             return 1 === kD.length ? kD[0] : void 0
-           }
+               function nU(...UU) {
+                 return UU[Xp[12]] = Xp[28], UU[Xp[1]] & UU[Xp[2]] ^ ~UU[Xp[1]] & UU[Xp[14]]
+               }
```

#### 729. `bundles/bloxd.io/main.js` (Changed code · before: `L22130-L22141` → after: `L83569-L83571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83569-L83571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83569-L83571) · [Before (L22130-L22141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22130-L22141)

```diff
-           function VD(DD, ED, aD, cD) {
-             var mD, kD;
-             const TD = DD.devicePixelRatio;
-             if (!FD(aD, cD)) return 1;
-             const vD = jD(ED, DD, aD),
-               nD = SD(DD, aD).filter((DD => void 0 === vD || DD <= vD));
-             return void 0 === vD || 0 !== nD.length && !nD.includes(vD) ? null !== (mD = null !== (kD = nD.find((DD => 1 === DD || yD(TD / DD)))) && void 0 !== kD ? kD : nD[0]) && void 0 !== mD ? mD : 1 : vD
-           }
-           const eD = 300;
-           let bD;
-           const WD = new Set;
-           let wD, MD = !1;
+               function MU(...UU) {
+                 return UU[Xp[12]] = Xp[28], UU[Xp[1]] & UU[Xp[2]] ^ UU[Xp[1]] & UU[Xp[14]] ^ UU[Xp[2]] & UU[Xp[14]]
+               }
```

#### 730. `bundles/bloxd.io/main.js` (Changed code · before: `L22143-L22158` → after: `L83573-L83575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83573-L83575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83573-L83575) · [Before (L22143-L22158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22143-L22158)

```diff
-           function AD() {
-             var DD, ED, aD;
-             const mD = kD(),
-               vD = TD(),
-               nD = (0, cD.getOperatingSystem)(),
-               sD = (0, cD.isBlink)(),
-               ID = FD(nD, sD) ? jD(vD, mD, nD) : void 0;
-             let uD = bD;
-             void 0 !== ID && ID === VD(mD, vD, nD, sD) ? uD = {
-               scale: Math.round(mD.devicePixelRatio / ID * 1e4) / 1e4,
-               dpr: mD.devicePixelRatio
-             } : (null === (DD = bD) || void 0 === DD ? void 0 : DD.dpr) !== mD.devicePixelRatio && (uD = void 0);
-             const yD = (null === (ED = uD) || void 0 === ED ? void 0 : ED.scale) !== (null === (aD = bD) || void 0 === aD ? void 0 : aD.scale);
-             if (bD = uD, yD)
-               for (const cD of WD) cD()
-           }
+               function KU(...UU) {
+                 return UU[Xp[12]] = Xp[2], vU(UU[Xp[1]], Xp[14]) ^ vU(UU[Xp[1]], Xp[32]) ^ vU(UU[Xp[1]], 22)
+               }
```

#### 731. `bundles/bloxd.io/main.js` (Changed code · before: `L22160-L22162` → after: `L83577-L83579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83577-L83579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83577-L83579) · [Before (L22160-L22162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22160-L22162)

```diff
-           function PD() {
-             window.clearTimeout(wD), wD = window.setTimeout(AD, eD)
-           }
+               function VU(UU) {
+                 return vU(UU, Xp[22]) ^ vU(UU, 11) ^ vU(UU, 25)
+               }
```

#### 732. `bundles/bloxd.io/main.js` (Changed code · before: `L22164-L22170` → after: `L83581-L83583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83581-L83583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83581-L83583) · [Before (L22164-L22170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22164-L22170)

```diff
-           function ND() {
-             "function" === typeof window.matchMedia && window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener("change", (() => {
-               PD(), ND()
-             }), {
-               once: !0
-             })
-           }
+               function bU(...UU) {
+                 return UU[Xp[12]] = Xp[2], vU(UU[Xp[1]], Xp[7]) ^ vU(UU[Xp[1]], Xp[96]) ^ AU(UU[Xp[1]], Xp[28])
+               }
```

#### 733. `bundles/bloxd.io/main.js` (Changed code · before: `L22172-L22174` → after: `L83585-L83587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83585-L83587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83585-L83587) · [Before (L22172-L22174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22172-L22174)

```diff
-           function GD() {
-             MD || (MD = !0, AD(), window.addEventListener("resize", PD), ND())
-           }
+               function rU(...UU) {
+                 return UU[Xp[12]] = Xp[2], vU(UU[Xp[1]], Xp[112]) ^ vU(UU[Xp[1]], Xp[131]) ^ AU(UU[Xp[1]], Xp[88])
+               }
```

#### 734. `bundles/bloxd.io/main.js` (Changed code · before: `L22176-L22180` → after: `L83589-L83596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83589-L83596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83589-L83596) · [Before (L22176-L22180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22176-L22180)

```diff
-           function tD(DD) {
-             return GD(), WD.add(DD), () => {
-               WD.delete(DD)
-             }
-           }
+               function TU(...pU) {
+                 var aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, CU;
+                 for (np(pU[Xp[12]] = Xp[14], pU[Xp[134]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), pU[-Xp[135]] = new Array(Xp[133])), np(pU[Xp[1]][pU[Xp[2]] >> Xp[57]] |= Xp[61] << Xp[75] - pU[Xp[2]] % Xp[130], … [truncated]
+                   for (np(aU = pU[Xp[134]][Xp[1]], EU = pU[Xp[134]][Xp[2]], cU = pU[Xp[134]][Xp[14]], XU = pU[Xp[134]][Xp[28]], dU = pU[Xp[134]][Xp[41]], HU = pU[Xp[134]][Xp[57]], sU = pU[Xp[134]][Xp[22]], hU = pU[Xp[134]][Xp[7]]), vU = Xp[1]; vU < Xp[133]; vU++) np(vU < Xp[114]  … [truncated]
+                   np(pU[Xp[134]][Xp[1]] = fU(aU, pU[Xp[134]][Xp[1]]), pU[Xp[134]][Xp[2]] = fU(EU, pU[Xp[134]][Xp[2]]), pU[Xp[134]][Xp[14]] = fU(cU, pU[Xp[134]][Xp[14]]), pU[Xp[134]][Xp[28]] = fU(XU, pU[Xp[134]][Xp[28]]), pU[Xp[134]][Xp[41]] = fU(dU, pU[Xp[134]][Xp[41]]), pU[Xp[13 … [truncated]
+                 }
+                 return pU[Xp[134]]
+               }
```

#### 735. `bundles/bloxd.io/main.js` (Changed code · before: `L22182-L22184` → after: `L83598-L83632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83598-L83632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83598-L83632) · [Before (L22182-L22184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22182-L22184)

```diff
-           function KD() {
-             var DD;
-             return null === (DD = bD) || void 0 === DD ? void 0 : DD.scale
+               function fU(...UU) {
+                 return np(UU[Xp[12]] = Xp[14], UU[Xp[14]] = (UU[Xp[1]] & Xp[127]) + (UU[Xp[2]] & Xp[127]), UU[Xp[28]] = (UU[Xp[1]] >> Xp[114]) + (UU[Xp[2]] >> Xp[114]) + (UU[Xp[14]] >> Xp[114])), UU[Xp[28]] << Xp[114] | UU[Xp[14]] & Xp[127]
+               }
+               return np(UU[Xp[12]] = Xp[1], UU[-Xp[113]] = Xp[1], UU[Xp[2]] = ""), UU[-Xp[132]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16 … [truncated]
+                 hex: function(...UU) {
+                   return UU[Xp[12]] = Xp[2], XU(EU(sU(UU[Xp[1]])))
+                 },
+                 b64: pU,
+                 any: aU,
+                 hex_hmac: function(...UU) {
+                   return UU[Xp[12]] = Xp[14], XU(cU(sU(UU[Xp[1]]), sU(UU[Xp[2]])))
+                 },
+                 b64_hmac: pU,
+                 any_hmac: aU
+               }
+             }(), console.log(UU[Xp[5]]))
+ ... (19 more added lines; see GitHub link above)
```

#### 736. `bundles/bloxd.io/main.js` (Changed code · before: `L22186-L22190` → after: `L83634-L83730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83634-L83730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83634-L83730) · [Before (L22186-L22190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22186-L22190)

```diff
- 
-           function HD() {
-             var DD;
-             const ED = kD();
-             return null !== (DD = KD()) && void 0 !== DD ? DD : ED.devicePixelRatio / VD(ED, TD(), (0, cD.getOperatingSystem)(), (0, cD.isBlink)())
+           return dU > -Xp[2] && EU.push((cU | dU << XU) & Xp[11]), sp(EU)
+         }
+         UU[Xp[12]] = Xp[1],
+           function(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+           }(189) in Dp && function(...UU) {
+             np(UU[Xp[12]] = Xp[1], UU[-Xp[2]] = function(...pU) {
+               return np(pU[Xp[12]] = Xp[14], pU[-Xp[136]] = [], pU[-Xp[137]] = pU[Xp[1]].length, pU[Xp[1]].sort(((UU, pU) => UU - pU)), UU[Xp[2]](pU[-Xp[136]], [], Xp[1], pU[-Xp[137]], pU[Xp[1]], pU[Xp[2]])), pU[-Xp[136]]
+             }, UU[Xp[2]] = function(...pU) {
+               if (np(pU[Xp[12]] = Xp[22], pU[Xp[5]] = Xp[138]), !(pU[Xp[57]] < Xp[1])) {
+                 if (pU[Xp[57]] === Xp[1]) return pU[Xp[1]].push(pU[Xp[2]]);
+                 for (pU[Xp[20]] = pU[Xp[14]]; pU[Xp[20]] < pU[Xp[28]] && !(pU[Xp[41]][pU[Xp[20]]] > pU[Xp[57]]); pU[Xp[20]]++) pU[Xp[20]] > pU[Xp[14]] && pU[Xp[41]][pU[Xp[20]]] === pU[Xp[41]][pU[Xp[20]] - Xp[2]] || np(pU[Xp[5]] = Array.from(pU[Xp[2]]), pU[Xp[5]].push(pU[Xp[41]][p … [truncated]
+               }
+             }, console.log(UU[-Xp[2]]))
+           }()
+       }
+ ... (81 more added lines; see GitHub link above)
```

#### 737. `bundles/bloxd.io/main.js` (Changed code · before: `L22193-L22196` → after: `L83733-L83754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83733-L83754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83733-L83754) · [Before (L22193-L22196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22193-L22196)

```diff
-           function QD() {
-             const DD = kD(),
-               ED = KD();
-             return void 0 !== ED ? DD.devicePixelRatio / ED : VD(DD, TD(), (0, cD.getOperatingSystem)(), (0, cD.isBlink)())
+           function cU(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = EU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+           }
+           return aU === await UU() ? cU(Xp[100]) + "l)" : ""
+         })(), Xp[145]
+       }), np(Ep = Object[Hp(Xp[92])](Xp[138]), cp = void 0), (() => {
+         [][Xp[12]] = Xp[1];
+         const UU = Xp[98];
+         np(wU = function(...pU) {
+           var aU;
+ 
+           function EU(...UU) {
+             for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = '%}#TPFbR8+HIlZYoG[Dg1L{:/;tc9Awj^|BJ0OQi*W`<dM~pS6]UvKuV?ah_2x"@X4E&N!7en$5(.rsyk=m,>q3zC)f', UU[Xp[139]] = "" + (UU[Xp[1]] || ""), UU[-Xp[141]] = UU[Xp[139]].length, UU[Xp[41]] = [], UU[Xp[16]] = Xp[1], UU[Xp[22]] = Xp[1], UU[ … [truncated]
+               if (UU[Xp[39]] = UU[Xp[5]].indexOf(UU[Xp[139]][UU[Xp[140]]]), UU[Xp[39]] !== -Xp[2])
+                 if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[39]];
+                 else {
+ ... (6 more added lines; see GitHub link above)
```

#### 738. `bundles/bloxd.io/main.js` (Changed code · before: `L22199-L22223` → after: `L83757-L83802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83757-L83802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83757-L83802) · [Before (L22199-L22223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22199-L22223)

```diff
-           function rD() {
-             const DD = kD();
-             return Math.min(DD.screenWidth, DD.screenHeight) * HD()
-           }
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => cD,
-             i: () => kD,
-             j: () => mD,
-             n: () => TD
-           });
-           const cD = {
-               iphone: [
-                 ["iphone_2_3gb", ["375x667@2", "375x667@3", "414x736@3", "320x568@2"]],
-                 ["iphone_3_4gb", ["375x812@3", "375x812@2", "320x693@3", "414x896@2", "414x896@3"]],
-                 ["iphone_4gb_up", ["390x844@3", "428x926@3", "393x852@3", "430x932@3", "402x874@3", "440x956@3", "420x912@3"]]
- ... (9 more removed lines; see GitHub link above)
+           function cU(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = EU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+           }
+           return Hp(190) + Xp[27] in Dp && function(...UU) {
+             np(UU[Xp[12]] = Xp[1], UU[Xp[106]] = function(...UU) {
+               for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = UU[Xp[1]].length, UU[Xp[20]] = [], UU[Xp[28]] = Xp[1], UU[-Xp[142]] = Xp[1], UU[Xp[1]].sort(((UU, pU) => UU - pU))), UU[Xp[16]] = Xp[1]; UU[Xp[16]] < UU[Xp[5]]; UU[Xp[16]]++)
+                 if (!(UU[Xp[16]] > Xp[1] && UU[Xp[1]][UU[Xp[16]]] === UU[Xp[1]][UU[Xp[16]] - Xp[2]]))
+                   for (np(UU[Xp[28]] = UU[Xp[16]] + Xp[2], UU[-Xp[142]] = UU[Xp[5]] - Xp[2]); UU[Xp[28]] < UU[-Xp[142]];)
+                     if (UU[Xp[1]][UU[Xp[16]]] + UU[Xp[1]][UU[Xp[28]]] + UU[Xp[1]][UU[-Xp[142]]] < Xp[1]) UU[Xp[28]]++;
+                     else if (UU[Xp[1]][UU[Xp[16]]] + UU[Xp[1]][UU[Xp[28]]] + UU[Xp[1]][UU[-Xp[142]]] > Xp[1]) UU[-Xp[142]]--;
+               else {
+                 for (UU[Xp[20]].push([UU[Xp[1]][UU[Xp[16]]], UU[Xp[1]][UU[Xp[28]]], UU[Xp[1]][UU[-Xp[142]]]]); UU[Xp[28]] < UU[-Xp[142]] && UU[Xp[1]][UU[Xp[28]]] === UU[Xp[1]][UU[Xp[28]] + Xp[2]];) UU[Xp[28]]++;
+                 for (; UU[Xp[28]] < UU[-Xp[142]] && UU[Xp[1]][UU[-Xp[142]]] === UU[Xp[1]][UU[-Xp[142]] - Xp[2]];) UU[-Xp[142]]--;
+                 np(UU[Xp[28]]++, UU[-Xp[142]]--)
+               }
+               return UU[Xp[20]]
+ ... (30 more added lines; see GitHub link above)
```

#### 739. `bundles/bloxd.io/main.js` (Changed code · before: `L22225-L22232` → after: `L83804-L83806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83804-L83806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83804-L83806) · [Before (L22225-L22232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L22225-L22232)

```diff
-           function TD(DD, ED, aD) {
-             return `${Math.min(DD,ED)}x${Math.max(DD,ED)}@${aD}`
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => mD
-           });
-           var cD = aD(963);
+                 function aU(...UU) {
+                   return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                 }
```
