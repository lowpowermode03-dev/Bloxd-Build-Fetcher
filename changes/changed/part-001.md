# Changed — Bundle Modifications Report (Part 001 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `1 / 199` (**356** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [Part 002 →](part-002.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/css/141.css` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/css/141.css` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feace)

#### 1. `bundles/bloxd.io/chunks/css/141.css` (Changed code · before: `L1-L123` → after: `L1-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feaceR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feace) · [After (L1-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/141.css#L1-L101) · [Before (L1-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/141.css#L1-L123)

```diff
- .StudioPage {
-   display: flex;
-   flex-direction: column;
-   gap: 1.5rem;
-   margin: 0 auto;
-   max-width: 100rem;
-   padding-bottom: 4rem
- }
- 
- .StudioPage .StudioPageHeader {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: 1rem;
-   justify-content: space-between
- }
- ... (107 more removed lines; see GitHub link above)
+ @keyframes rainbowShimmer {
+   0% {
+     transform: translateX(0)
+   }
+ 
+   to {
+     transform: translateX(88.88889%)
+   }
+ }
+ 
+ @keyframes rainbowShimmerPosition {
+   to {
+     background-position: -200% 0
+   }
+ }
+ 
+ ... (85 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/141.css` (Changed code · before: `L128-L137` → after: `L106-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feaceR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feace) · [After (L106-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/141.css#L106-L133) · [Before (L128-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/141.css#L128-L137)

```diff
-   isolation: isolate
- }
- 
- .SchematicImageContainer .SchematicImageError {
-   color: #d2d2d2;
-   opacity: .4
- }
- 
- .Table {
-   border-collapse: collapse;
+   background: #1d2540;
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: row;
+   height: 100vh;
+   height: 100dvh;
+   isolation: isolate;
+   position: relative;
+   width: 100vw;
+   width: 100dvw;
+   z-index: 1
+ }
+ 
+ .StudioLayout .StudioLayoutRight {
+   background: #222c4d;
+   display: flex;
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/141.css` (Changed code · before: `L141-L284` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feaceR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feace) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/141.css#L137) · [Before (L141-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/141.css#L141-L284)

```diff
- @keyframes rainbowShimmer {
-   0% {
-     transform: translateX(0)
-   }
- 
-   to {
-     transform: translateX(88.88889%)
-   }
- }
- 
- @keyframes rainbowShimmerPosition {
-   to {
-     background-position: -200% 0
-   }
- }
- 
- ... (128 more removed lines; see GitHub link above)
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav {
```

#### 4. `bundles/bloxd.io/chunks/css/141.css` (Changed code · before: `L287-L300` → after: `L140-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feaceR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feace) · [After (L140-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/141.css#L140-L238) · [Before (L287-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/141.css#L287-L300)

```diff
-   gap: .75rem
- }
- 
- .StudioTable .StudioTableGameCell .StudioTableThumbnail {
-   aspect-ratio: 3/2;
-   flex-shrink: 0;
-   height: 3rem;
-   overflow: hidden;
-   position: relative
- }
- 
- .StudioTable .StudioTableGameCell .StudioTableThumbnail .StudioTableThumbnailImage {
-   height: 100%;
-   object-fit: cover;
+   flex-wrap: wrap;
+   font-size: 1.6rem;
+   gap: 1rem 2rem
+ }
+ 
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .BackButton {
+   white-space: nowrap
+ }
+ 
+ @media(pointer:coarse) {
+   .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .BackButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
+ }
+ ... (83 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/141.css` (Changed code · before: `L304` → after: `L242-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feaceR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feace) · [After (L242-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/141.css#L242-L249) · [Before (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/141.css#L304)

```diff
- .StudioTable .StudioTableGameCell .StudioTableThumbnail .StudioTableThumbnailCcu {
+ .StudioLayout .StudioLayoutRight .StudioBottom .StudioContent {
+   flex: 1 0;
+   overflow: auto;
+   padding: 2rem 2rem 0;
+   scrollbar-gutter: stable
+ }
+ 
+ .StudioLayout .StudioLayoutRight .StudioBottom .StudioCentredMessage {
```

#### 6. `bundles/bloxd.io/chunks/css/141.css` (Changed code · before: `L306-L313` → after: `L251-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feaceR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feace) · [After (L251-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/141.css#L251-L254) · [Before (L306-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/141.css#L306-L313)

```diff
-   background-color: rgba(29, 37, 64, .4);
-   color: #d2d2d2;
-   display: flex;
-   font-size: 1rem;
-   font-size: max(.7rem, 9px);
-   gap: .3rem;
-   height: 1.7rem;
-   height: auto;
+   display: flex;
+   flex-direction: column;
+   font-size: 1.5rem;
+   gap: 1rem;
```

#### 7. `bundles/bloxd.io/chunks/css/141.css` (Changed code · before: `L315-L325` → after: `L256-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feaceR256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9705c15770e67a9325e123fb9b0f845e722c5714e73829ddcec482e17f6feace) · [After (L256-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/141.css#L256-L262) · [Before (L315-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/141.css#L315-L325)

```diff
-   min-width: 2rem;
-   min-width: 0;
-   padding: .05rem .25rem;
-   position: absolute;
-   right: 0;
-   top: 0
- }
- 
- .StudioTable .StudioTableGameCell .StudioTableGameName {
-   font-weight: 800
- }
+   text-align: center;
+   width: 100%
+ }
+ 
+ .StudioLayout:has(.StudioLayoutLeft) .StudioLayoutRight {
+   padding-left: 0
+ }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/142.css` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/css/142.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868f)

#### 1. `bundles/bloxd.io/chunks/css/142.css` (Changed code · before: `L36-L92` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868fR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868f) · [After (L36-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/142.css#L36-L44) · [Before (L36-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/142.css#L36-L92)

```diff
- .StudioLeaderboard .StudioLeaderboardBanner {
-   background-color: rgba(255, 185, 20, .12);
-   border-left: .2rem solid #ffb914;
-   display: flex;
-   flex-direction: column;
-   font-size: .9rem;
-   gap: .35rem;
-   padding: .75rem 1rem
- }
- 
- .StudioLeaderboard .StudioLeaderboardCategories,
- .StudioLeaderboard .StudioLeaderboardScopes {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem
- }
- ... (41 more removed lines; see GitHub link above)
+ .StudioGameList .StudioPageHeader .GoldButton .ButtonBody {
+   font-size: 1rem
+ }
+ 
+ .StudioGameList .StudioGameListStatusChip {
+   background-color: #394980;
+   color: #d2d2d2;
+   display: inline-block;
+   font-size: .85em;
```

#### 2. `bundles/bloxd.io/chunks/css/142.css` (Changed code · before: `L97-L122` → after: `L50-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868fR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868f) · [After (L50-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/142.css#L50-L57) · [Before (L97-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/142.css#L97-L122)

```diff
- .StudioLeaderboard .StudioLeaderboardPosition .StudioLeaderboardPositionItem {
-   -ms-interpolation-mode: nearest-neighbor;
-   height: 1.5rem;
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   margin-right: .4rem;
-   vertical-align: -.35rem;
-   width: 1.5rem
- }
- 
- .StudioLeaderboard .StudioLeaderboardPosition.StudioLeaderboardTopPosition {
-   color: var(--studioTopRankColour)
- }
- 
- ... (10 more removed lines; see GitHub link above)
+ .StudioGameList .StudioGameListStatusChip.StudioGameListStatusChipPublished {
+   background-color: rgba(29, 208, 109, .15);
+   color: #1dd06d
+ }
+ 
+ .StudioGameList .StudioGameListStatusChip.StudioGameListStatusChipTakenDown {
+   background-color: hsla(0, 79%, 68%, .15);
+   color: #f39898
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/144.css` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/css/144.css` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386)

#### 1. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L1-L2` → after: `L1-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L1-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L1-L6) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L1-L2)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
-   display: flex;
+ .Table {
+   border-collapse: collapse;
+   width: 100%
+ }
+ 
+ .MatchStat {
```

#### 2. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L4-L18` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L8-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L8-L64) · [Before (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L4-L18)

```diff
-   max-height: 90vh;
-   max-height: 90dvh;
-   overflow: hidden;
-   position: relative
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
-     box-sizing: border-box;
-     max-width: none;
-     width: calc(100vw - 2rem)
-   }
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby {
+   padding: .35rem .5rem
+ }
+ 
+ .MatchStat,
+ .MatchStat b {
+   align-items: center;
+   display: flex
+ }
+ 
+ .MatchStat b {
+   gap: .3rem
+ }
+ 
+ .MatchStat b.Gold {
+   color: #ffb914
+ }
+ ... (41 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L21` → after: `L67-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L67-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L67-L105) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L21)

```diff
-   max-width: 75vw;
+   font-size: 1.1rem;
+   max-height: 100%;
+   text-align: left;
+   width: min(58rem, 100%)
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardHeader {
+   align-items: center;
+   background: #2e3a66;
+   display: flex;
+   gap: 1rem;
+   padding: .4rem .4rem .4rem .9rem
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardHeader h2 {
+   align-items: center;
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L23-L44` → after: `L107-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L107-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L107-L249) · [Before (L23-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L23-L44)

```diff
-   width: 80rem
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby {
-     max-width: none;
-     width: 100%
-   }
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby.CreateCustomLobbySuccess .CreateCustomLobbyBody {
-   overflow: hidden
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay {
-   align-items: center;
- ... (6 more removed lines; see GitHub link above)
+   overflow-y: auto;
+   scrollbar-color: #3c4b68 #1d2540;
+   scrollbar-width: thin
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar-track {
+   background-color: #1d2540
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+ ... (127 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L47` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L252) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L47)

```diff
-   padding: 2rem 0;
+   pointer-events: none;
```

#### 6. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L49-L93` → after: `L254-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L254-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L254-L458) · [Before (L49-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L49-L93)

```diff
-   top: 0;
-   width: 100%;
-   z-index: 10
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle {
-   align-items: center;
-   animation-delay: .2s;
-   background-color: rgba(179, 130, 14, .2);
-   color: #ffb914;
-   display: flex;
-   font-size: 12rem;
-   height: 14rem;
-   justify-content: center;
-   position: relative;
-   text-align: left;
- ... (29 more removed lines; see GitHub link above)
+   right: 0;
+   top: .6rem;
+   z-index: 6
+ }
+ 
+ .LobbyStatusContainer .LobbyStatus {
+   align-items: center;
+   color: #fff;
+   display: flex;
+   flex-direction: column;
+   font-weight: 800;
+   gap: .35rem;
+   max-width: 60vw
+ }
+ 
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown,
+ ... (189 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L95-L223` → after: `L460-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L460-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L460-L469) · [Before (L95-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L95-L223)

```diff
-   overflow-x: hidden;
-   overflow-y: auto;
-   scroll-padding-block: 1.5rem 2rem;
-   scrollbar-color: #3c4b68 #1d2540;
-   scrollbar-width: thin
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar-track {
-   background-color: #1d2540
- }
- 
- ... (113 more removed lines; see GitHub link above)
+   padding: .2em .6em .2em .4em
+ }
+ 
+ .ShopHyperOffer.Compact .ShopHyperOfferLogo {
+   height: 1.3em;
+   width: 1.3em
+ }
+ 
+ .ShopHyperOffer.Compact .ShopHyperOfferTitle {
+   font-size: 1em;
```

#### 8. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L225-L278` → after: `L471-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L471-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L471-L472) · [Before (L225-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L225-L278)

```diff
-   padding: 0 1rem
- }
- 
- .CustomLobbyDescription {
-   width: 100%
- }
- 
- .CustomLobbyDescription .TextInput {
-   flex-grow: 1
- }
- 
- .WorldGamemode .Dropdown-placeholder {
-   width: 12rem
- }
- 
- .SchematicListTitle {
- ... (38 more removed lines; see GitHub link above)
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 9. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L357-L358` → after: `L551-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L551-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L551-L674) · [Before (L357-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L357-L358)

```diff
- .TexturePackList {
-   grid-gap: 10px;
+ .MapVoteStrip .MapVoteCards[hidden] {
+   display: none
+ }
+ 
+ .MapVoteStrip .MapAddPrice {
+   font-feature-settings: "tnum";
+   align-items: center;
+   display: inline-flex;
+   flex-shrink: 0;
+   font-variant-numeric: tabular-nums;
+   font-weight: 800;
+   gap: .25em
+ }
+ 
+ .MapVoteStrip .MapAddPrice .PremiumCurrencyIcon {
+   height: 1.1em;
+ ... (108 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L360-L366` → after: `L676-L829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L676-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L676-L829) · [Before (L360-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L360-L366)

```diff
-   gap: 10px;
-   grid-template-columns: repeat(3, 1fr)
- }
- 
- .TexturePackList .TexturePack {
-   --boxEdgeWidth: 2px;
-   aspect-ratio: 3/2;
+   gap: .4em;
+   grid-template-columns: repeat(auto-fill, minmax(8.5em, 1fr));
+   max-height: min(18em, 60cqh);
+   overflow-y: auto;
+   overscroll-behavior: contain;
+   padding: 0 .5em .5em
+ }
+ 
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap {
+   box-sizing: content-box;
+   cursor: pointer;
+   display: flex;
+   flex-direction: column;
+   min-width: 0;
+   overflow: hidden;
+   text-align: left
+ ... (138 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L373-L399` → after: `L1205-L1212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R1205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L1205-L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L1205-L1212) · [Before (L373-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L373-L399)

```diff
- @media(hover:hover) {
-   .TexturePackList .TexturePack:hover {
-     --boxEdgeColour: rgba(255, 185, 20, .5)
-   }
- }
- 
- .TexturePackList .TexturePack.pad-focused {
-   --boxEdgeColour: rgba(255, 185, 20, .5)
- }
- 
- @media(hover:none) {
-   .TexturePackList .TexturePack:active {
-     --boxEdgeColour: rgba(255, 185, 20, .5)
-   }
- }
- 
- ... (11 more removed lines; see GitHub link above)
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .SchematicImageContainer {
+   inset: 0;
+   position: absolute;
+   z-index: auto
+ }
+ 
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage img {
+   display: block;
```

#### 12. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L404-L414` → after: `L1316-L1420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R1316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L1316-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L1316-L1420) · [Before (L404-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L404-L414)

```diff
-   width: 100%
- }
- 
- .TexturePackList .TexturePack .TexturePackName {
-   align-items: center;
-   background-color: rgba(0, 0, 0, .4);
-   display: flex;
-   font-size: 1.4rem;
-   font-weight: 700;
-   height: 100%;
-   justify-content: center;
+   transition: width .3s
+ }
+ 
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter {
+   align-items: center;
+   display: flex;
+   gap: .4em;
+   min-height: 1.6em;
+   padding: .25em .5em .35em
+ }
+ 
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter .MapVoteCardHeads {
+   display: flex;
+   font-size: .9em;
+   gap: .15em;
+   min-width: 0
+ ... (89 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L417-L505` → after: `L1455-L1475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R1455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L1455-L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L1455-L1475) · [Before (L417-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L417-L505)

```diff
-   text-align: center;
-   top: 0;
-   white-space: pre-line;
-   width: 100%
- }
- 
- .TexturePackList .TexturePack .TexturePackAuthor {
-   bottom: .2rem;
-   font-size: 1rem;
-   opacity: .6;
-   position: absolute;
-   right: .5rem
- }
- 
- .CustomTexturePackContainer {
-   border: 1px solid #ffb914;
- ... (73 more removed lines; see GitHub link above)
+   transform: rotate(-90deg)
+ }
+ 
+ .MatchCountdownRing circle {
+   fill: none;
+   stroke-width: 4
+ }
+ 
+ .MatchCountdownRing .MatchCountdownRingTrack {
+   fill: #171d33;
+   stroke: hsla(0, 0%, 96%, .1)
+ }
+ 
+ .MatchCountdownRing .MatchCountdownRingFill {
+   stroke: #fff;
+   transition: stroke-dashoffset 1s linear
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L607-L610` → after: `L1577-L1596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R1577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L1577-L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L1577-L1596) · [Before (L607-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L607-L610)

```diff
- .BloxdForm.GamemodeForm .SectionBody,
- .BloxdForm.MapTypeForm .SectionBody {
-   grid-gap: .5rem;
-   align-items: stretch;
+ .MatchDeathCard {
+   --team: #f39898;
+   --cardWidth: 36rem;
+   display: flex;
+   flex-direction: column;
+   font-size: 1rem;
+   gap: .6rem;
+   text-align: left;
+   width: min(var(--cardWidth), 90vw)
+ }
+ 
+ @media(min-width:926px) {
+   .MatchDeathCard {
+     width: clamp(22rem, 100vw - 2*(300px + 2rem) - 2rem - 8px, var(--cardWidth))
+   }
+ }
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L612-L724` → after: `L1598-L1656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R1598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L1598-L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/144.css#L1598-L1656) · [Before (L612-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/144.css#L612-L724)

```diff
-   gap: .5rem;
-   grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr))
- }
- 
- .BloxdForm.GamemodeForm .SectionBody .MapType,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
- .BloxdForm.MapTypeForm .SectionBody .MapType,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
-   background: none;
-   border: 3px solid transparent;
-   box-sizing: content-box;
-   color: inherit;
-   cursor: pointer;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
- ... (97 more removed lines; see GitHub link above)
+   gap: .9em;
+   grid-template-columns: auto minmax(0, 1fr) auto;
+   padding: .7em .9em
+ }
+ 
+ .MatchDeathCard .MatchDeathKiller .MatchCountdownRing {
+   height: 4.4em;
+   width: 4.4em
+ }
+ 
+ .MatchDeathCard .MatchDeathKiller .MatchCountdownRing b {
+   font-size: 1.8em
+ }
+ 
+ .MatchDeathCard .MatchDeathHead {
+   display: grid;
+ ... (43 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/145.css` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/css/145.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627)

#### 1. `bundles/bloxd.io/chunks/css/145.css` (Changed code · before: `L349` → after: `L621-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627) · [After (L621-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/145.css#L621-L623) · [Before (L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/145.css#L349)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer {
+ .BloxdForm.GamemodeForm .SectionBody,
+ .BloxdForm.MapTypeForm .SectionBody {
+   grid-gap: .5rem;
```

#### 2. `bundles/bloxd.io/chunks/css/145.css` (Changed code · before: `L351-L364` → after: `L625-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627) · [After (L625-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/145.css#L625-L693) · [Before (L351-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/145.css#L351-L364)

```diff
-   display: flex;
-   flex-direction: column
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload {
-   align-items: center;
-   border: 3px solid #2e3a66;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   height: 10rem;
+   display: grid;
+   gap: .5rem;
+   grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr))
+ }
+ 
+ .BloxdForm.GamemodeForm .SectionBody .MapType,
+ .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
+ .BloxdForm.MapTypeForm .SectionBody .MapType,
+ .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
+   background: none;
+   border: 3px solid transparent;
+   box-sizing: content-box;
+   color: inherit;
+   cursor: pointer;
+   font: inherit;
+   letter-spacing: inherit;
+ ... (53 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/145.css` (Changed code · before: `L366-L544` → after: `L695-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627) · [After (L695-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/145.css#L695-L738) · [Before (L366-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/145.css#L366-L544)

```diff
-   padding: 2rem 1rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon {
-   font-size: 3rem;
-   opacity: .4;
-   text-shadow: 0 0 0 #000;
-   transition: color .2s, opacity .3s
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon.Active {
-   color: #5899f1;
-   opacity: 1
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon.Active.TooBig {
- ... (163 more removed lines; see GitHub link above)
+   padding: 1rem;
+   position: relative;
+   transition: border-color .2s
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+ 
+   .BloxdForm.GamemodeForm .SectionBody .MapType,
+   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
+   .BloxdForm.MapTypeForm .SectionBody .MapType,
+   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
+     font-size: 1.25rem;
+     padding: .5rem
+   }
+ }
+ 
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/147.css` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/css/147.css` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66)

#### 1. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L1-L150` → after: `L1-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L1-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L1-L8) · [Before (L1-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L1-L150)

```diff
- .SchematicPage {
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   position: relative;
-   width: 100%
- }
- 
- .SchematicPage>* {
-   flex-shrink: 0
- }
- 
- .SchematicPage.SchematicPagePopupVariant {
-   height: 70rem;
-   overflow-x: hidden;
-   overflow-y: auto
- ... (134 more removed lines; see GitHub link above)
+ .MemberCoresPage {
+   animation-duration: .3s;
+   animation-duration: .2s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   display: flex;
+   flex-direction: column;
```

#### 2. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L152-L170` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L10-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L10-L17) · [Before (L152-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L152-L170)

```diff
-   padding: .5rem;
-   position: relative
- }
- 
- .BloxdForm .SectionBody.SectionBodyHasWarning {
-   --boxEdgeColour: #ffb914;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0
- }
- 
- .BloxdForm .SectionBody .SectionBodyOverlay {
-   align-items: center;
-   background-color: transparent;
-   bottom: 0;
-   display: flex;
-   flex-direction: column;
- ... (3 more removed lines; see GitHub link above)
+   isolation: isolate;
+   min-height: 100%
+ }
+ 
+ .MemberCoresPage .MemberCoresPageBackground {
+   background-color: #1d2540;
+   inset: 0;
+   overflow: hidden;
```

#### 3. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L173-L217` → after: `L20-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L20-L26) · [Before (L173-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L173-L217)

```diff
-   right: 0;
-   top: 0;
-   transition: background-color .2s;
-   z-index: 2
- }
- 
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayLoading,
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess {
-   background-color: rgba(0, 0, 0, .75);
-   pointer-events: all
- }
- 
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess .svg-inline--fa {
-   color: #ffb914;
-   font-size: 3rem
- }
- ... (29 more removed lines; see GitHub link above)
+   z-index: -1
+ }
+ 
+ .MemberCoresPage .MemberCoresPageBackground .MemberCoresPageBackgroundTexture {
+   -ms-interpolation-mode: nearest-neighbor;
+   background-position: 50%;
+   background-size: 8rem;
```

#### 4. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L367` → after: `L32-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L32-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L32-L75) · [Before (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L367)

```diff
-   object-fit: contain;
+   inset: 0;
+   position: absolute
+ }
+ 
+ .MemberCoresPage .MemberCoresPageHeader {
+   align-items: center;
+   display: flex;
+   padding: .6rem .75rem
+ }
+ 
+ .MemberCoresPage .MemberCoresPageHeader .BackButton {
+   font-size: 1.5rem;
+   padding-left: .3rem;
+   position: relative
+ }
+ 
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L371-L375` → after: `L79-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L79-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L79-L301) · [Before (L371-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L371-L375)

```diff
- .PluginCard .PluginCardBody {
-   display: flex;
-   flex: 1 1 auto;
-   flex-direction: column;
-   gap: .15rem;
+ @media(orientation:portrait)and (max-width:600px) {
+   .MemberCoresPage .MemberCoresButton.MemberCoresReturnToJoin {
+     max-width: none
+   }
+ }
+ 
+ .MemberCoresPage .MemberCoresButton.MemberCoresReturnToJoin .ButtonBody {
+   white-space: normal
+ }
+ 
+ .MemberCoresPage .MemberCoresPageBody {
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   gap: 1.5rem;
+   padding: 0 1.5rem 2rem;
+ ... (207 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L377-L389` → after: `L303-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L303-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L303-L432) · [Before (L377-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L377-L389)

```diff
-   text-align: left
- }
- 
- .PluginCard .PluginCardTitle {
-   color: #f6f6f6;
-   font-size: 1.2rem;
-   font-weight: 700;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
- }
- 
- .PluginCard .PluginCardDescription {
+   overflow-wrap: anywhere;
+   padding: .6rem .2rem;
+   text-align: center
+ }
+ 
+ .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan .MemberCorePlanCount {
+   color: #ffb914;
+   font-size: max(2.2rem, 20px)
+ }
+ 
+ .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan .MemberCorePlanPrice {
+   color: #d2d2d2;
+   font-size: max(1rem, 11px)
+ }
+ 
+ .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan .MemberCorePlanPrice .LabelKeepingPriceWholePrice {
+ ... (114 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L392` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L435) · [Before (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L392)

```diff
-   color: #d2d2d2;
+   color: #f6f6f6;
```

#### 8. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L394` → after: `L437-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L437-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L437-L439) · [Before (L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L394)

```diff
-   font-size: .75rem;
+   font-size: 1.4rem;
+   font-weight: 800;
+   overflow-wrap: anywhere;
```

#### 9. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L402` → after: `L447-L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L447-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L447-L489) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L402)

```diff
- .PluginCard .PluginCardToggleLabel {
+ @keyframes memberCoresGameTileLit {
+   0% {
+     opacity: .55
+   }
+ }
+ 
+ .StorePortrait .MemberCoresGameTiles {
+   gap: .8rem;
+   grid-template-columns: repeat(2, minmax(0, 1fr))
+ }
+ 
+ .StorePortrait .MemberCoresGameTiles .MemberCoresGameTileName {
+   font-size: 1.2rem
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+ ... (27 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L406-L420` → after: `L492-L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L492-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L492-L502) · [Before (L406-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L406-L420)

```diff
-   font-weight: 700
- }
- 
- .PluginCard.PluginCardEnabled {
-   --boxBackground: rgba(255, 185, 20, .2);
-   --boxEdgeColour: #ffb914
- }
- 
- .PluginCard.PluginCardEnabled .PluginCardToggleLabel {
-   color: #ffb914
- }
- 
- .SchematicPage .ManageWarningBanner {
-   background-color: rgba(255, 185, 20, .15);
-   border: 1px solid #ffb914;
+   font-weight: 700;
+   margin: 1rem 0 0
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle.Hidden {
+   display: none
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSchematicListContainer {
+   --boxEdgeColour: #2e3a66;
+   border-width: 2px;
```

#### 11. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L422-L425` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L504-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L504-L505) · [Before (L422-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L422-L425)

```diff
-   color: #ffce5b;
-   font-size: .95rem;
-   font-weight: 600;
-   padding: .6rem .9rem;
+   overflow-y: auto;
+   padding: .5rem;
```

#### 12. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L429-L754` → after: `L509-L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L509-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L509-L512) · [Before (L429-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L429-L754)

```diff
- .SchematicPage .ManageSettingsGrid {
-   grid-gap: 1rem;
-   align-items: start;
-   box-sizing: border-box;
-   display: grid;
-   gap: 1rem;
-   grid-template-columns: repeat(2, 1fr);
-   width: 100%
- }
- 
- @media(max-width:60rem) {
-   .SchematicPage .ManageSettingsGrid {
-     grid-template-columns: 1fr
-   }
- }
- 
- ... (310 more removed lines; see GitHub link above)
+ .SchematicImageContainer {
+   align-items: center;
+   display: flex;
+   font-size: 2rem;
```

#### 13. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L969-L1295` → after: `L536-L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L536-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L536-L544) · [Before (L969-L1295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L969-L1295)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadNameInput {
-   border: 2px solid transparent;
-   box-sizing: border-box;
-   font-size: 1.5rem;
-   font-weight: 700;
-   margin-top: 1rem;
-   padding: .25rem .75rem;
-   text-align: center;
-   width: 100%
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadNameInput.ValidationError {
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   border-color: #e94646
- }
- ... (311 more removed lines; see GitHub link above)
+ .SchematicImageContainer .SchematicImage.SchematicImageFadeIn {
+   animation-duration: .3s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   isolation: isolate
+ }
+ 
+ .SchematicImageContainer .SchematicImageError {
```

#### 14. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L1297-L1303` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L546) · [Before (L1297-L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L1297-L1303)

```diff
-   font-size: 1rem;
-   text-align: center
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmButtons {
-   display: flex;
-   gap: .75rem
+   opacity: .4
```

#### 15. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L1405-L1413` → after: `L648-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L648-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L648-L667) · [Before (L1405-L1413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L1405-L1413)

```diff
- .SchematicPage .TexturePackSection .TexturePackList {
-   grid-gap: .6rem;
-   display: grid;
-   gap: .6rem;
-   grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr))
- }
- 
- .SchematicPage .TexturePackSection .TexturePackList .TexturePack {
-   height: auto;
+ .MemberCoreDelegation {
+   align-items: center;
+   background-color: #394980;
+   border: 2px solid #101010;
+   display: flex;
+   gap: 1.2rem;
+   padding: 1rem
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MemberCoreDelegation {
+     flex-wrap: wrap
+   }
+ }
+ 
+ .MemberCoreDelegation.MemberCoreDelegationCompact {
+ ... (4 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L1417-L1428` → after: `L671-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L671-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L671-L716) · [Before (L1417-L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L1417-L1428)

```diff
- .SchematicPage .TexturePackSection .TexturePackList .TexturePack .TexturePackName {
-   font-size: .95rem
- }
- 
- .SchematicPage .TexturePackSection .TexturePackList .TexturePack .TexturePackAuthor {
-   display: none
- }
- 
- .LabeledInput.GameCategory .GameCategoryOptions {
-   align-items: center;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
+ .MemberCoreDelegation .MemberCoreDelegationImage {
+   aspect-ratio: 16/9;
+   background-color: #2e3a66;
+   flex-shrink: 0;
+   overflow: hidden;
+   position: relative;
+   width: 8rem
+ }
+ 
+ @media(pointer:coarse)and (orientation:landscape)and (max-height:500px) {
+   .MemberCoreDelegation .MemberCoreDelegationImage {
+     width: max(8rem, 78.2222222222px)
+   }
+ }
+ 
+ @media(pointer:coarse)and (orientation:portrait)and (max-width:600px) {
+ ... (30 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L1431-L1438` → after: `L719-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L719-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/147.css#L719-L752) · [Before (L1431-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/147.css#L1431-L1438)

```diff
-   gap: .4rem;
-   max-width: 32rem;
-   padding: .4rem
- }
- 
- .LabeledInput.GameCategory .GameCategoryOptions .SecondaryButton {
-   font-size: 1.1rem
- }
+   gap: .6rem
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MemberCoreDelegation .MemberCoreDelegationActions {
+     width: 100%
+   }
+ }
+ 
+ .MemberCoreDelegation .MemberCoreDelegationActions .MemberCoreDelegationButton {
+   align-items: center;
+   display: flex;
+   font-size: max(1rem, 12px);
+   justify-content: center
+ }
+ 
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/148.css` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/css/148.css` (108 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5)

#### 1. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1` → after: `L1-L11233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1-L11233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L1-L11233) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L1)

```diff
- .BloxdForm .SectionTitle {
+ .BottomScreenMessage {
+   font-size: 2rem;
+   font-weight: 600;
+   position: relative
+ }
+ 
+ .BottomScreenMessage.Error {
+   color: #ff9d87
+ }
+ 
+ .BottomScreenMessage.Success {
+   color: #87ff9d
+ }
+ 
+ .BottomScreenMessage.Warning {
+   color: #ffff87
+ ... (11217 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L4-L5` → after: `L11236-L11725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11236-L11725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11236-L11725) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L4-L5)

```diff
-   padding-bottom: .5rem;
-   text-align: left
+   font-variant-numeric: tabular-nums;
+   font-weight: 700;
+   min-width: 2.5rem;
+   text-align: center
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerTickLabel {
+   font-feature-settings: "tnum";
+   color: #adadad;
+   font-size: .75rem;
+   font-variant-numeric: tabular-nums;
+   font-weight: 700
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerEmptyState {
+   color: #adadad;
+ ... (474 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L8-L9` → after: `L11728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11728) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L8-L9)

```diff
- .BloxdForm .SectionBody {
-   --boxEdgeColour: #2e3a66;
+ .ReplayViewerActionButton .ButtonBody {
```

#### 4. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L13` → after: `L11731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11731) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L13)

```diff
-   flex-wrap: wrap;
+   flex-direction: row;
```

#### 5. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L15-L16` → after: `L11733-L11737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11733-L11737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11733-L11737) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L15-L16)

```diff
-   padding: .5rem;
-   position: relative
+   justify-content: space-between;
+   overflow: visible;
+   text-overflow: unset;
+   white-space: normal;
+   width: 100%
```

#### 6. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L19-L22` → after: `L11740-L11751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11740-L11751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11740-L11751) · [Before (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L19-L22)

```diff
- .BloxdForm .SectionBody.SectionBodyHasWarning {
-   --boxEdgeColour: #ffb914;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0
+ .ReplayViewerActionButton .KeyboardButtonRepresentation {
+   font-size: .65rem
+ }
+ 
+ .ReplayViewerActionButton span {
+   flex-grow: 1;
+   font-size: .85rem;
+   text-align: center
+ }
+ 
+ .ReplayViewerMediaButton {
+   padding: .5rem
```

#### 7. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L25` → after: `L11754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11754) · [Before (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L25)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay {
+ .ReplayViewerMediaButton .ButtonBody {
```

#### 8. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L33-L39` → after: `L11760-L11762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11760-L11762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11760-L11762) · [Before (L33-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L33-L39)

```diff
-   left: 0;
-   pointer-events: none;
-   position: absolute;
-   right: 0;
-   top: 0;
-   transition: background-color .2s;
-   z-index: 2
+   overflow: visible;
+   text-overflow: unset;
+   white-space: normal
```

#### 9. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L42-L45` → after: `L11765-L11766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11765-L11766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11765-L11766) · [Before (L42-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L42-L45)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayLoading,
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess {
-   background-color: rgba(0, 0, 0, .75);
-   pointer-events: all
+ .ReplayViewerMediaButton .KeyboardButtonRepresentation {
+   font-size: .5rem
```

#### 10. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L48-L50` → after: `L11769-L11770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11769-L11770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11769-L11770) · [Before (L48-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L48-L50)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess .svg-inline--fa {
-   color: #ffb914;
-   font-size: 3rem
+ .ReplayViewerMediaButton svg {
+   font-size: 1.75rem
```

#### 11. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L53-L55` → after: `L11773-L11776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11773-L11776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11773-L11776) · [Before (L53-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L53-L55)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayError {
-   background-color: rgba(0, 0, 0, .75);
-   pointer-events: all
+ .ReplayViewerMediaButton.Compact {
+   font-size: 1.5rem;
+   line-height: .75;
+   padding: .5rem .5rem .75rem
```

#### 12. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L58-L60` → after: `L11779-L11781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11779-L11781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11779-L11781) · [Before (L58-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L58-L60)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayError .svg-inline--fa {
-   color: #f39898;
-   font-size: 3rem
+ .ReplayViewerMediaButton.Compact .ButtonBody {
+   gap: .75rem;
+   overflow-y: hidden
```

#### 13. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L63-L70` → after: `L11784-L11786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11784-L11786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11784-L11786) · [Before (L63-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L63-L70)

```diff
- .BloxdForm .SectionBodyWarning {
-   background-color: #ffb914;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   color: #000;
-   font-size: 1rem;
-   padding: .5rem 0 .5rem .5rem;
-   text-shadow: none
+ .ReplayViewerMediaButton.Compact .KeyboardButtonRepresentation {
+   font-size: .75rem;
+   line-height: 1.2
```

#### 14. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L73-L77` → after: `L11789-L11790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11789-L11790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11789-L11790) · [Before (L73-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L73-L77)

```diff
- .LabeledInput {
-   align-items: stretch;
-   display: flex;
-   min-height: 3rem;
-   transition: filter .2s
+ .ReplayViewerCompactButton {
+   font-size: .8rem
```

#### 15. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L80-L82` → after: `L11793-L11801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11793-L11801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11793-L11801) · [Before (L80-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L80-L82)

```diff
- .LabeledInput.DisabledLabelInput {
-   filter: brightness(.6);
-   pointer-events: none
+ .ReplayViewerPopover {
+   --boxBackground: rgba(23, 29, 51, .97);
+   color: #f6f6f6;
+   padding: 12px;
+   pointer-events: auto;
+   position: fixed;
+   transform: translate(-50%, -100%);
+   visibility: hidden;
+   z-index: 15
```

#### 16. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L85-L86` → after: `L11804-L11805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11804-L11805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11804-L11805) · [Before (L85-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L85-L86)

```diff
- .LabeledInput.DisabledLabelInput .rc-checkbox-disabled {
-   filter: none
+ .ReplayViewerPopover.Positioned {
+   visibility: visible
```

#### 17. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L89-L91` → after: `L11808-L11809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11808-L11809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11808-L11809) · [Before (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L89-L91)

```diff
- .LabeledInput .LabeledInputTooltip {
-   font-size: 1.2rem;
-   max-width: 25rem
+ .ReplayViewerPopover.Below {
+   transform: translate(-50%)
```

#### 18. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L94-L104` → after: `L11812-L11813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11812-L11813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11812-L11813) · [Before (L94-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L94-L104)

```diff
- .LabeledInput .Label {
-   align-items: center;
-   border-bottom-right-radius: 0;
-   border-right: none;
-   border-top-right-radius: 0;
-   color: #d2d2d2;
-   display: flex;
-   font-size: 1.2rem;
-   gap: .4rem;
-   justify-content: center;
-   padding: .2rem .5rem
+ .ReplayViewerPopover.ReplayKeyframePopover {
+   width: min(360px, 100vw - 24px)
```

#### 19. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L107-L109` → after: `L11816-L11821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11816-L11821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11816-L11821) · [Before (L107-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L107-L109)

```diff
- .LabeledInput .Label.ClickableLabel {
-   cursor: pointer;
-   position: relative
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverHeader {
+   align-items: baseline;
+   display: flex;
+   gap: 12px;
+   justify-content: space-between;
+   margin-bottom: 10px
```

#### 20. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L112-L117` → after: `L11824-L11827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11824-L11827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11824-L11827) · [Before (L112-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L112-L117)

```diff
- @media(pointer:coarse) {
-   .LabeledInput .Label.ClickableLabel:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverTitle {
+   color: #ffce5b;
+   font-size: 14px;
+   font-weight: 700
```

#### 21. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L120-L128` → after: `L11830-L11832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11830-L11832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11830-L11832) · [Before (L120-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L120-L128)

```diff
- .LabeledInput .TextInput,
- .LabeledInput input[type=number] {
-   background-color: #2e3a66;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   font-size: 1.2rem;
-   padding: .5rem;
-   text-align: left
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverTick {
+   color: #adadad;
+   font-size: 12px
```

#### 22. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L131-L132` → after: `L11835-L11839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11835-L11839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11835-L11839) · [Before (L131-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L131-L132)

```diff
- .LabeledInput input[type=number] {
-   width: 7rem
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 {
+   display: flex;
+   flex-direction: column;
+   gap: 6px;
+   margin-bottom: 10px
```

#### 23. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L135-L145` → after: `L11842-L11847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11842-L11847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11842-L11847) · [Before (L135-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L135-L145)

```diff
- .LabeledInput .BloxdDropdownControl {
-   align-items: center;
-   background-color: #2e3a66;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   display: flex;
-   font-size: 1.2rem;
-   height: 100%;
-   padding: 0 2rem 0 .5rem;
-   text-align: left
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Label {
+   color: #adadad;
+   font-size: 11px;
+   font-weight: 700;
+   letter-spacing: .05em;
+   text-transform: uppercase
```

#### 24. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L148-L150` → after: `L11850-L11853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11850-L11853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11850-L11853) · [Before (L148-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L148-L150)

```diff
- .LabeledInput .Dropdown-option {
-   font-size: 1.2rem;
-   text-align: left
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs {
+   display: flex;
+   flex-direction: column;
+   gap: 6px
```

#### 25. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L153` → after: `L11856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11856) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L153)

```diff
- .LabeledInput .OtherInput {
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis {
```

#### 26. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L155-L157` → after: `L11858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11858) · [Before (L155-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L155-L157)

```diff
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   cursor: pointer;
+   color: #949494;
```

#### 27. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L159-L160` → after: `L11860-L11862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11860-L11862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11860-L11862) · [Before (L159-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L159-L160)

```diff
-   justify-content: center;
-   padding: 0 1rem
+   flex-direction: row;
+   font-size: 11px;
+   gap: 8px
```

#### 28. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L163-L166` → after: `L11865-L11868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11865-L11868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11865-L11868) · [Before (L163-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L163-L166)

```diff
- .SwitchContainer {
-   align-items: center;
-   cursor: pointer;
-   display: inline-flex
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis>span {
+   color: #adadad;
+   flex: 0 0 14px;
+   font-weight: 700
```

#### 29. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L169-L171` → after: `L11871-L11884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11871-L11884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11871-L11884) · [Before (L169-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L169-L171)

```diff
- .SwitchContainer.SwitchContainerDisabled {
-   cursor: default;
-   pointer-events: none
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input {
+   background: rgba(40, 51, 90, .85);
+   border: 1px solid #3c4b68;
+   color: #f6f6f6;
+   flex: 1 1;
+   font-size: 13px;
+   height: 30px;
+   min-width: 0;
+   padding: 0 8px
+ }
+ 
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input:focus {
+   border-color: #ffce5b;
+   outline: none
```

#### 30. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L174` → after: `L11887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11887) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L174)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing {
```

#### 31. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L177-L180` → after: `L11890-L11891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11890-L11891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11890-L11891) · [Before (L177-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L177-L180)

```diff
-   max-height: 90vh;
-   max-height: 90dvh;
-   overflow: hidden;
-   position: relative
+   gap: 8px;
+   margin-bottom: 10px
```

#### 32. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L183-L188` → after: `L11894-L11899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11894-L11899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11894-L11899) · [Before (L183-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L183-L188)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
-     box-sizing: border-box;
-     max-width: none;
-     width: calc(100vw - 2rem)
-   }
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingLabel {
+   color: #adadad;
+   font-size: 11px;
+   font-weight: 700;
+   letter-spacing: .05em;
+   text-transform: uppercase
```

#### 33. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L191` → after: `L11902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11902) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L191)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby {
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets {
```

#### 34. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L193-L196` → after: `L11904-L11905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11904-L11905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11904-L11905) · [Before (L193-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L193-L196)

```diff
-   flex-direction: column;
-   max-width: 75vw;
-   min-height: 0;
-   width: 80rem
+   flex-wrap: wrap;
+   gap: 4px
```

#### 35. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L199-L202` → after: `L11908-L11921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11908-L11921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11908-L11921) · [Before (L199-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L199-L202)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby {
-     max-width: none;
-     width: 100%
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset {
+   background: rgba(40, 51, 90, .85);
+   border: 1px solid #3c4b68;
+   color: #d2d2d2;
+   cursor: pointer;
+   font-size: 11px;
+   height: 26px;
+   padding: 0 8px
+ }
+ 
+ @media(hover:hover) {
+   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:hover {
+     border-color: #ffce5b;
+     color: #f6f6f6
```

#### 36. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L206-L207` → after: `L11925-L11927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11925-L11927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11925-L11927) · [Before (L206-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L206-L207)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby.CreateCustomLobbySuccess .CreateCustomLobbyBody {
-   overflow: hidden
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.pad-focused {
+   border-color: #ffce5b;
+   color: #f6f6f6
```

#### 37. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L210-L213` → after: `L11930-L11943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11930-L11943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11930-L11943) · [Before (L210-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L210-L213)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay {
-   align-items: center;
-   background-color: #1d2540;
-   box-sizing: border-box;
+ @media(hover:none) {
+   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:active {
+     border-color: #ffce5b;
+     color: #f6f6f6
+   }
+ }
+ 
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.Active {
+   background: rgba(255, 185, 20, .15);
+   border-color: #ffb914;
+   color: #ffce5b
+ }
+ 
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverActions {
```

#### 38. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L215-L224` → after: `L11945-L11951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11945-L11951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11945-L11951) · [Before (L215-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L215-L224)

```diff
-   flex-direction: column;
-   gap: 4rem;
-   height: 100%;
-   justify-content: center;
-   left: 0;
-   padding: 2rem 0;
-   position: absolute;
-   top: 0;
-   width: 100%;
-   z-index: 10
+   flex-wrap: wrap;
+   gap: 6px;
+   justify-content: flex-end
+ }
+ 
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover {
+   padding: 8px
```

#### 39. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L227` → after: `L11954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11954) · [Before (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L227)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle {
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions {
```

#### 40. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L233-L238` → after: `L11957-L11962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11957-L11962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11957-L11962) · [Before (L233-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L233-L238)

```diff
-   font-size: 12rem;
-   height: 14rem;
-   justify-content: center;
-   position: relative;
-   text-align: left;
-   width: 14rem
+   flex-wrap: wrap;
+   gap: 6px
+ }
+ 
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions .ReplayViewerActionButton.Quiet {
+   opacity: .75
```

#### 41. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L241-L242` → after: `L11965-L11966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11965-L11966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11965-L11966) · [Before (L241-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L241-L242)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle .Confetti {
-   font-size: 6rem
+ .ReplayViewerPopover.ReplayUiVisibilityPopover {
+   width: min(360px, 100vw - 24px)
```

#### 42. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L245-L246` → after: `L11969-L11970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11969-L11970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11969-L11970) · [Before (L245-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L245-L246)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle .Confetti .ConfettiParticle {
-   animation-delay: .2s
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverHeader {
+   margin-bottom: 10px
```

#### 43. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L249` → after: `L11973-L11985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11973-L11985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11973-L11985) · [Before (L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L249)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons {
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverTitle {
+   color: #ffce5b;
+   font-size: 14px;
+   font-weight: 700
+ }
+ 
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverChecks {
+   display: flex;
+   flex-direction: column;
+   gap: 8px
+ }
+ 
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverCheck {
```

#### 44. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L251` → after: `L11987-L11988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11987-L11988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11987-L11988) · [Before (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L251)

```diff
-   animation-delay: .5s;
+   color: #f6f6f6;
+   cursor: pointer;
```

#### 45. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L253-L254` → after: `L11990-L11991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11990-L11991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11990-L11991) · [Before (L253-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L253-L254)

```diff
-   gap: 1rem;
-   justify-content: center
+   font-size: 13px;
+   gap: 8px
```

#### 46. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L257-L258` → after: `L11994-L11998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11994-L11998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L11994-L11998) · [Before (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L257-L258)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons .NewButton {
-   font-size: 3rem
+ .CubicBezierEasingEditor {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: 8px
```

#### 47. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L261-L262` → after: `L12001-L12007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12001-L12007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12001-L12007) · [Before (L261-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L261-L262)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .PopupHeader {
-   margin-bottom: 1.5rem
+ .CubicBezierEasingEditor .CubicBezierEasingEditorCanvas {
+   border: 1px solid #3c4b68;
+   cursor: crosshair;
+   display: block;
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none
```

#### 48. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L265-L272` → after: `L12010-L12015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12010-L12015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12010-L12015) · [Before (L265-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L265-L272)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody {
-   flex: 0 1 auto;
-   min-height: 0;
-   overflow-x: hidden;
-   overflow-y: auto;
-   scroll-padding-block: 1.5rem 2rem;
-   scrollbar-color: #3c4b68 #1d2540;
-   scrollbar-width: thin
+ .CubicBezierEasingEditor .CubicBezierEasingEditorReadout {
+   color: #adadad;
+   font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
+   font-size: 11px;
+   text-align: center;
+   word-break: break-all
```

#### 49. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L275-L277` → after: `L12018-L12024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12018-L12024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12018-L12024) · [Before (L275-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L275-L277)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ .ReplayTimelineMoments {
+   --replay-moment-size: 14px;
+   --replay-moment-spacing: var(--replay-moment-size);
+   --replay-moment-bottom: 1px;
+   inset: 0;
+   pointer-events: none;
+   position: absolute
```

#### 50. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L280-L281` → after: `L12027-L12044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12027-L12044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12027-L12044) · [Before (L280-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L280-L281)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar-track {
-   background-color: #1d2540
+ .ReplayTimelineMoment {
+   align-items: center;
+   border: 1px solid #1d2540;
+   bottom: var(--replay-moment-bottom);
+   cursor: pointer;
+   display: flex;
+   font-size: 8px;
+   font-weight: 700;
+   height: var(--replay-moment-size);
+   justify-content: center;
+   line-height: 1;
+   padding: 0;
+   pointer-events: auto;
+   position: absolute;
+   touch-action: none;
+   transform: translateX(-50%);
+ ... (2 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L284-L286` → after: `L12047-L12056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12047-L12056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12047-L12056) · [Before (L284-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L284-L286)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
+ @media(pointer:coarse) {
+   .ReplayTimelineMoment:before {
+     bottom: calc(-1px - var(--replay-moment-bottom));
+     content: "";
+     height: var(--replay-detail-track-height);
+     left: 50%;
+     position: absolute;
+     transform: translateX(-50%);
+     width: 44px
+   }
```

#### 52. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L289-L291` → after: `L12059-L12061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12059-L12061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12059-L12061) · [Before (L289-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L289-L291)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreAbove {
-   mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 100%, transparent);
-   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 100%, transparent)
+ .ReplayTimelineMoment[data-tone=good] {
+   background: #1dd06d;
+   color: #1d2540
```

#### 53. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L294-L296` → after: `L12064-L12066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12064-L12066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12064-L12066) · [Before (L294-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L294-L296)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreBelow {
-   mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 2rem), transparent);
-   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 2rem), transparent)
+ .ReplayTimelineMoment[data-tone=bad] {
+   background: #e94646;
+   color: #fff
```

#### 54. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L299-L301` → after: `L12069-L12071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12069-L12071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12069-L12071) · [Before (L299-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L299-L301)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreAbove.CreateCustomLobbyBodyMoreBelow {
-   mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 calc(100% - 2rem), transparent);
-   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 calc(100% - 2rem), transparent)
+ .ReplayTimelineMoment[data-tone=neutral] {
+   background: #d2d2d2;
+   color: #1d2540
```

#### 55. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L304-L308` → after: `L12074-L12078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12074-L12078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12074-L12078) · [Before (L304-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L304-L308)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody .CreateCustomLobbyFields {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   gap: 2rem
+ @media(hover:hover) {
+   .ReplayTimelineMoment:hover {
+     outline: 2px solid #f6f6f6;
+     z-index: 6
+   }
```

#### 56. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L311-L312` → after: `L12081-L12083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12081-L12083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12081-L12083) · [Before (L311-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L311-L312)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .NameInput {
-   max-width: 100%
+ .ReplayTimelineMoment:focus-visible {
+   outline: 2px solid #f6f6f6;
+   z-index: 6
```

#### 57. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L315-L316` → after: `L12086-L12087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12086-L12087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12086-L12087) · [Before (L315-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L315-L316)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .NameInput .TextInput {
-   min-width: 0
+ .ReplayMomentTooltip {
+   text-align: left
```

#### 58. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L319-L320` → after: `L12090-L12093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12090-L12093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12090-L12093) · [Before (L319-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L319-L320)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput {
-   width: 100%
+ .ReplayMomentTooltip .ReplayMomentTooltipTime {
+   font-feature-settings: "tnum";
+   color: #adadad;
+   font-variant-numeric: tabular-nums
```

#### 59. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L323-L324` → after: `L12096-L12097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12096-L12097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12096-L12097) · [Before (L323-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L323-L324)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .TextInput {
-   flex: 1 1 auto
+ .SegmentedToggle.ReplayMomentScope {
+   margin-right: auto
```

#### 60. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L327-L329` → after: `L12100-L12106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12100-L12106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12100-L12106) · [Before (L327-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L327-L329)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .Label,
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .TextInput {
-   font-size: 2rem
+ .SegmentedToggle.ReplayMomentScope .ReplayMomentScopeName {
+   display: inline-block;
+   max-width: 10rem;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   vertical-align: bottom;
+   white-space: nowrap
```

#### 61. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L332` → after: `L12109-L12115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12109-L12115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12109-L12115) · [Before (L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L332)

```diff
- @media(orientation:portrait)and (max-width:600px) {
+ @media not all and (pointer:coarse) {
+   .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
+     font-size: .75rem;
+     min-width: 0;
+     padding: .125rem .5rem
+   }
+ }
```

#### 62. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L334-L336` → after: `L12117-L12130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12117-L12130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12117-L12130) · [Before (L334-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L334-L336)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .Label,
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .TextInput {
-     font-size: 1.6rem
+ @media(max-height:720px), (max-width:1100px) {
+   .ReplayTimelineMoments {
+     --replay-moment-size: 12px;
+     --replay-moment-bottom: 0px
+   }
+ 
+   .ReplayTimelineMoment {
+     font-size: 7px
+   }
+ 
+   @media not all and (pointer:coarse) {
+     .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
+       font-size: .65rem
+     }
```

#### 63. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L340-L349` → after: `L12134-L12137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12134-L12137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12134-L12137) · [Before (L340-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L340-L349)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyError {
-   align-items: center;
-   background-color: rgba(208, 44, 44, .1);
-   color: #f39898;
-   display: flex;
-   font-size: 1.25rem;
-   justify-content: center;
-   min-width: 0;
-   padding: 0 1rem;
-   text-align: left
+ @media(pointer:coarse) {
+   .ReplayTimelineMoments {
+     --replay-moment-spacing: 44px
+   }
```

#### 64. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L352-L362` → after: `L12140-L12141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12140-L12141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12140-L12141) · [Before (L352-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L352-L362)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter {
-   align-items: center;
-   border-top: 2px solid hsla(0, 0%, 96%, .1);
-   display: flex;
-   flex: none;
-   flex-wrap: wrap;
-   gap: .5rem 1rem;
-   margin-top: 1rem;
-   min-width: 0;
-   padding-top: 1rem;
-   text-align: left
+ .ReplayFreecamTouchControls {
+   z-index: 1
```

#### 65. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L365-L366` → after: `L12144-L12148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12144-L12148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12144-L12148) · [Before (L365-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L365-L366)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyAdvancedToggle .ClickableOtherInput {
-   position: relative
+ .ReplayFreecamTouchControls,
+ .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap {
+   inset: 0;
+   pointer-events: none;
+   position: absolute
```

#### 66. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L369-L373` → after: `L12151-L12161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12151-L12161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12151-L12161) · [Before (L369-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L369-L373)

```diff
- @media(pointer:coarse) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyAdvancedToggle .ClickableOtherInput:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
+ .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap .JoystickZone {
+   pointer-events: auto
+ }
+ 
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+   --touch-unit: 1rem
+ }
+ 
+ @supports(width:1cqw) {
+   .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+     --touch-unit: clamp(1rem, 6cqw, 1.5rem)
```

#### 67. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L377-L378` → after: `L12165-L12195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12165-L12195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12165-L12195) · [Before (L377-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L377-L378)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyError {
-   flex-basis: 100%
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+   bottom: 50vh;
+   display: flex;
+   flex-direction: column;
+   gap: calc(var(--touch-unit)*.75);
+   pointer-events: none;
+   position: absolute;
+   right: calc(var(--touch-unit)*1.25);
+   transform: translateY(50%)
+ }
+ 
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
+   align-items: center;
+   background-color: rgba(29, 37, 64, .6);
+   border: none;
+   display: flex;
+ ... (15 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L381-L385` → after: `L12198-L12203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12198-L12203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12198-L12203) · [Before (L381-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L381-L385)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyButton {
-   align-items: center;
-   display: inline-flex;
-   height: 3rem;
-   justify-content: center
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa path:only-of-type,
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa path:only-of-type {
+   stroke: #000;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 69. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L389` → after: `L12207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12207) · [Before (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L389)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyButton:before {
+   .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:before {
```

#### 70. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L396-L398` → after: `L12214-L12215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12214-L12215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12214-L12215) · [Before (L396-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L396-L398)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyButton .ButtonBody {
-   overflow: hidden;
-   padding: 0 1rem
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:active {
+   background-color: rgba(29, 37, 64, .85)
```

#### 71. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L401-L402` → after: `L12218-L12219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12218-L12219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12218-L12219) · [Before (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L401-L402)

```diff
- .CustomLobbyDescription {
-   width: 100%
+ .TouchKeysRound .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
+   border-radius: 50%
```

#### 72. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L405-L406` → after: `L12222-L12225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12222-L12225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12222-L12225) · [Before (L405-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L405-L406)

```diff
- .CustomLobbyDescription .TextInput {
-   flex-grow: 1
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalIcon {
+   color: #fff;
+   font-size: calc(var(--touch-unit)*2);
+   pointer-events: none
```

#### 73. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L409-L410` → after: `L12228-L12233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12228-L12233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12228-L12233) · [Before (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L409-L410)

```diff
- .WorldGamemode .Dropdown-placeholder {
-   width: 12rem
+ .SpectatorViewCatcher {
+   inset: 0;
+   pointer-events: auto;
+   position: absolute;
+   touch-action: none;
+   z-index: 0
```

#### 74. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L413-L418` → after: `L12236-L12243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12236-L12243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12236-L12243) · [Before (L413-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L413-L418)

```diff
- .SchematicListTitle {
-   color: #d2d2d2;
-   font-size: 1rem;
-   padding-top: .5rem;
-   text-align: left;
-   width: 100%
+ .SpectatorBannerLayer {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   inset: 0;
+   pointer-events: none;
+   position: absolute;
+   z-index: 6
```

#### 75. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L421-L424` → after: `L12246-L12249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12246-L12249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12246-L12249) · [Before (L421-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L421-L424)

```diff
- .SchematicListContainer {
-   background-color: #2e3a66;
-   padding: .5rem;
-   width: 100%
+ .SpectatorRibbon {
+   background: linear-gradient(90deg, transparent, rgba(23, 29, 51, .6) 15%, rgba(23, 29, 51, .6) 85%, transparent);
+   margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem);
+   padding: .4rem 2.5rem
```

#### 76. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L427-L429` → after: `L12252-L12259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12252-L12259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12252-L12259) · [Before (L427-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L427-L429)

```diff
- .SchematicListContainer.SchematicListContainerDisabled {
-   filter: brightness(.6);
-   pointer-events: none
+ .SpectatorRibbon .SpectatorRibbonTitle {
+   align-items: center;
+   color: #ffb914;
+   display: flex;
+   font-size: 1.9rem;
+   gap: .5rem;
+   letter-spacing: .08em;
+   text-transform: uppercase
```

#### 77. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L432-L437` → after: `L12262-L12281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12262-L12281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12262-L12281) · [Before (L432-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L432-L437)

```diff
- .PluginsGrid {
-   grid-gap: .5rem;
-   align-items: stretch;
-   display: grid;
-   gap: .5rem;
-   grid-template-columns: repeat(2, 1fr)
+ @media(orientation:portrait)and (max-width:600px) {
+   .SpectatorRibbon {
+     margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + 15.25rem + 44px);
+     padding: .3rem 1.5rem
+   }
+ 
+   .SpectatorRibbon .SpectatorRibbonTitle {
+     font-size: 1.4rem
+   }
+ 
+   .SpectatorBannerLayer[data-spectator-view=chase] .SpectatorRibbon {
+     box-sizing: border-box;
+     left: 50%;
+     margin-top: 0;
+     max-width: 100%;
+     position: absolute;
+ ... (4 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L440-L441` → after: `L12284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12284) · [Before (L440-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L440-L441)

```diff
- .PluginCard {
-   --boxBackground: rgba(46, 58, 102, .5);
+ .SpectatorControlsBar {
```

#### 79. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L445-L448` → after: `L12287-L12291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12287-L12291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12287-L12291) · [Before (L445-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L445-L448)

```diff
-   gap: .75rem;
-   min-width: 0;
-   padding: .6rem .75rem;
-   transition: scale .15s, background-color .15s, border-color .15s
+   flex-direction: row;
+   flex-wrap: wrap;
+   gap: max(12px, .75rem);
+   justify-content: center;
+   pointer-events: auto
```

#### 80. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L451-L454` → after: `L12294-L12296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12294-L12296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12294-L12296) · [Before (L451-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L451-L454)

```diff
- @media(hover:hover) {
-   .PluginCard:hover {
-     scale: 1.03
-   }
+ html.TouchHotbar .SpectatorControlsBar {
+   left: calc(var(--hotbar-ends-offset, 0px)*-1);
+   position: relative
```

#### 81. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L457-L458` → after: `L12299-L12300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12299-L12300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12299-L12300) · [Before (L457-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L457-L458)

```diff
- .PluginCard.pad-focused {
-   scale: 1.03
+ .SpectatorControlsBar .SpectatorButton {
+   font-size: max(13px, .95rem)
```

#### 82. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L461-L463` → after: `L12303-L12307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12303-L12307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12303-L12307) · [Before (L461-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L461-L463)

```diff
- @media(hover:none) {
-   .PluginCard:active {
-     scale: 1.03
+ @media(pointer:coarse) {
+   .SpectatorControlsBar .SpectatorButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) max(max(12px, .75rem)/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
+     position: absolute
```

#### 83. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L467-L469` → after: `L12311-L12312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12311-L12312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12311-L12312) · [Before (L467-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L467-L469)

```diff
- .PluginCard.PluginCardDisabledForm {
-   filter: brightness(.6);
-   pointer-events: none
+ .SpectatorControlsBar .SpectatorButton .ButtonBody {
+   overflow: hidden
```

#### 84. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L472` → after: `L12315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12315) · [Before (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L472)

```diff
- .PluginCard .PluginCardIcon {
+ .SpectatorControlsBar .SpectatorButtonInner {
```

#### 85. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L475-L476` → after: `L12318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12318) · [Before (L475-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L475-L476)

```diff
-   flex-shrink: 0;
-   height: 4rem;
+   gap: .4rem;
```

#### 86. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L478-L506` → after: `L12320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12320) · [Before (L478-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L478-L506)

```diff
-   width: 4rem
- }
- 
- .PluginCard .PluginCardIcon img {
-   -ms-interpolation-mode: nearest-neighbor;
-   height: 100%;
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   object-fit: contain;
-   width: 100%
- }
- 
- .PluginCard .PluginCardBody {
-   display: flex;
- ... (13 more removed lines; see GitHub link above)
+   min-height: max(34px, 2.2rem);
```

#### 87. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L510-L514` → after: `L12324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12324) · [Before (L510-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L510-L514)

```diff
- .PluginCard .PluginCardDescription {
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
-   color: #d2d2d2;
-   display: -webkit-box;
+ .SpectatorControlsBar .SpectatorButtonKey {
```

#### 88. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L516-L520` → after: `L12326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12326) · [Before (L516-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L516-L520)

```diff
-   overflow-x: hidden;
-   overflow-y: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   white-space: normal
+   margin-bottom: 0
```

#### 89. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L523-L527` → after: `L12329-L12330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12329-L12330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12329-L12330) · [Before (L523-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L523-L527)

```diff
- .PluginCard .PluginCardToggleLabel {
-   color: #d2d2d2;
-   flex-shrink: 0;
-   font-size: 1rem;
-   font-weight: 700
+ .SpectatorControlsBar .SpectatorIconButton .ButtonBody {
+   padding: 0
```

#### 90. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L530-L532` → after: `L12333-L12335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12333-L12335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12333-L12335) · [Before (L530-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L530-L532)

```diff
- .PluginCard.PluginCardEnabled {
-   --boxBackground: rgba(255, 185, 20, .2);
-   --boxEdgeColour: #ffb914
+ .SpectatorControlsBar .SpectatorIconButton .SpectatorButtonInner {
+   min-height: max(30px, 1.9rem);
+   width: max(30px, 1.9rem)
```

#### 91. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L535-L536` → after: `L12338-L12343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12338-L12343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12338-L12343) · [Before (L535-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L535-L536)

```diff
- .PluginCard.PluginCardEnabled .PluginCardToggleLabel {
-   color: #ffb914
+ .SpectatorControlsBar .SpectatorPlayAgain {
+   font-size: max(15px, 1.15rem)
+ }
+ 
+ .SpectatorControlsBar .SpectatorPlayAgain .SpectatorButtonInner {
+   min-height: max(40px, 2.6rem)
```

#### 92. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L638-L644` → after: `L12445-L12449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12445-L12449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12445-L12449) · [Before (L638-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L638-L644)

```diff
- .BloxdForm.GamemodeForm .SectionBody,
- .BloxdForm.MapTypeForm .SectionBody {
-   grid-gap: .5rem;
-   align-items: stretch;
-   display: grid;
-   gap: .5rem;
-   grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr))
+ .LobbyLeaderboardPage {
+   display: flex;
+   flex: 1 1;
+   flex-direction: column;
+   min-height: 0
```

#### 93. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L647-L663` → after: `L12452-L12459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12452-L12459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12452-L12459) · [Before (L647-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L647-L663)

```diff
- .BloxdForm.GamemodeForm .SectionBody .MapType,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
- .BloxdForm.MapTypeForm .SectionBody .MapType,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
-   background: none;
-   border: 3px solid transparent;
-   box-sizing: content-box;
-   color: inherit;
-   cursor: pointer;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
-   text-align: inherit;
-   text-shadow: inherit;
- ... (1 more removed lines; see GitHub link above)
+ .LobbyLeaderboard {
+   --headHeight: max(2.3rem, 20px);
+   --rowHeight: 2.7rem;
+   --cellPaddingX: 1rem;
+   --cellPaddingY: 0.3rem;
+   --sidewaysBar: min(1.5vmin, 12px);
+   background-color: #2e3a66;
+   font-size: 1.4rem
```

#### 94. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L666-L670` → after: `L12462-L12465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12462-L12465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12462-L12465) · [Before (L666-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L666-L670)

```diff
- .BloxdForm.GamemodeForm .SectionBody .MapType.Selected,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode.Selected,
- .BloxdForm.MapTypeForm .SectionBody .MapType.Selected,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode.Selected {
-   border-color: #ffb914
+ @media(pointer:coarse) {
+   .LobbyLeaderboard {
+     --rowHeight: 44px
+   }
```

#### 95. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L673-L678` → after: `L12468-L12469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12468-L12469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12468-L12469) · [Before (L673-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L673-L678)

```diff
- .BloxdForm.GamemodeForm .SectionBody .MapType.Off,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode.Off,
- .BloxdForm.MapTypeForm .SectionBody .MapType.Off,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode.Off {
-   background: none;
-   color: #adadad
+ .LobbyLeaderboard.NoHeadings {
+   --headHeight: 0px
```

#### 96. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L681-L685` → after: `L12472-L12473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12472-L12473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12472-L12473) · [Before (L681-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L681-L685)

```diff
- .BloxdForm.GamemodeForm .SectionBody .MapType:disabled,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode:disabled,
- .BloxdForm.MapTypeForm .SectionBody .MapType:disabled,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode:disabled {
-   cursor: default
+ .LobbyLeaderboard.NoHeadings thead {
+   display: none
```

#### 97. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L688` → after: `L12476-L12501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12476-L12501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12476-L12501) · [Before (L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L688)

```diff
- @media(pointer:coarse) {
+ .LobbyManage .LobbyLeaderboard {
+   --boxEdgeWidth: 2px;
+   --boxRimWidth: 0.25rem;
+   --boxStripDepth: calc(0.4rem - 2px);
+   --boxLift: 0.25rem;
+   --boxSink: min(0.25rem, var(--boxStripDepth));
+   --boxEdgeColour: #101010;
+   --boxRimColour: hsla(0, 0%, 96%, .12);
+   --boxStripColour: #1d2540;
+   --boxOffset: 0px;
+   --boxStripOffset: initial;
+   --boxArt: none;
+   --boxArtOrigin: padding-box;
+   --boxArtPosition: 0 0;
+   --boxArtSize: auto;
+   --boxArtRepeat: repeat;
+ ... (10 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L690-L696` → after: `L12503-L12542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12503-L12542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12503-L12542) · [Before (L690-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L690-L696)

```diff
-   .BloxdForm.GamemodeForm .SectionBody .MapType:before,
-   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode:before,
-   .BloxdForm.MapTypeForm .SectionBody .MapType:before,
-   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) max(.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
+ .LobbyLeaderboard.FillsPage {
+   --footClear: var(--menuBleed-bottom, 0px);
+   container-type: size;
+   border-left: var(--menuBleed-left, 0) solid transparent;
+   border-right: var(--menuBleed-right, 0) solid transparent;
+   flex: 1 1;
+   margin-bottom: calc(var(--footClear)*-1);
+   margin-left: calc(var(--menuBleed-left, 0px)*-1);
+   margin-right: calc(var(--menuBleed-right, 0px)*-1);
+   min-height: 0
+ }
+ 
+ @media(min-width:701px)and (orientation:landscape)and (min-height:501px) {
+   .LobbyLeaderboard.FillsPage {
+     --boxEdgeWidth: 2px;
+     --boxRimWidth: 0.25rem;
+ ... (24 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L700-L714` → after: `L12546-L12550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12546-L12550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12546-L12550) · [Before (L700-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L700-L714)

```diff
- .BloxdForm.GamemodeForm .SectionBody .MapType,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
- .BloxdForm.MapTypeForm .SectionBody .MapType,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
-   align-items: center;
-   background-image: linear-gradient(rgba(0, 0, 0, .5), rgba(0, 0, 0, .5)), var(--background-image);
-   background-position: 50%;
-   background-size: cover;
-   border-radius: 0;
-   display: flex;
-   height: 3rem;
-   justify-content: center;
-   padding: 1rem;
-   position: relative;
-   transition: border-color .2s
+ .LobbyLeaderboard.FillsPage .LobbyLeaderboardTables {
+   box-sizing: border-box;
+   height: 100%;
+   padding-bottom: var(--footClear);
+   scroll-padding: var(--headHeight) 0 var(--footClear)
```

#### 100. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L717` → after: `L12553-L12561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12553-L12561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12553-L12561) · [Before (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L717)

```diff
- @media(orientation:portrait)and (max-width:600px) {
+ @supports(width:1cqw) {
+   .LobbyLeaderboard.FillsPage .LobbyLeaderboardTables {
+     --barRoom: clamp(0px, (var(--tablesEms) * 12px - 100cqw) * 99, var(--sidewaysBar));
+     --rowShare: calc((100cqh - var(--footClear) - var(--headings)*var(--headHeight) - var(--barRoom))/var(--rows));
+     --rowHeight: clamp(max(1.85rem, 19px), var(--wholeRowShare, var(--rowShare)), 7rem);
+     --cellPaddingX: 0.5em;
+     --cellPaddingY: 0.1em;
+     font-size: min(clamp(max(1.3rem, 12px), .62*var(--rowHeight), 1.9rem), max(12px, 100cqw/var(--tablesEms)))
+   }
```

#### 101. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L719-L724` → after: `L12563-L12566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12563-L12566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12563-L12566) · [Before (L719-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L719-L724)

```diff
-   .BloxdForm.GamemodeForm .SectionBody .MapType,
-   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
-   .BloxdForm.MapTypeForm .SectionBody .MapType,
-   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
-     font-size: 1.25rem;
-     padding: .5rem
+   @supports(width:round(down, 1px, 1px)) {
+     .LobbyLeaderboard.FillsPage .LobbyLeaderboardTables {
+       --wholeRowShare: round(down, var(--rowShare), 1px)
+     }
```

#### 102. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L728-L729` → after: `L12570-L12577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12570-L12577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12570-L12577) · [Before (L728-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L728-L729)

```diff
- .BloxdForm.MapTypeForm .SectionBody {
-   grid-template-columns: repeat(auto-fill, minmax(14.4rem, 1fr))
+ .LobbyLeaderboard.FillsPage td.LobbyLeaderboardNameColumn .LobbyLeaderboardValueText {
+   max-width: 32em
+ }
+ 
+ .LobbyLeaderboard.FillsPage .TextFromServerGameIcon,
+ .LobbyLeaderboard.FillsPage .TextFromServerIngameItem {
+   max-height: calc(var(--rowHeight)*.85);
+   max-width: calc(var(--rowHeight)*.85)
```

#### 103. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L732-L734` → after: `L12580-L12583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12580-L12583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12580-L12583) · [Before (L732-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L732-L734)

```diff
- .BloxdForm.GamemodeForm.BasicOptions .SectionBody,
- .BloxdForm.MapTypeForm.BasicOptions .SectionBody {
-   grid-auto-columns: minmax(0, 1fr);
+ .LobbyLeaderboard .LobbyLeaderboardTables {
+   align-items: start;
+   display: grid;
+   grid-auto-columns: 1fr;
```

#### 104. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L736` → after: `L12585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12585) · [Before (L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L736)

```diff
-   grid-template-columns: none
+   overflow: auto
```

#### 105. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L739-L740` → after: `L12588-L12589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12588-L12589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12588-L12589) · [Before (L739-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L739-L740)

```diff
- .BloxdForm.GamemodeForm.BasicOptions .SectionBody .WorldGamemode {
-   height: 6rem
+ .LobbyLeaderboard .LobbyLeaderboardTables::-webkit-scrollbar {
+   height: var(--sidewaysBar)
```

#### 106. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L743` → after: `L12592-L12597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12592-L12597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12592-L12597) · [Before (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L743)

```diff
- @media(orientation:portrait)and (max-width:600px) {
+ .LobbyLeaderboard table {
+   border-collapse: separate;
+   border-spacing: 0;
+   min-width: 100%;
+   width: max-content
+ }
```

#### 107. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L745-L749` → after: `L12599-L12689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12599-L12689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12599-L12689) · [Before (L745-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L745-L749)

```diff
-   .BloxdForm.GamemodeForm .SectionBody,
-   .BloxdForm.MapTypeForm .SectionBody,
-   .BloxdForm.MapTypeForm.BasicOptions .SectionBody {
-     grid-auto-flow: row;
-     grid-template-columns: repeat(2, minmax(0, 1fr))
+ .LobbyLeaderboard table:not(:only-child) {
+   width: 100%
+ }
+ 
+ .LobbyLeaderboard table:not(:only-child):not(:last-child) {
+   border-right: 1px solid #101010
+ }
+ 
+ .LobbyLeaderboard table:not(:only-child) td.LobbyLeaderboardNameColumn {
+   max-width: 0;
+   width: 100%
+ }
+ 
+ .LobbyLeaderboard table:not(:only-child) td.LobbyLeaderboardNameColumn .LobbyLeaderboardValueText {
+   max-width: none;
+   width: auto
+ ... (75 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L752-L753` → after: `L12692-L12693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R12692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L12692-L12693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/148.css#L12692-L12693) · [Before (L752-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/148.css#L752-L753)

```diff
-   .BloxdForm.GamemodeForm.BasicOptions .SectionBody .WorldGamemode {
-     height: 3rem
+   .LobbyLeaderboard table tbody tr:not(.LobbyLeaderboardOwnRow):active .LobbyLeaderboardValueBg {
+     filter: brightness(1.2)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/149.css` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/css/149.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870)

#### 1. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L726-L729` → after: `L1405-L1406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R1405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L1405-L1406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/149.css#L1405-L1406) · [Before (L726-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/149.css#L726-L729)

```diff
- .BloxdForm.GamemodeForm .SectionBody,
- .BloxdForm.MapTypeForm .SectionBody {
-   grid-gap: .5rem;
-   align-items: stretch;
+ .SchematicPage .TexturePackSection .TexturePackList {
+   grid-gap: .6rem;
```

#### 2. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L731-L843` → after: `L1408-L1438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R1408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L1408-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/149.css#L1408-L1438) · [Before (L731-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/149.css#L731-L843)

```diff
-   gap: .5rem;
-   grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr))
- }
- 
- .BloxdForm.GamemodeForm .SectionBody .MapType,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
- .BloxdForm.MapTypeForm .SectionBody .MapType,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
-   background: none;
-   border: 3px solid transparent;
-   box-sizing: content-box;
-   color: inherit;
-   cursor: pointer;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
- ... (97 more removed lines; see GitHub link above)
+   gap: .6rem;
+   grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr))
+ }
+ 
+ .SchematicPage .TexturePackSection .TexturePackList .TexturePack {
+   height: auto;
+   width: auto
+ }
+ 
+ .SchematicPage .TexturePackSection .TexturePackList .TexturePack .TexturePackName {
+   font-size: .95rem
+ }
+ 
+ .SchematicPage .TexturePackSection .TexturePackList .TexturePack .TexturePackAuthor {
+   display: none
+ }
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/150.css` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/css/150.css` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776)

#### 1. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L1` → after: `L1-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L1-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/150.css#L1-L28) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/150.css#L1)

```diff
- .StudioPage {
+ .BloxdForm .SectionTitle {
+   color: #d2d2d2;
+   font-size: 1rem;
+   padding-bottom: .5rem;
+   text-align: left
+ }
+ 
+ .BloxdForm .SectionBody {
+   --boxEdgeColour: #2e3a66;
+   align-items: center;
+   border-width: 2px;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   padding: .5rem;
+   position: relative
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L4-L24` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/150.css#L31) · [Before (L4-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/150.css#L4-L24)

```diff
-   gap: 1.5rem;
-   margin: 0 auto;
-   max-width: 100rem;
-   padding-bottom: 4rem
- }
- 
- .StudioPage .StudioPageHeader {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: 1rem;
-   justify-content: space-between
- }
- 
- .StudioPage .StudioPageHeader .StudioPageTitle {
-   font-size: 2rem;
- ... (5 more removed lines; see GitHub link above)
+   gap: .5rem;
```

#### 3. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L62-L119` → after: `L37-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L37-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/150.css#L37-L102) · [Before (L62-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/150.css#L62-L119)

```diff
-   top: 0
- }
- 
- .StudioMonetise .StudioMonetiseOnboarding .StudioMonetiseHero {
-   align-items: center;
-   display: flex;
-   gap: .6rem;
-   justify-content: center
- }
- 
- .StudioMonetise .StudioMonetiseOnboarding .StudioMonetiseHero .StudioMonetiseHeroIcon {
-   display: flex;
-   font-size: max(2.4rem, 24px)
- }
- 
- .StudioMonetise .StudioMonetiseOnboarding .StudioMonetiseHero .StudioMonetiseHeroIcon .svg-inline--fa path {
- ... (42 more removed lines; see GitHub link above)
+   top: 0;
+   transition: background-color .2s;
+   z-index: 2
+ }
+ 
+ .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayLoading,
+ .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess {
+   background-color: rgba(0, 0, 0, .75);
+   pointer-events: all
+ }
+ 
+ .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess .svg-inline--fa {
+   color: #ffb914;
+   font-size: 3rem
+ }
+ 
+ ... (50 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L121-L223` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L104-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/150.css#L104-L109) · [Before (L121-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/150.css#L121-L223)

```diff
-   width: max(3.2rem, 34px)
- }
- 
- .StudioMonetise .StudioMonetiseOnboarding .StudioMonetisePerks .StudioMonetisePerk .StudioMonetisePerkIcon img {
-   height: 100%;
-   object-fit: contain;
-   width: 100%
- }
- 
- .StudioMonetise .StudioMonetiseOnboarding .StudioMonetisePerks .StudioMonetisePerk .StudioMonetisePerkTitle {
-   align-self: end;
-   font-size: max(1.3rem, 14px);
-   grid-area: title;
-   margin: 0;
-   min-width: 0;
-   overflow-wrap: break-word
- ... (87 more removed lines; see GitHub link above)
+   padding: .2rem .5rem
+ }
+ 
+ .LabeledInput .Label.ClickableLabel {
+   cursor: pointer;
+   position: relative
```

#### 5. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L227-L399` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/150.css#L113) · [Before (L227-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/150.css#L227-L399)

```diff
-   .StudioMonetise .StudioMonetiseOnboarding .StudioMonetiseRequirementList .StudioMonetiseRequirement .StudioMonetiseFix {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
- }
- 
- .StudioMonetise .StudioMonetiseOnboarding .StudioMonetiseRequirementList .StudioMonetiseRequirement.StudioMonetiseRequirementMet .StudioMonetiseRequirementIcon {
-   background-color: #0c532c;
-   color: #1dd06d
- }
- 
- .StudioMonetise .StudioMonetiseOnboarding .StudioMonetiseReaccept {
-   font-size: max(1.2rem, 14px);
-   margin: 0;
-   text-align: center
- ... (157 more removed lines; see GitHub link above)
+   .LabeledInput .Label.ClickableLabel:before {
```

#### 6. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L406` → after: `L120-L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L120-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/150.css#L120-L650) · [Before (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/150.css#L406)

```diff
- .StudioMonetiseLink:is(button) {
+ .LabeledInput .TextInput,
+ .LabeledInput input[type=number] {
+   background-color: #2e3a66;
+   border-bottom-left-radius: 0;
+   border-top-left-radius: 0;
+   box-shadow: none;
+   font-size: 1.2rem;
+   padding: .5rem;
+   text-align: left
+ }
+ 
+ .LabeledInput input[type=number] {
+   width: 7rem
+ }
+ 
+ .LabeledInput .BloxdDropdownControl {
+ ... (515 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L408` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/150.css#L652) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/150.css#L408)

```diff
-   border: none;
+   border: 3px solid transparent;
```

#### 8. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L423-L529` → after: `L666-L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L666-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/150.css#L666-L676) · [Before (L423-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/150.css#L423-L529)

```diff
- .StudioMonetiseLink.StudioMonetiseArrowLink {
-   align-items: center;
-   align-self: flex-start;
-   display: inline-flex;
-   font-size: max(1.05rem, 12px);
-   gap: .4rem
- }
- 
- .StudioMonetise .StudioMonetiseGames {
-   display: flex;
-   flex-direction: column;
-   gap: .6rem;
-   list-style: none;
-   margin: 0;
-   padding: 0
- }
- ... (91 more removed lines; see GitHub link above)
+ .BloxdForm.GamemodeForm .SectionBody .MapType.Selected,
+ .BloxdForm.GamemodeForm .SectionBody .WorldGamemode.Selected,
+ .BloxdForm.MapTypeForm .SectionBody .MapType.Selected,
+ .BloxdForm.MapTypeForm .SectionBody .WorldGamemode.Selected {
+   border-color: #ffb914
+ }
+ 
+ .BloxdForm.GamemodeForm .SectionBody .MapType.Off,
+ .BloxdForm.GamemodeForm .SectionBody .WorldGamemode.Off,
+ .BloxdForm.MapTypeForm .SectionBody .MapType.Off,
+ .BloxdForm.MapTypeForm .SectionBody .WorldGamemode.Off {
```

#### 9. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L531-L541` → after: `L678-L685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L678-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/150.css#L678-L685) · [Before (L531-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/150.css#L531-L541)

```diff
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit
+   color: #adadad
+ }
+ 
+ .BloxdForm.GamemodeForm .SectionBody .MapType:disabled,
+ .BloxdForm.GamemodeForm .SectionBody .WorldGamemode:disabled,
+ .BloxdForm.MapTypeForm .SectionBody .MapType:disabled,
+ .BloxdForm.MapTypeForm .SectionBody .WorldGamemode:disabled {
+   cursor: default
```

#### 10. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L545` → after: `L689-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L689-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/150.css#L689-L693) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/150.css#L545)

```diff
-   .StudioMonetise .StudioMonetisePayout .CreatorPayoutTitleRow .CreatorPayoutHelpButton:before {
+ 
+   .BloxdForm.GamemodeForm .SectionBody .MapType:before,
+   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode:before,
+   .BloxdForm.MapTypeForm .SectionBody .MapType:before,
+   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode:before {
```

#### 11. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L547` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/150.css#L695) · [Before (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/150.css#L547)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: min(0px, (100% - 44px)/2) max(.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
```

#### 12. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L552-L580` → after: `L700-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L700-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/150.css#L700-L714) · [Before (L552-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/150.css#L552-L580)

```diff
- .StudioMonetise .StudioMonetisePayout .CreatorPayoutTitleRow .CreatorPayoutHelpButton {
-   color: #d2d2d2;
-   cursor: pointer;
-   display: flex;
-   font-size: max(1.4rem, 16px);
-   position: relative
- }
- 
- @media(hover:hover) {
-   .StudioMonetise .StudioMonetisePayout .CreatorPayoutTitleRow .CreatorPayoutHelpButton:hover {
-     color: #fff
-   }
- }
- 
- .StudioMonetise .StudioMonetisePayout .CreatorPayoutTitleRow .CreatorPayoutHelpButton.pad-focused {
-   color: #fff
- ... (13 more removed lines; see GitHub link above)
+ .BloxdForm.GamemodeForm .SectionBody .MapType,
+ .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
+ .BloxdForm.MapTypeForm .SectionBody .MapType,
+ .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
+   align-items: center;
+   background-image: linear-gradient(rgba(0, 0, 0, .5), rgba(0, 0, 0, .5)), var(--background-image);
+   background-position: 50%;
+   background-size: cover;
+   border-radius: 0;
+   display: flex;
+   height: 3rem;
+   justify-content: center;
+   padding: 1rem;
+   position: relative;
+   transition: border-color .2s
```

#### 13. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L584-L630` → after: `L718-L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L718-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/150.css#L718-L740) · [Before (L584-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/150.css#L584-L630)

```diff
-   .StudioMonetise .StudioMonetisePayout .CreatorPayoutFoot {
-     align-items: stretch;
-     flex-direction: column
-   }
- }
- 
- .StudioMonetise .StudioMonetisePayout .CreatorPayoutFoot .CreatorPayoutLegend {
-   color: #d2d2d2;
-   display: flex;
-   flex-wrap: wrap;
-   font-size: max(.95rem, 11px);
-   gap: .3rem 1rem
- }
- 
- .StudioMonetise .StudioMonetisePayout .CreatorPayoutFoot .CreatorPayoutLegend .CreatorPayoutLegendItem {
-   align-items: center;
- ... (31 more removed lines; see GitHub link above)
+ 
+   .BloxdForm.GamemodeForm .SectionBody .MapType,
+   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
+   .BloxdForm.MapTypeForm .SectionBody .MapType,
+   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
+     font-size: 1.25rem;
+     padding: .5rem
+   }
+ }
+ 
+ .BloxdForm.MapTypeForm .SectionBody {
+   grid-template-columns: repeat(auto-fill, minmax(14.4rem, 1fr))
+ }
+ 
+ .BloxdForm.GamemodeForm.BasicOptions .SectionBody,
+ .BloxdForm.MapTypeForm.BasicOptions .SectionBody {
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L634-L1566` → after: `L744-L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L744-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/150.css#L744-L755) · [Before (L634-L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/150.css#L634-L1566)

```diff
-   .StudioMonetise .StudioMonetisePayout .CreatorPayoutFoot .CreatorPayoutWithdraw {
-     align-items: stretch
-   }
- 
-   .StudioMonetise .StudioMonetisePayout .CreatorPayoutFoot .CreatorPayoutWithdraw .CreatorPayoutWithdrawNote {
-     justify-content: center
-   }
- }
- 
- .PromptGenericPopup.CreatorPayoutHelpPopup {
-   display: flex;
-   flex-direction: column;
-   max-height: calc(100vh - 5rem);
-   max-height: calc(100dvh - 5rem)
- }
- 
- ... (917 more removed lines; see GitHub link above)
+ 
+   .BloxdForm.GamemodeForm .SectionBody,
+   .BloxdForm.MapTypeForm .SectionBody,
+   .BloxdForm.MapTypeForm.BasicOptions .SectionBody {
+     grid-auto-flow: row;
+     grid-template-columns: repeat(2, minmax(0, 1fr))
+   }
+ 
+   .BloxdForm.GamemodeForm.BasicOptions .SectionBody .WorldGamemode {
+     height: 3rem
+   }
+ }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/173.css` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/css/173.css` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78)

#### 1. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L1-L5` → after: `L1-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L1-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L1-L29) · [Before (L1-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L1-L5)

```diff
- .PremiumCurrencyPurchase.CreatorPurchase {
-   gap: max(1rem, 8px)
- }
- 
- .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseHeader {
+ .StudioMonetise .StudioMonetiseSection .CreatorProductListHead {
+   align-items: flex-start;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .8rem 1rem;
+   justify-content: space-between
+ }
+ 
+ .StudioMonetise .StudioMonetiseSection .CreatorProductListHead .StudioMonetiseSectionIntro {
+   margin-top: .35rem
+ }
+ 
+ .StudioMonetise .StudioMonetiseSection .CreatorProductListHead .CreatorProductListAdd {
+   font-size: max(1.1rem, 13px)
+ }
+ 
+ ... (13 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L7-L11` → after: `L31-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L31-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L31-L54) · [Before (L7-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L7-L11)

```diff
-   padding-left: calc(var(--popupPadding) - .35rem);
-   text-align: left
- }
- 
- .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseBalance {
+   padding: 1.2rem 1.4rem
+ }
+ 
+ .StudioMonetise .StudioMonetiseSection .CreatorProductEmpty .CreatorProductEmptySteps {
+   display: flex;
+   flex-direction: column;
+   font-size: max(1.1rem, 13px);
+   gap: .6rem;
+   list-style: none;
+   margin: 0;
+   padding: 0
+ }
+ 
+ .StudioMonetise .StudioMonetiseSection .CreatorProductEmpty .CreatorProductEmptySteps li {
+   align-items: center;
+   display: flex;
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L13` → after: `L56-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L56-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L56-L71) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L13)

```diff
-   font-size: 1.6rem
+   font-weight: 800;
+   height: max(2rem, 22px);
+   justify-content: center;
+   width: max(2rem, 22px)
+ }
+ 
+ .StudioMonetise .StudioMonetiseSection .CreatorProductEmpty .CreatorProductEmptyAdd {
+   font-size: max(1.2rem, 14px)
+ }
+ 
+ @media(pointer:coarse) {
+   .StudioMonetise .StudioMonetiseSection .CreatorProductEmpty .CreatorProductEmptyAdd {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 4. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L17-L50` → after: `L75-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L75-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L75-L247) · [Before (L17-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L17-L50)

```diff
-   .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseBalance {
-     font-size: 1.2rem
-   }
- }
- 
- .PremiumCurrencyPurchase.CreatorPurchase .PremiumCurrencyPurchaseCard {
-   background: none;
-   padding: 0
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .PremiumCurrencyPurchase.CreatorPurchase .PremiumCurrencyPurchaseCard.CreatorPurchaseCardPriced {
-     grid-row-gap: .4rem;
-     align-items: center;
-     display: grid;
-     grid-template-columns: auto minmax(0, 1fr);
- ... (18 more removed lines; see GitHub link above)
+   .StudioMonetise .StudioMonetiseSection .CreatorProductEmpty {
+     padding: 1rem .8rem
+   }
+ 
+   .StudioMonetise .StudioMonetiseSection .CreatorProductEmpty .CreatorProductEmptyAdd {
+     flex-grow: 1
+   }
+ }
+ 
+ .PromptGenericPopup.CreatorProductEditor {
+   display: flex;
+   flex-direction: column;
+   max-height: calc(100vh - 5rem);
+   max-height: calc(100dvh - 5rem);
+   max-width: 100%;
+   text-align: left;
+ ... (157 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L56-L85` → after: `L253-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L253-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L253-L313) · [Before (L56-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L56-L85)

```diff
- .PremiumCurrencyPurchase.CreatorPurchase .PremiumCurrencyPurchaseCardText {
-   font-size: max(1.4rem, 11px)
- }
- 
- .PremiumCurrencyPurchase.CreatorPurchase .PremiumCurrencyPurchaseCardText .CreatorPurchaseDescription,
- .PremiumCurrencyPurchase.CreatorPurchase .PremiumCurrencyPurchaseCardText b {
-   max-width: 100%;
-   overflow-wrap: break-word
- }
- 
- .PremiumCurrencyPurchase.CreatorPurchase .PremiumCurrencyPurchaseCardText b {
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
-   display: -webkit-box;
-   overflow-x: hidden;
-   overflow-y: hidden;
- ... (14 more removed lines; see GitHub link above)
+ .PromptGenericPopup.CreatorProductEditor .CreatorProductEditorIcon .CreatorProductIcon {
+   background-color: transparent
+ }
+ 
+ .PromptGenericPopup.CreatorProductEditor .CreatorProductEditorIcon .CreatorProductEditorIconLabel {
+   bottom: .2rem;
+   color: #d2d2d2;
+   font-size: max(.95rem, 11px);
+   position: absolute;
+   right: .2rem
+ }
+ 
+ .PromptGenericPopup.CreatorProductEditor .ManageStackedField .ManageStackedFieldCaption,
+ .PromptGenericPopup.CreatorProductEditor .ManageStackedField .ManageStackedFieldLabel {
+   font-size: max(.95rem, 11px)
+ }
+ ... (45 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L90-L115` → after: `L346-L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L346-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L346-L363) · [Before (L90-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L90-L115)

```diff
-   .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseMemberCores {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
- }
- 
- .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseShort {
-   color: #ffd572;
-   font-size: 1.6rem;
-   text-align: left
- }
- 
- .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseBundles {
-   display: flex;
-   flex-direction: column;
- ... (10 more removed lines; see GitHub link above)
+   .PromptGenericPopup.CreatorProductEditor .CreatorProductIconPicker .CreatorProductIconSearch {
+     min-height: 44px
+   }
+ }
+ 
+ .PromptGenericPopup.CreatorProductEditor .CreatorProductIconPicker .CreatorProductIconGrid {
+   grid-gap: max(.6rem, 8px);
+   align-content: flex-start;
+   display: grid;
+   flex: 1 1;
+   gap: max(.6rem, 8px);
+   grid-template-columns: repeat(auto-fill, minmax(max(4.4rem, 44px), 1fr));
+   min-height: max(10rem, 120px);
+   overflow-y: auto;
+   padding: 2px
+ }
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L117-L118` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L365) · [Before (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L117-L118)

```diff
-   background-color: #3c4b68;
-   border: .2rem solid transparent;
+   border: none;
```

#### 8. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L133` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L416) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L133)

```diff
-   .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseBundle:not(:disabled):hover {
+   .PromptGenericPopup.CreatorProductEditor .CreatorProductIconPicker .CreatorProductIconGrid .CreatorProductIconTile:hover .CreatorProductIcon {
```

#### 9. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L138` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L421) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L138)

```diff
- .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseBundle:not(:disabled).pad-focused {
+ .PromptGenericPopup.CreatorProductEditor .CreatorProductIconPicker .CreatorProductIconGrid .CreatorProductIconTile.pad-focused .CreatorProductIcon {
```

#### 10. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L143` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L426) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L143)

```diff
-   .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseBundle:not(:disabled):active {
+   .PromptGenericPopup.CreatorProductEditor .CreatorProductIconPicker .CreatorProductIconGrid .CreatorProductIconTile:active .CreatorProductIcon {
```

#### 11. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L148-L152` → after: `L431-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L431-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L431-L473) · [Before (L148-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L148-L152)

```diff
- .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseBundle.Selected {
-   border-color: #ffb914
- }
- 
- .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseBundle.Off {
+ .PromptGenericPopup.CreatorProductEditor .CreatorProductIconPicker .CreatorProductIconGrid .CreatorProductIconTile.CreatorProductIconTilePicked {
+   outline-color: #ffb914
+ }
+ 
+ .PromptGenericPopup.CreatorProductEditor .CreatorProductIconPicker .CreatorProductIconNote {
+   color: #adadad;
+   font-size: max(1rem, 11px)
+ }
+ 
+ .PromptGenericPopup.CreatorProductEditor .CreatorProductEditorAnswer,
+ .PromptGenericPopup.CreatorProductEditorStop .CreatorProductEditorAnswer {
+   color: #f39898;
+   margin-top: .75rem
+ }
+ 
+ .CodeSnippet {
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L154-L237` → after: `L475-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L475-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L475-L485) · [Before (L154-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L154-L237)

```diff
-   color: #adadad
- }
- 
- .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseBundle:disabled {
-   cursor: default
- }
- 
- .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseBundle {
-   align-items: center;
-   box-sizing: border-box;
-   color: #fff;
-   display: flex;
-   font-size: 1.6rem;
-   gap: 1rem;
-   min-height: max(4.4rem, 44px);
-   padding: .6rem 1.2rem;
- ... (68 more removed lines; see GitHub link above)
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   font: inherit;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   padding: 0;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit
```

#### 13. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L241-L244` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L489) · [Before (L241-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L241-L244)

```diff
- 
-   .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseBuy>.GoldButton,
-   .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseRetry,
-   .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseWait {
+   .CodeSnippet .CodeSnippetCopy {
```

#### 14. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L251-L261` → after: `L496-L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L496-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L496-L503) · [Before (L251-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L251-L261)

```diff
- .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseBuy {
-   display: flex;
-   flex-direction: column;
-   position: relative
- }
- 
- .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseBuy .CreatorPurchaseBuyBar {
-   background: rgba(23, 29, 51, .6);
-   display: none;
-   inset: 0;
-   pointer-events: none;
+ .CodeSnippet .CodeSnippetCopy {
+   align-items: center;
+   color: #d2d2d2;
+   cursor: pointer;
+   display: flex;
+   font-size: max(1.3rem, 14px);
+   height: 2.8rem;
+   justify-content: center;
```

#### 15. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L263-L296` → after: `L505-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L505-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L505-L527) · [Before (L263-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L263-L296)

```diff
-   transform-origin: right center;
-   z-index: 2
- }
- 
- .PremiumCurrencyPurchase.CreatorPurchase .CreatorPurchaseBuy.CreatorPurchaseBuyFilling .CreatorPurchaseBuyBar {
-   animation: CreatorPurchaseBuyFill linear both;
-   display: block
- }
- 
- @keyframes CreatorPurchaseBuyFill {
-   0% {
-     transform: scaleX(1)
-   }
- 
-   to {
-     transform: scaleX(0)
- ... (18 more removed lines; see GitHub link above)
+   right: 0;
+   top: 0;
+   width: 2.8rem
+ }
+ 
+ @media(hover:hover) {
+   .CodeSnippet .CodeSnippetCopy:hover {
+     color: #fff
+   }
+ }
+ 
+ .CodeSnippet .CodeSnippetCopy.pad-focused {
+   color: #fff
+ }
+ 
+ @media(hover:none) {
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L398-L405` → after: `L629-L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L629-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L629-L636) · [Before (L398-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L398-L405)

```diff
- .GenericPopup.CreatorPurchaseSuccessScreen .MiddleScreenPopupBackground.ShowBackground {
-   background-color: rgba(23, 29, 51, .6)
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreatorPurchaseSuccessPopup {
-   box-sizing: border-box;
-   max-height: 100%;
-   overflow: hidden auto
+ .StudioMonetise .StudioMonetiseSales .StudioMonetiseSalesStats {
+   grid-gap: .6rem;
+   display: grid;
+   gap: .6rem;
+   grid-template-columns: repeat(auto-fit, minmax(min(100%, max(12rem, 150px)), 1fr));
+   list-style: none;
+   margin: 0;
+   padding: 0
```

#### 17. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L409-L417` → after: `L640-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L640-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L640-L649) · [Before (L409-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L409-L417)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreatorPurchaseSuccessPopup {
-     box-sizing: border-box;
-     max-width: none;
-     width: calc(100vw - 2rem)
-   }
- }
- 
- .CreatorPurchaseSuccess {
-   align-items: center;
+   .StudioMonetise .StudioMonetiseSales .StudioMonetiseSalesStats {
+     grid-template-columns: 1fr 1fr
+   }
+ 
+   .StudioMonetise .StudioMonetiseSales .StudioMonetiseSalesStats .StudioMonetiseSalesStat.StudioMonetiseSalesStatLead {
+     grid-column: span 2
+   }
+ }
+ 
+ .StudioMonetise .StudioMonetiseSales .StudioMonetiseSalesStats .StudioMonetiseSalesStat {
```

#### 18. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L420-L436` → after: `L652-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L652-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L652-L670) · [Before (L420-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L420-L436)

```diff
-   gap: max(1rem, 8px);
-   max-width: 100%;
-   width: 35rem
- }
- 
- .CreatorPurchaseSuccess .CreatorPurchaseHeader {
-   animation: creatorPurchaseSuccessStamp .4s cubic-bezier(.2, .9, .3, 1) .15s both;
-   justify-content: center;
-   padding-inline: 1rem;
-   z-index: 1
- }
- 
- .CreatorPurchaseSuccess .CreatorPurchaseHeader .CreatorPurchaseTestBadge {
-   background-color: #4c3706;
-   color: #ffd572;
-   flex-shrink: 0;
- ... (1 more removed lines; see GitHub link above)
+   gap: .35rem;
+   padding: .7rem .9rem
+ }
+ 
+ .StudioMonetise .StudioMonetiseSales .StudioMonetiseSalesStats .StudioMonetiseSalesStat .StudioMonetiseSalesStatLabel {
+   align-items: center;
+   color: #d2d2d2;
+   display: flex;
+   font-size: max(1rem, 11px);
+   gap: .45rem
+ }
+ 
+ .StudioMonetise .StudioMonetiseSales .StudioMonetiseSalesStats .StudioMonetiseSalesStat .StudioMonetiseSalesStatLabel .svg-inline--fa {
+   color: #ffb914
+ }
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L438-L566` → after: `L672-L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L672-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L672-L689) · [Before (L438-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L438-L566)

```diff
-   padding: .15rem .6rem
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .CreatorPurchaseSuccess .CreatorPurchaseHeader .CreatorPurchaseTestBadge {
-     font-size: 1.1rem
-   }
- }
- 
- .CreatorPurchaseSuccess .CreatorPurchaseSuccessBody {
-   align-items: center;
-   align-self: stretch;
-   display: flex;
-   flex-direction: column;
-   gap: max(1rem, 8px);
-   padding-inline: 1.5rem
- ... (113 more removed lines; see GitHub link above)
+   margin-top: auto
+ }
+ 
+ .StudioMonetise .StudioMonetiseSales .StudioMonetiseSalesNote {
+   color: #adadad;
+   font-size: max(1rem, 11px);
+   margin: 0
+ }
+ 
+ .StudioLeaderboardEarnings {
+   white-space: nowrap
+ }
+ 
+ .StudioLeaderboardEarnings .StudioLeaderboardEarningsTotal {
+   font-weight: 800
+ }
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/css/173.css` (Changed code · before: `L568-L712` → after: `L691-L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78R691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d2a62c5500373729255760ca3bfbe90225e769762c700807b805c1cdc95cf78) · [After (L691-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/173.css#L691-L700) · [Before (L568-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/173.css#L568-L712)

```diff
-   display: -webkit-box;
-   font-size: max(1.5rem, 11px);
-   overflow-wrap: break-word;
-   overflow-x: hidden;
-   overflow-y: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   white-space: normal
- }
- 
- .CreatorPurchaseSuccess .CreatorPurchaseSuccessDescription,
- .CreatorPurchaseSuccess .CreatorPurchaseSuccessOk {
-   animation: creatorPurchaseSuccessRise .35s cubic-bezier(.2, .9, .3, 1) calc(var(--okDelay) - .35s) both
- }
- 
- .CreatorPurchaseSuccess .CreatorPurchaseSuccessOk .GoldButton {
- ... (129 more removed lines; see GitHub link above)
+   display: flex;
+   font-size: max(.75rem, 10px);
+   gap: .6rem
+ }
+ 
+ .StudioLeaderboardEarnings .StudioLeaderboardEarningsParts .StudioLeaderboardEarningsPart {
+   align-items: center;
+   display: flex;
+   gap: .2rem
+ }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/179.css` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/css/179.css` (98 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207)

#### 1. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L1-L6` → after: `L1-L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L1-L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L1-L4) · [Before (L1-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L1-L6)

```diff
- .PlayerProfile .PlayerProfileContent {
-   align-items: center;
-   display: flex;
-   gap: 2rem;
-   justify-content: center
- }
+ @keyframes rainbowShimmer {
+   0% {
+     transform: translateX(0)
+   }
```

#### 2. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L8-L11` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L6-L8) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L8-L11)

```diff
- .PlayerProfile .PlayerProfileLeft {
-   align-items: center;
-   display: flex;
-   flex-direction: column
+   to {
+     transform: translateX(88.88889%)
+   }
```

#### 3. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L14-L17` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L11-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L11-L14) · [Before (L14-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L14-L17)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileName {
-   font-size: 2rem;
-   text-align: center;
-   word-break: break-word
+ @keyframes rainbowShimmerPosition {
+   to {
+     background-position: -200% 0
+   }
```

#### 4. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L20-L34` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L17-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L17-L20) · [Before (L20-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L20-L34)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName {
-   align-items: center;
-   background: none;
-   border: none;
-   color: inherit;
-   cursor: pointer;
-   display: inline-flex;
-   font: inherit;
-   font-size: 2rem;
-   gap: .4em;
-   justify-content: center;
-   max-width: 100%;
-   padding: .1em .3em;
-   position: relative
- }
+ @keyframes fadeIn {
+   0% {
+     opacity: 0
+   }
```

#### 5. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L36-L40` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L22-L23) · [Before (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L36-L40)

```diff
- @media(pointer:coarse) {
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
+   to {
+     opacity: 1
```

#### 6. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L44-L48` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L27-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L27-L31) · [Before (L44-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L44-L48)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName .PlayerProfileOwnNamePen {
-   color: #d2d2d2;
-   flex-shrink: 0;
-   font-size: .55em
- }
+ @keyframes fadeInScaleUp {
+   0% {
+     opacity: 0;
+     transform: scale(.6)
+   }
```

#### 7. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L50-L52` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L33-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L33-L35) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L50-L52)

```diff
- @media(hover:hover) {
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName:hover {
-     background-color: rgba(57, 73, 128, .4)
+   50% {
+     opacity: 1;
+     transform: scale(1.1)
```

#### 8. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L55-L56` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L38-L40) · [Before (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L55-L56)

```diff
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName:hover .PlayerProfileOwnNamePen {
-     color: #ffb914
+   to {
+     opacity: 1;
+     transform: scale(1)
```

#### 9. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L60-L62` → after: `L44-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L44-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L44-L48) · [Before (L60-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L60-L62)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName.pad-focused {
-   background-color: rgba(57, 73, 128, .4)
- }
+ @keyframes fadeInScaleUpNoOversize {
+   0% {
+     opacity: 0;
+     transform: scale(.8)
+   }
```

#### 10. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L64-L65` → after: `L50-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L50-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L50-L53) · [Before (L64-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L64-L65)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName.pad-focused .PlayerProfileOwnNamePen {
-   color: #ffb914
+   to {
+     opacity: 1;
+     transform: scale(1)
+   }
```

#### 11. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L68-L70` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L56-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L56-L58) · [Before (L68-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L68-L70)

```diff
- @media(hover:none) {
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName:active {
-     background-color: rgba(57, 73, 128, .4)
+ @keyframes shake {
+   0% {
+     rotate: 3deg
```

#### 12. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L73-L74` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L61-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L61-L62) · [Before (L73-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L73-L74)

```diff
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName:active .PlayerProfileOwnNamePen {
-     color: #ffb914
+   5% {
+     rotate: -2deg
```

#### 13. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L83-L92` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L65-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L65-L67) · [Before (L83-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L83-L92)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor {
-   align-items: stretch;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   max-width: 44rem;
-   min-width: min(100%, 20rem);
-   width: 100%
- }
+   10% {
+     rotate: 2deg
+   }
```

#### 14. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L94-L98` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L69-L71) · [Before (L94-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L94-L98)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem 1rem
- }
+   15% {
+     rotate: -3deg
+   }
```

#### 15. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L100-L103` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L73-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L73-L75) · [Before (L100-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L100-L103)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterAccNameInputRow {
-   display: flex;
-   flex: 1000 1 18rem;
-   min-width: 0
+   20% {
+     rotate: 0deg
+   }
```

#### 16. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L106-L109` → after: `L78-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L78-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L78-L81) · [Before (L106-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L106-L109)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper input {
-   border-bottom-right-radius: 0;
-   border-top-right-radius: 0
- }
+ @keyframes loadingShimmer {
+   0% {
+     transform: translateX(-66.6666666667%)
+   }
```

#### 17. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L111-L118` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L83-L85) · [Before (L111-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L111-L118)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseRandomNameButton {
-   align-items: center;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 2rem;
-   justify-content: center
+   to {
+     transform: none
+   }
```

#### 18. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L121-L128` → after: `L88-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L88-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L88-L92) · [Before (L121-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L121-L128)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterName {
-   background-color: #394980;
-   box-sizing: border-box;
-   flex-grow: 1;
-   font-size: 2rem;
-   min-width: 0;
-   padding: .5rem
- }
+ @keyframes topRightStackIn {
+   0% {
+     opacity: 0;
+     transform: translateX(1.5rem)
+   }
```

#### 19. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L130-L132` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L94-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L94-L96) · [Before (L130-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L130-L132)

```diff
- @media(orientation:portrait)and (max-width:450px) {
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterName {
-     font-size: 1.5rem
+   to {
+     opacity: 1;
+     transform: translateX(0)
```

#### 20. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L136` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L100) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L136)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterName.NoInput {
+ .MetaInventoryItemArt {
```

#### 21. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L138` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L102) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L138)

```diff
-   background-color: rgba(0, 0, 0, .15);
+   background-color: #2e3a66;
```

#### 22. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L140` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L104-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L104-L109) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L140)

```diff
-   justify-content: center
+   flex-shrink: 0;
+   font-size: 2.6rem;
+   height: 4.5rem;
+   justify-content: center;
+   position: relative;
+   width: 4.5rem
```

#### 23. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L143-L145` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L112-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L112-L115) · [Before (L143-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L143-L145)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterName::placeholder {
-   color: #d2d2d2;
-   opacity: 1
+ .MetaInventoryItemArt .MetaInventoryItemArtPicture {
+   height: 85%;
+   object-fit: contain;
+   width: 85%
```

#### 24. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L148` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L118) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L148)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseNameButton {
+ .MetaInventoryItemArt .SeasonPassRewardIcon {
```

#### 25. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L151-L164` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L121-L123) · [Before (L151-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L151-L164)

```diff
-   flex: 1 0 10rem;
-   font-size: 1.5rem;
-   justify-content: center
- }
- 
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .ChooseAccNameError {
-   color: #f39898;
-   font-size: 1rem;
-   padding: .5rem;
-   text-shadow: 1px 1px 3px #000
- }
- 
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper {
-   gap: .5rem
+   height: 100%;
+   justify-content: center;
+   width: 100%
```

#### 26. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L167-L168` → after: `L126-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L126-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L126-L134) · [Before (L167-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L167-L168)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterAccNameInputRow {
-   flex-basis: auto
+ .MetaInventoryItemArt .MetaInventoryItemCount {
+   background-color: #2e3a66;
+   border: 1px solid #101010;
+   bottom: -.4rem;
+   font-size: .95rem;
+   line-height: 1.4;
+   padding: 0 .3rem;
+   position: absolute;
+   right: -.4rem
```

#### 27. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L171-L173` → after: `L137-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L137-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L137-L147) · [Before (L171-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L171-L173)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterName {
-   font-size: 1.5rem;
-   width: calc(14.5em + 1.4rem)
+ .MetaInventoryPage {
+   animation-duration: .3s;
+   animation-duration: .2s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   isolation: isolate;
+   min-height: 100%
```

#### 28. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L176-L183` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L150-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L150-L156) · [Before (L176-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L176-L183)

```diff
- @media(pointer:coarse) {
- 
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseNameButton,
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseRandomNameButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .MetaInventoryPage .MetaInventoryPageBackground {
+   background-color: #1d2540;
+   inset: 0;
+   overflow: hidden;
+   pointer-events: none;
+   position: absolute;
+   z-index: -1
```

#### 29. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L186-L187` → after: `L159-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L159-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L159-L169) · [Before (L186-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L186-L187)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseNameButton {
-   flex-basis: auto
+ .MetaInventoryPage .MetaInventoryPageBackground .MetaInventoryPageBackgroundTexture {
+   -ms-interpolation-mode: nearest-neighbor;
+   background-position: 50%;
+   background-size: 8rem;
+   filter: brightness(.6);
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+   image-rendering: pixelated;
+   image-rendering: optimize-contrast;
+   inset: 0;
+   position: absolute
```

#### 30. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L190-L192` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L172-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L172-L175) · [Before (L190-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L190-L192)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .ChooseAccNameError {
-   contain: inline-size;
-   text-align: center
+ .MetaInventoryPage .MetaInventoryPageHeader {
+   align-items: center;
+   display: flex;
+   padding: .6rem .75rem
```

#### 31. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L195-L196` → after: `L178-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L178-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L178-L181) · [Before (L195-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L195-L196)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .PlayerProfileNameEditorCancel {
-   align-self: center
+ .MetaInventoryPage .MetaInventoryPageHeader .BackButton {
+   font-size: 1.5rem;
+   padding-left: .3rem;
+   position: relative
```

#### 32. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L200-L203` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L185-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L185-L188) · [Before (L200-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L200-L203)

```diff
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .PlayerProfileNameEditorCancel {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
+   .MetaInventoryPage .MetaInventoryPageHeader .BackButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
```

#### 33. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L207-L213` → after: `L192-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L192-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L192-L198) · [Before (L207-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L207-L213)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileModel {
-   aspect-ratio: 2/3;
-   flex-grow: 1;
-   font-size: 3rem;
-   height: 35rem;
-   overflow: hidden;
-   position: relative
+ .MetaInventoryPage .MetaInventoryPageBody {
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   gap: 1.5rem;
+   padding: 0 1.5rem 2rem;
+   width: 100%
```

#### 34. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L217-L218` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L202-L203) · [Before (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L217-L218)

```diff
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileModel {
-     height: 31.5rem
+   .MetaInventoryPage .MetaInventoryPageBody {
+     padding: 0 .75rem 1.5rem
```

#### 35. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L222-L226` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L207) · [Before (L222-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L222-L226)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileModel:empty {
-   display: none
- }
- 
- .PlayerProfile .PlayerProfileLeft .PlayerProfileModel .CharCustomisationPreview {
+ .MetaInventoryPage .MetaInventoryPageBody .MetaInventoryPageTitle {
```

#### 36. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L229-L231` → after: `L210-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L210-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L210-L213) · [Before (L229-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L229-L231)

```diff
-   height: 100%;
-   justify-content: center;
-   width: 100%
+   font-size: 2rem;
+   font-weight: inherit;
+   gap: .6rem;
+   margin: 0
```

#### 37. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L234` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L216) · [Before (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L234)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileCustomise {
+ .MetaInventoryPage .MetaInventoryPageMessage {
```

#### 38. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L254-L266` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L220) · [Before (L254-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L254-L266)

```diff
-   gap: 2rem;
-   min-width: 0
- }
- 
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats {
-   display: flex;
-   flex-wrap: wrap;
-   gap: 1rem
- }
- 
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat {
-   align-items: center;
-   display: flex;
+   font-size: 2rem;
```

#### 39. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L268-L270` → after: `L222-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L222-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L222-L224) · [Before (L268-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L268-L270)

```diff
-   padding: .75rem 1rem;
-   width: -moz-fit-content;
-   width: fit-content
+   justify-content: center;
+   min-height: 50vh;
+   text-align: center
```

#### 40. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L273-L274` → after: `L227-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L227-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L227-L229) · [Before (L273-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L273-L274)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat.PlayerProfileStat--indigo {
-   --boxBackground: #463bd9
+ .MetaInventoryPage .MetaInventoryPageMessage .svg-inline--fa {
+   color: #ffb914;
+   font-size: 3rem
```

#### 41. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L277-L278` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L232-L234) · [Before (L277-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L277-L278)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat.PlayerProfileStat--teal {
-   --boxBackground: #0ec28c
+ .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageEmptyIcon {
+   height: 6rem;
+   width: 6rem
```

#### 42. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L281-L282` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L237-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L237-L238) · [Before (L281-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L281-L282)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat.PlayerProfileStat--pink {
-   --boxBackground: #c26e92
+ .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageMessageText {
+   font-size: 1.25rem
```

#### 43. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L285-L286` → after: `L241-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L241-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L241-L244) · [Before (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L285-L286)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat.PlayerProfileStat--orange {
-   --boxBackground: #cc7522
+ .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageMessageNote {
+   color: #d2d2d2;
+   font-size: 1.1rem;
+   max-width: 30rem
```

#### 44. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L289-L292` → after: `L247-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L247-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L247-L250) · [Before (L289-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L289-L292)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat .PlayerProfileStatIcon {
-   color: #ffb914;
-   flex-shrink: 0;
-   font-size: 1.25rem
+ .MetaInventoryPage .MetaInventorySections {
+   display: flex;
+   flex-direction: column;
+   gap: 1.5rem
```

#### 45. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L295` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L253) · [Before (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L295)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat .PlayerProfileStatText {
+ .MetaInventoryPage .MetaInventorySection {
```

#### 46. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L298` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L256) · [Before (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L298)

```diff
-   min-width: 0
+   gap: .75rem
```

#### 47. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L301-L312` → after: `L259-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L259-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L259-L262) · [Before (L301-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L301-L312)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat .PlayerProfileStatText .PlayerProfileStatLabel {
-   font-size: .8rem;
-   opacity: .8
- }
- 
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat .PlayerProfileStatText .PlayerProfileStatValue {
-   font-size: 1.1rem;
-   font-weight: 700;
-   word-break: break-word
- }
- 
- .PlayerProfile .PlayerProfileRight .PlayerProfileSectionTitle {
+ .MetaInventoryPage .MetaInventorySection .MetaInventorySectionTitle {
+   align-items: baseline;
+   display: flex;
+   flex-wrap: wrap;
```

#### 48. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L317-L324` → after: `L268-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L268-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L268-L270) · [Before (L317-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L317-L324)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileGames {
-   display: flex;
-   flex-direction: column;
-   gap: 1rem
- }
- 
- .PlayerProfile .PlayerProfileRight .PlayerProfileGames .PlayerProfileNoGames {
-   opacity: .7
+ .MetaInventoryPage .MetaInventorySection .MetaInventorySectionTitle .MetaInventorySectionNote {
+   color: #1dd06d;
+   font-size: 1rem
```

#### 49. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L327` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L273-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L273-L274) · [Before (L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L327)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileGames .PlayerProfileGamesGrid {
+ .MetaInventoryPage .MetaInventorySection .MetaInventoryGrid {
+   grid-gap: 1rem;
```

#### 50. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L329-L331` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L276-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L276-L277) · [Before (L329-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L329-L331)

```diff
-   grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
-   max-height: 20rem;
-   overflow-y: auto
+   gap: 1rem;
+   grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr))
```

#### 51. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L334-L335` → after: `L280-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L280-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L280-L286) · [Before (L334-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L334-L335)

```diff
- .PlayerProfile:not(.PlayerProfilePortrait) .PlayerProfileContentTopAligned {
-   align-items: flex-start
+ .MetaInventoryItem {
+   align-items: center;
+   background-color: #394980;
+   border: 2px solid #101010;
+   display: flex;
+   gap: 1.2rem;
+   padding: 1rem
```

#### 52. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L338-L340` → after: `L289-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L289-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L289-L292) · [Before (L338-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L338-L340)

```diff
- .PlayerProfile:not(.PlayerProfilePortrait) .PlayerProfileLeft:has(.PlayerProfileNameEditor) {
-   flex-shrink: 0;
-   max-width: max(60%, 23.5rem)
+ @media(orientation:portrait)and (max-width:600px) {
+   .MetaInventoryItem {
+     flex-wrap: wrap
+   }
```

#### 53. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L343-L344` → after: `L295-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L295-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L295-L297) · [Before (L343-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L343-L344)

```diff
- .PlayerProfile:not(.PlayerProfilePortrait) .PlayerProfileLeft .PlayerProfileModel.PlayerProfileModelWide {
-   overflow: visible
+ .MetaInventoryItem {
+   cursor: pointer;
+   position: relative
```

#### 54. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L347-L350` → after: `L300-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L300-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L300-L305) · [Before (L347-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L347-L350)

```diff
- .PlayerProfile:not(.PlayerProfilePortrait) .PlayerProfileLeft .PlayerProfileModel.PlayerProfileModelWide .CharCustomisationPreview {
-   clip-path: inset(0 0 0 2rem);
-   height: auto;
-   inset: 0 -2rem;
+ .MetaInventoryItem .MetaInventoryItemNew {
+   background: linear-gradient(125deg, #14924c, #1dd06d);
+   font-size: .95rem;
+   font-weight: 700;
+   left: -.6rem;
+   padding: .05rem .5rem;
```

#### 55. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L352-L365` → after: `L307-L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L307-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L307-L309) · [Before (L352-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L352-L365)

```diff
-   width: auto
- }
- 
- .PlayerProfile.PlayerProfilePortrait .PlayerProfileContent {
-   flex-direction: column
- }
- 
- .PlayerProfile.PlayerProfilePortrait .PlayerProfileLeft {
-   max-width: 100%
- }
- 
- .PlayerProfile.PlayerProfilePortrait .PlayerProfileLeft .PlayerProfileModel.PlayerProfileModelWide {
-   aspect-ratio: 1.2;
-   max-width: 100%
+   top: -.6rem;
+   white-space: nowrap;
+   z-index: 1
```

#### 56. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L368-L370` → after: `L312-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L312-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L312-L318) · [Before (L368-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L368-L370)

```diff
- .PlayerProfile.PlayerProfilePortrait .PlayerProfileRight {
-   align-self: stretch;
-   max-width: 100%
+ .MetaInventoryItem .MetaInventoryItemText {
+   display: flex;
+   flex: 1 1 8rem;
+   flex-direction: column;
+   gap: .2rem;
+   min-width: 0;
+   overflow-wrap: anywhere
```

#### 57. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L373-L375` → after: `L321-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L321-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L321-L322) · [Before (L373-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L373-L375)

```diff
- .PlayerProfile.PlayerProfilePortrait .PlayerProfileRight .PlayerProfileGames .PlayerProfileGamesGrid {
-   max-height: -moz-fit-content;
-   max-height: fit-content
+ .MetaInventoryItem .MetaInventoryItemText .MetaInventoryItemTitle {
+   font-size: 1.4rem
```

#### 58. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L378-L381` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L325) · [Before (L378-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L378-L381)

```diff
- .PlayerProfileLogin.PlayerProfileLoginProminent {
-   --boxEdgeColour: #ffb914;
-   --boxRimColour: #ffb914;
-   box-sizing: border-box;
+ .MetaInventoryItem .MetaInventoryItemActionSlot {
```

#### 59. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L383-L387` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L327) · [Before (L383-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L383-L387)

```diff
-   flex-direction: column;
-   gap: .75rem;
-   max-width: 50rem;
-   padding: 1rem 1.25rem 1.25rem;
-   width: 100%
+   flex-shrink: 0
```

#### 60. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L390-L395` → after: `L330-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L330-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L330-L333) · [Before (L390-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L390-L395)

```diff
- .PlayerProfileLogin.PlayerProfileLoginProminent .PlayerProfileLoginHeadline {
-   align-items: center;
-   display: flex;
-   font-size: 1.5rem;
-   font-weight: 800;
-   gap: .6rem
+ @media(orientation:portrait)and (max-width:600px) {
+   .MetaInventoryItem .MetaInventoryItemActionSlot {
+     margin-left: auto
+   }
```

#### 61. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L398-L400` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L336-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L336-L337) · [Before (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L398-L400)

```diff
- .PlayerProfileLogin.PlayerProfileLoginProminent .PlayerProfileLoginHeadline .PlayerProfileLoginHeadlineIcon {
-   color: #ffd572;
-   flex-shrink: 0
+ .MetaInventoryItem .MetaInventoryItemAction {
+   font-size: 1.2rem
```

#### 62. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L403` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L340) · [Before (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L403)

```diff
- .PlayerProfileLogin.PlayerProfileLoginProminent .PlayerProfileLoginBody {
+ .MetaInventoryItemDetail {
```

#### 63. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L405` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L342) · [Before (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L405)

```diff
-   font-size: 1rem
+   font-size: 1.1rem
```

#### 64. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L408` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L345) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L408)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet {
+ .MetaInventoryProfileRow {
```

#### 65. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L412-L413` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L349) · [Before (L412-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L412-L413)

```diff
-   max-width: 50rem;
-   width: 100%
+   max-width: 50rem
```

#### 66. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L416-L421` → after: `L352-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L352-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L352-L357) · [Before (L416-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L416-L421)

```diff
- @media(pointer:coarse) {
-   .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .MetaInventoryProfileRow .MetaInventoryProfileRowTitle {
+   align-items: center;
+   display: flex;
+   font-size: 1.25rem;
+   gap: .5rem;
+   margin: 0
```

#### 67. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L424` → after: `L360-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L360-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L360-L375) · [Before (L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L424)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow {
+ .MetaInventoryProfileRow .MetaInventoryProfileRowLink {
+   --boxEdgeWidth: 1px;
+   --boxRimWidth: 0.15rem;
+   --boxStripDepth: calc(0.25rem - 1px);
+   --boxLift: 0.15rem;
+   --boxSink: min(0.15rem, var(--boxStripDepth));
+   --boxEdgeColour: #101010;
+   --boxRimColour: hsla(0, 0%, 96%, .12);
+   --boxStripColour: #1d2540;
+   --boxOffset: 0px;
+   --boxStripOffset: initial;
+   --boxArt: none;
+   --boxArtOrigin: padding-box;
+   --boxArtPosition: 0 0;
+   --boxArtSize: auto;
+   --boxArtRepeat: repeat;
```

#### 68. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L426-L427` → after: `L377-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L377-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L377-L386) · [Before (L426-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L426-L427)

```diff
-   box-sizing: border-box;
-   cursor: pointer;
+   background-color: rgba(23, 29, 51, .92);
+   background-image: linear-gradient(var(--boxStripColour), var(--boxStripColour)), linear-gradient(var(--boxEdgeColour), var(--boxEdgeColour)), linear-gradient(var(--boxEdgeColour), var(--boxEdgeColour)), linear-gradient(var(--boxEdgeColour), var(--boxEdgeColour)), linear-gradien … [truncated]
+   background-origin: padding-box, padding-box, padding-box, padding-box, padding-box, var(--boxArtOrigin);
+   background-position: left 0 bottom calc(var(--boxStripOffset, var(--boxOffset)) - var(--boxStripDepth)), left calc(var(--boxEdgeWidth)*-1) top calc(var(--boxEdgeWidth)*-1), left calc(var(--boxEdgeWidth)*-1) top calc(var(--boxEdgeWidth)*-1), right calc(var(--boxEdgeWidth)*-1) to … [truncated]
+   background-repeat: no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, var(--boxArtRepeat);
+   background-size: 100% calc(var(--boxStripDepth) - var(--boxStripOffset, var(--boxOffset))), calc(100% + var(--boxEdgeWidth)*2) var(--boxEdgeWidth), var(--boxEdgeWidth) calc(100% + var(--boxEdgeWidth)*2 + var(--boxStripDepth)), var(--boxEdgeWidth) calc(100% + var(--boxEdgeWidth) … [truncated]
+   border: var(--boxEdgeWidth) solid transparent;
+   border-bottom-width: calc(var(--boxStripDepth) + var(--boxEdgeWidth));
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour);
+   color: #fff;
```

#### 69. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L429-L434` → after: `L388-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L388-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L388-L391) · [Before (L429-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L429-L434)

```diff
-   gap: .85rem;
-   max-width: 50rem;
-   min-height: 3.9rem;
-   padding: 0 .85rem;
-   text-align: left;
-   width: 100%
+   gap: 1rem;
+   padding: .6rem 1rem .6rem .6rem;
+   text-decoration: none;
+   transition: transform .1s
```

#### 70. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L438-L439` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L395-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L395-L396) · [Before (L438-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L438-L439)

```diff
-   .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow:hover {
-     --boxBackground: #394980
+   .MetaInventoryProfileRow .MetaInventoryProfileRowLink:hover {
+     transform: scale(1.02)
```

#### 71. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L443-L444` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L400-L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L400-L401) · [Before (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L443-L444)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow.pad-focused {
-   --boxBackground: #394980
+ .MetaInventoryProfileRow .MetaInventoryProfileRowLink.pad-focused {
+   transform: scale(1.02)
```

#### 72. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L448-L449` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L405-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L405-L406) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L448-L449)

```diff
-   .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow:active {
-     --boxBackground: #394980
+   .MetaInventoryProfileRow .MetaInventoryProfileRowLink:active {
+     transform: scale(1.02)
```

#### 73. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L453-L466` → after: `L410-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L410-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L410-L412) · [Before (L453-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L453-L466)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: -2px
- }
- 
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowIcon {
-   align-items: center;
-   color: #ffb914;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.2rem;
-   height: 2.5rem;
-   justify-content: center;
-   width: 2.5rem
+ .MetaInventoryProfileRow .MetaInventoryProfileRowLink[data-pressing] {
+   transform: scale(.98);
+   transition: none
```

#### 74. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L469` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L415-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L415-L416) · [Before (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L469)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowText {
+ .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowItems {
+   box-sizing: content-box;
```

#### 75. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L472` → after: `L419-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L419-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L419-L421) · [Before (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L472)

```diff
-   flex-direction: column;
+   flex-wrap: wrap;
+   gap: .75rem;
+   height: 3.5rem;
```

#### 76. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L474` → after: `L423-L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L423-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L423-L424) · [Before (L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L474)

```diff
-   padding: .7rem 0
+   overflow: hidden;
+   padding: 0 .4rem .4rem 0
```

#### 77. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L477-L479` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L427-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L427-L430) · [Before (L477-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L477-L479)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowText .PlayerProfileLoginRowSubtitle {
-   color: #d2d2d2;
-   font-size: .85rem
+ .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowItems .MetaInventoryItemArt {
+   font-size: 2rem;
+   height: 3.5rem;
+   width: 3.5rem
```

#### 78. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L482-L483` → after: `L433-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L433-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L433-L435) · [Before (L482-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L482-L483)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowArrow {
-   color: #d2d2d2;
+ .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowMore {
+   align-items: center;
+   display: flex;
```

#### 79. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L485` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L437-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L437-L438) · [Before (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L485)

```diff
-   transition: transform .15s
+   font-size: 1.1rem;
+   gap: .5rem
```

#### 80. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L488-L489` → after: `L441-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L441-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L441-L446) · [Before (L488-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L488-L489)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow[aria-expanded=true] .PlayerProfileLoginRowArrow {
-   transform: rotate(180deg)
+ .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowMore .MetaInventoryProfileRowNew {
+   background: linear-gradient(125deg, #14924c, #1dd06d);
+   font-size: .95rem;
+   font-weight: 700;
+   padding: .05rem .5rem;
+   white-space: nowrap
```

#### 81. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L492` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L449) · [Before (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L492)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginOptions {
+ .MetaInventoryGiftPopup {
```

#### 82. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L496` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L454-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L454-L455) · [Before (L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L496)

```diff
-   padding: 0 .25rem
+   min-width: min(80vw, 26rem);
+   white-space: normal
```

#### 83. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L499` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L458) · [Before (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L499)

```diff
- .PlayerProfileLogin .PlayerProfileLoginSignOut {
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupHead {
```

#### 84. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L503-L505` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L461-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L461-L462) · [Before (L503-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L503-L505)

```diff
-   font-size: 1.1rem;
-   gap: .5rem;
-   justify-content: center
+   gap: 1rem;
+   padding-right: 3rem
```

#### 85. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L508-L513` → after: `L465-L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L465-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L465-L467) · [Before (L508-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L508-L513)

```diff
- @media(pointer:coarse) {
-   .PlayerProfileLogin .PlayerProfileLoginSignOut {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupHead .PromptGenericPopupTitle {
+   font-size: 1.5rem;
+   padding-bottom: .2rem
```

#### 86. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L516` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L470) · [Before (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L516)

```diff
- .MetaInventoryItemArt {
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupName {
```

#### 87. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L520-L525` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L473) · [Before (L520-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L520-L525)

```diff
-   flex-shrink: 0;
-   font-size: 2.6rem;
-   height: 4.5rem;
-   justify-content: center;
-   position: relative;
-   width: 4.5rem
+   gap: .5rem
```

#### 88. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L528-L531` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L476-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L476-L478) · [Before (L528-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L528-L531)

```diff
- .MetaInventoryItemArt .MetaInventoryItemArtPicture {
-   height: 85%;
-   object-fit: contain;
-   width: 85%
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupName .MetaInventoryGiftPopupInput {
+   flex: 1 1;
+   min-width: 0
```

#### 89. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L534-L539` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L481-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L481-L482) · [Before (L534-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L534-L539)

```diff
- .MetaInventoryItemArt .SeasonPassRewardIcon {
-   align-items: center;
-   display: flex;
-   height: 100%;
-   justify-content: center;
-   width: 100%
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupName.MetaInventoryGiftPopupNamePicker {
+   align-items: flex-start
```

#### 90. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L542-L550` → after: `L485-L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L485-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L485-L487) · [Before (L542-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L542-L550)

```diff
- .MetaInventoryItemArt .MetaInventoryItemCount {
-   background-color: #2e3a66;
-   border: 1px solid #101010;
-   bottom: -.4rem;
-   font-size: .95rem;
-   line-height: 1.4;
-   padding: 0 .3rem;
-   position: absolute;
-   right: -.4rem
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupName .MetaInventoryGiftPopupPicker {
+   flex: 1 1;
+   min-width: 0
```

#### 91. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L553-L563` → after: `L490-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L490-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L490-L492) · [Before (L553-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L553-L563)

```diff
- .MetaInventoryPage {
-   animation-duration: .3s;
-   animation-duration: .2s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: fadeIn;
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   isolation: isolate;
-   min-height: 100%
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupError {
+   color: #f39898;
+   font-size: 1.1rem
```

#### 92. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L566-L572` → after: `L495-L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L495-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L495-L503) · [Before (L566-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L566-L572)

```diff
- .MetaInventoryPage .MetaInventoryPageBackground {
-   background-color: #1d2540;
-   inset: 0;
-   overflow: hidden;
-   pointer-events: none;
-   position: absolute;
-   z-index: -1
+ .MetaInventoryOwnedTag {
+   align-items: center;
+   background: #2e80ee;
+   color: #fff;
+   display: inline-flex;
+   font-size: .75rem;
+   gap: .25rem;
+   padding: .05rem .35rem;
+   white-space: nowrap
```

#### 93. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L575-L2329` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L506-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L506-L507) · [Before (L575-L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L575-L2329)

```diff
- .MetaInventoryPage .MetaInventoryPageBackground .MetaInventoryPageBackgroundTexture {
-   -ms-interpolation-mode: nearest-neighbor;
-   background-position: 50%;
-   background-size: 8rem;
-   filter: brightness(.6);
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   inset: 0;
-   position: absolute
- }
- 
- .MetaInventoryPage .MetaInventoryPageHeader {
-   align-items: center;
-   display: flex;
- ... (1739 more removed lines; see GitHub link above)
+ .MetaInventoryAddedLine,
+ .MetaInventoryOwnedLine {
```

#### 94. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L2331-L2405` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L509) · [Before (L2331-L2405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L2331-L2405)

```diff
-   color: #ffb914;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.2rem;
-   height: 2.5rem;
-   justify-content: center;
-   width: 2.5rem
- }
- 
- .PlayerProfilePrivacyRow .PlayerProfilePrivacyRowText {
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   min-width: 0;
-   padding: .7rem 0
- }
- ... (59 more removed lines; see GitHub link above)
+   color: #82b3f5;
```

#### 95. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L2407` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L511) · [Before (L2407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L2407)

```diff
-   flex-direction: column;
+   font-size: .9rem;
```

#### 96. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L2411-L2416` → after: `L515-L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L515-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L515-L518) · [Before (L2411-L2416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L2411-L2416)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacySection .SegmentedToggle {
-   display: grid;
-   font-size: 1.25rem;
-   grid-auto-columns: minmax(0, 1fr);
-   grid-auto-flow: column;
-   min-width: 0
+ .MetaInventoryTutorialText {
+   align-items: flex-start;
+   display: flex;
+   gap: .5rem
```

#### 97. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L2419-L2422` → after: `L521-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L521-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L521-L523) · [Before (L2419-L2422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L2419-L2422)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacySection .SegmentedToggle .SegmentedToggleOption {
-   min-width: 0;
-   overflow-wrap: anywhere;
-   padding-inline: .4em
+ .MetaInventoryTutorialText .ItemsIcon {
+   height: 1.5rem;
+   width: 1.5rem
```

#### 98. `bundles/bloxd.io/chunks/css/179.css` (Changed code · before: `L2425-L2430` → after: `L526-L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0f82a78189a33af5945464b0e583d3218692cf8b9750fefaf0bf434f80c89207) · [After (L526-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/179.css#L526-L529) · [Before (L2425-L2430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/179.css#L2425-L2430)

```diff
- @media(max-width:480px) {
-   .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacySection.PlayerProfilePrivacySectionLongOptions .SegmentedToggle .SegmentedToggleOption {
-     font-size: 1rem;
-     min-height: 2.35rem;
-     padding-inline: .2em
-   }
+ .MetaInventoryTutorialIcon {
+   height: 4rem;
+   margin: 0 auto;
+   width: 4rem
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/180.css` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/css/180.css` (97 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101)

#### 1. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L1-L8` → after: `L1-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L1-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L1-L5) · [Before (L1-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L1-L8)

```diff
- @keyframes rainbowShimmer {
-   0% {
-     transform: translateX(0)
-   }
- 
-   to {
-     transform: translateX(88.88889%)
-   }
+ .PlayerProfile .PlayerProfileContent {
+   align-items: center;
+   display: flex;
+   gap: 2rem;
+   justify-content: center
```

#### 2. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L11-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L8-L11) · [Before (L11-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L11-L14)

```diff
- @keyframes rainbowShimmerPosition {
-   to {
-     background-position: -200% 0
-   }
+ .PlayerProfile .PlayerProfileLeft {
+   align-items: center;
+   display: flex;
+   flex-direction: column
```

#### 3. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L17-L24` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L14-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L14-L17) · [Before (L17-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L17-L24)

```diff
- @keyframes fadeIn {
-   0% {
-     opacity: 0
-   }
- 
-   to {
-     opacity: 1
-   }
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileName {
+   font-size: 2rem;
+   text-align: center;
+   word-break: break-word
```

#### 4. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L27-L31` → after: `L20-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L20-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L20-L34) · [Before (L27-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L27-L31)

```diff
- @keyframes fadeInScaleUp {
-   0% {
-     opacity: 0;
-     transform: scale(.6)
-   }
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName {
+   align-items: center;
+   background: none;
+   border: none;
+   color: inherit;
+   cursor: pointer;
+   display: inline-flex;
+   font: inherit;
+   font-size: 2rem;
+   gap: .4em;
+   justify-content: center;
+   max-width: 100%;
+   padding: .1em .3em;
+   position: relative
+ }
```

#### 5. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L33-L35` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L36-L40) · [Before (L33-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L33-L35)

```diff
-   50% {
-     opacity: 1;
-     transform: scale(1.1)
+ @media(pointer:coarse) {
+   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
```

#### 6. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L38-L41` → after: `L44-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L44-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L44-L47) · [Before (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L38-L41)

```diff
-   to {
-     opacity: 1;
-     transform: scale(1)
-   }
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName .PlayerProfileOwnNamePen {
+   color: #d2d2d2;
+   flex-shrink: 0;
+   font-size: .55em
```

#### 7. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L44-L47` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L50-L52) · [Before (L44-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L44-L47)

```diff
- @keyframes fadeInScaleUpNoOversize {
-   0% {
-     opacity: 0;
-     transform: scale(.8)
+ @media(hover:hover) {
+   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName:hover {
+     background-color: rgba(57, 73, 128, .4)
```

#### 8. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L50-L52` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L55-L56) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L50-L52)

```diff
-   to {
-     opacity: 1;
-     transform: scale(1)
+   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName:hover .PlayerProfileOwnNamePen {
+     color: #ffb914
```

#### 9. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L56-L59` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L60-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L60-L62) · [Before (L56-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L56-L59)

```diff
- @keyframes shake {
-   0% {
-     rotate: 3deg
-   }
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName.pad-focused {
+   background-color: rgba(57, 73, 128, .4)
+ }
```

#### 10. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L61-L63` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L64-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L64-L66) · [Before (L61-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L61-L63)

```diff
-   5% {
-     rotate: -2deg
-   }
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName.pad-focused .PlayerProfileOwnNamePen {
+   color: #ffb914
+ }
```

#### 11. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L65-L66` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L68-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L68-L70) · [Before (L65-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L65-L66)

```diff
-   10% {
-     rotate: 2deg
+ @media(hover:none) {
+   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName:active {
+     background-color: rgba(57, 73, 128, .4)
```

#### 12. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L69-L70` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L73-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L73-L74) · [Before (L69-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L69-L70)

```diff
-   15% {
-     rotate: -3deg
+   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName:active .PlayerProfileOwnNamePen {
+     color: #ffb914
```

#### 13. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L73-L75` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L78-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L78-L80) · [Before (L73-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L73-L75)

```diff
-   20% {
-     rotate: 0deg
-   }
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName:focus-visible {
+   outline: 2px solid #ffb914;
+   outline-offset: 2px
```

#### 14. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L78-L81` → after: `L83-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L83-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L83-L92) · [Before (L78-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L78-L81)

```diff
- @keyframes loadingShimmer {
-   0% {
-     transform: translateX(-66.6666666667%)
-   }
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor {
+   align-items: stretch;
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   max-width: 44rem;
+   min-width: min(100%, 20rem);
+   width: 100%
+ }
```

#### 15. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L83-L85` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L94-L97) · [Before (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L83-L85)

```diff
-   to {
-     transform: none
-   }
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem 1rem
```

#### 16. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L88-L92` → after: `L100-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L100-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L100-L104) · [Before (L88-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L88-L92)

```diff
- @keyframes topRightStackIn {
-   0% {
-     opacity: 0;
-     transform: translateX(1.5rem)
-   }
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterAccNameInputRow {
+   display: flex;
+   flex: 1000 1 18rem;
+   min-width: 0
+ }
```

#### 17. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L94-L97` → after: `L106-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L106-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L106-L108) · [Before (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L94-L97)

```diff
-   to {
-     opacity: 1;
-     transform: translateX(0)
-   }
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper input {
+   border-bottom-right-radius: 0;
+   border-top-right-radius: 0
```

#### 18. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L100` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L111) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L100)

```diff
- .MetaInventoryItemArt {
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseRandomNameButton {
```

#### 19. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L102` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L113-L114) · [Before (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L102)

```diff
-   background-color: #2e3a66;
+   border-bottom-left-radius: 0;
+   border-top-left-radius: 0;
```

#### 20. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L105-L109` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L117-L118) · [Before (L105-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L105-L109)

```diff
-   font-size: 2.6rem;
-   height: 4.5rem;
-   justify-content: center;
-   position: relative;
-   width: 4.5rem
+   font-size: 2rem;
+   justify-content: center
```

#### 21. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L112-L115` → after: `L121-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L121-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L121-L127) · [Before (L112-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L112-L115)

```diff
- .MetaInventoryItemArt .MetaInventoryItemArtPicture {
-   height: 85%;
-   object-fit: contain;
-   width: 85%
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterName {
+   background-color: #394980;
+   box-sizing: border-box;
+   flex-grow: 1;
+   font-size: 2rem;
+   min-width: 0;
+   padding: .5rem
```

#### 22. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L118` → after: `L130-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L130-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L130-L136) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L118)

```diff
- .MetaInventoryItemArt .SeasonPassRewardIcon {
+ @media(orientation:portrait)and (max-width:450px) {
+   .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterName {
+     font-size: 1.5rem
+   }
+ }
+ 
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterName.NoInput {
```

#### 23. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L121-L123` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L140) · [Before (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L121-L123)

```diff
-   height: 100%;
-   justify-content: center;
-   width: 100%
+   justify-content: center
```

#### 24. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L126-L134` → after: `L143-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L143-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L143-L145) · [Before (L126-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L126-L134)

```diff
- .MetaInventoryItemArt .MetaInventoryItemCount {
-   background-color: #2e3a66;
-   border: 1px solid #101010;
-   bottom: -.4rem;
-   font-size: .95rem;
-   line-height: 1.4;
-   padding: 0 .3rem;
-   position: absolute;
-   right: -.4rem
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterName::placeholder {
+   color: #d2d2d2;
+   opacity: 1
```

#### 25. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L137-L142` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L148-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L148-L149) · [Before (L137-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L137-L142)

```diff
- .MetaInventoryPage {
-   animation-duration: .3s;
-   animation-duration: .2s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: fadeIn;
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseNameButton {
+   align-items: center;
```

#### 26. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L144-L147` → after: `L151-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L151-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L151-L153) · [Before (L144-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L144-L147)

```diff
-   flex-direction: column;
-   gap: .5rem;
-   isolation: isolate;
-   min-height: 100%
+   flex: 1 0 10rem;
+   font-size: 1.5rem;
+   justify-content: center
```

#### 27. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L150-L156` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L156-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L156-L160) · [Before (L150-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L150-L156)

```diff
- .MetaInventoryPage .MetaInventoryPageBackground {
-   background-color: #1d2540;
-   inset: 0;
-   overflow: hidden;
-   pointer-events: none;
-   position: absolute;
-   z-index: -1
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .ChooseAccNameError {
+   color: #f39898;
+   font-size: 1rem;
+   padding: .5rem;
+   text-shadow: 1px 1px 3px #000
```

#### 28. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L159-L169` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L163-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L163-L164) · [Before (L159-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L159-L169)

```diff
- .MetaInventoryPage .MetaInventoryPageBackground .MetaInventoryPageBackgroundTexture {
-   -ms-interpolation-mode: nearest-neighbor;
-   background-position: 50%;
-   background-size: 8rem;
-   filter: brightness(.6);
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   inset: 0;
-   position: absolute
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper {
+   gap: .5rem
```

#### 29. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L172-L175` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L167-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L167-L168) · [Before (L172-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L172-L175)

```diff
- .MetaInventoryPage .MetaInventoryPageHeader {
-   align-items: center;
-   display: flex;
-   padding: .6rem .75rem
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterAccNameInputRow {
+   flex-basis: auto
```

#### 30. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L178` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L171) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L178)

```diff
- .MetaInventoryPage .MetaInventoryPageHeader .BackButton {
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterName {
```

#### 31. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L180-L181` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L173) · [Before (L180-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L180-L181)

```diff
-   padding-left: .3rem;
-   position: relative
+   width: calc(14.5em + 1.4rem)
```

#### 32. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L185-L188` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L177-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L177-L182) · [Before (L185-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L185-L188)

```diff
-   .MetaInventoryPage .MetaInventoryPageHeader .BackButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
+ 
+   .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseNameButton,
+   .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseRandomNameButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
```

#### 33. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L192-L198` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L186-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L186-L187) · [Before (L192-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L192-L198)

```diff
- .MetaInventoryPage .MetaInventoryPageBody {
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: 1.5rem;
-   padding: 0 1.5rem 2rem;
-   width: 100%
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseNameButton {
+   flex-basis: auto
```

#### 34. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L201-L204` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L190-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L190-L192) · [Before (L201-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L201-L204)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MetaInventoryPage .MetaInventoryPageBody {
-     padding: 0 .75rem 1.5rem
-   }
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .ChooseAccNameError {
+   contain: inline-size;
+   text-align: center
```

#### 35. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L207-L213` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L195-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L195-L196) · [Before (L207-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L207-L213)

```diff
- .MetaInventoryPage .MetaInventoryPageBody .MetaInventoryPageTitle {
-   align-items: center;
-   display: flex;
-   font-size: 2rem;
-   font-weight: inherit;
-   gap: .6rem;
-   margin: 0
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .PlayerProfileNameEditorCancel {
+   align-self: center
```

#### 36. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L216-L224` → after: `L199-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L199-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L199-L204) · [Before (L216-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L216-L224)

```diff
- .MetaInventoryPage .MetaInventoryPageMessage {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   font-size: 2rem;
-   gap: .75rem;
-   justify-content: center;
-   min-height: 50vh;
-   text-align: center
+ @media(pointer:coarse) {
+   .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .PlayerProfileNameEditorCancel {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 37. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L227-L229` → after: `L207-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L207-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L207-L213) · [Before (L227-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L227-L229)

```diff
- .MetaInventoryPage .MetaInventoryPageMessage .svg-inline--fa {
-   color: #ffb914;
-   font-size: 3rem
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileModel {
+   aspect-ratio: 2/3;
+   flex-grow: 1;
+   font-size: 3rem;
+   height: 35rem;
+   overflow: hidden;
+   position: relative
```

#### 38. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L232-L234` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L216-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L216-L219) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L232-L234)

```diff
- .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageEmptyIcon {
-   height: 6rem;
-   width: 6rem
+ @media(orientation:portrait)and (max-width:600px) {
+   .PlayerProfile .PlayerProfileLeft .PlayerProfileModel {
+     height: 31.5rem
+   }
```

#### 39. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L237-L238` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L222-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L222-L223) · [Before (L237-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L237-L238)

```diff
- .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageMessageText {
-   font-size: 1.25rem
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileModel:empty {
+   display: none
```

#### 40. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L241-L244` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L226-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L226-L231) · [Before (L241-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L241-L244)

```diff
- .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageMessageNote {
-   color: #d2d2d2;
-   font-size: 1.1rem;
-   max-width: 30rem
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileModel .CharCustomisationPreview {
+   align-items: center;
+   display: flex;
+   height: 100%;
+   justify-content: center;
+   width: 100%
```

#### 41. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L247` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L234-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L234-L235) · [Before (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L247)

```diff
- .MetaInventoryPage .MetaInventorySections {
+ .PlayerProfile .PlayerProfileLeft .PlayerProfileCustomise {
+   align-items: center;
```

#### 42. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L249-L250` → after: `L237-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L237-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L237-L240) · [Before (L249-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L249-L250)

```diff
-   flex-direction: column;
-   gap: 1.5rem
+   font-size: 1.25rem;
+   gap: .5rem;
+   justify-content: center;
+   margin-top: .75rem
```

#### 43. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L253` → after: `L243-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L243-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L243-L251) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L253)

```diff
- .MetaInventoryPage .MetaInventorySection {
+ @media(pointer:coarse) {
+   .PlayerProfile .PlayerProfileLeft .PlayerProfileCustomise {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
+ }
+ 
+ .PlayerProfile .PlayerProfileRight {
```

#### 44. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L256` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L254-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L254-L255) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L256)

```diff
-   gap: .75rem
+   gap: 2rem;
+   min-width: 0
```

#### 45. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L259-L260` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L258) · [Before (L259-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L259-L260)

```diff
- .MetaInventoryPage .MetaInventorySection .MetaInventorySectionTitle {
-   align-items: baseline;
+ .PlayerProfile .PlayerProfileRight .PlayerProfileStats {
```

#### 46. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L263-L265` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L261) · [Before (L263-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L263-L265)

```diff
-   font-size: 1.25rem;
-   gap: .25rem 1rem;
-   margin: 0
+   gap: 1rem
```

#### 47. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L268-L280` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L264) · [Before (L268-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L268-L280)

```diff
- .MetaInventoryPage .MetaInventorySection .MetaInventorySectionTitle .MetaInventorySectionNote {
-   color: #1dd06d;
-   font-size: 1rem
- }
- 
- .MetaInventoryPage .MetaInventorySection .MetaInventoryGrid {
-   grid-gap: 1rem;
-   display: grid;
-   gap: 1rem;
-   grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr))
- }
- 
- .MetaInventoryItem {
+ .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat {
```

#### 48. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L285-L286` → after: `L267-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L267-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L267-L270) · [Before (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L285-L286)

```diff
-   gap: 1.2rem;
-   padding: 1rem
+   gap: .75rem;
+   padding: .75rem 1rem;
+   width: -moz-fit-content;
+   width: fit-content
```

#### 49. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L289-L292` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L273-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L273-L274) · [Before (L289-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L289-L292)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MetaInventoryItem {
-     flex-wrap: wrap
-   }
+ .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat.PlayerProfileStat--indigo {
+   --boxBackground: #463bd9
```

#### 50. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L295-L297` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L277-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L277-L278) · [Before (L295-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L295-L297)

```diff
- .MetaInventoryItem {
-   cursor: pointer;
-   position: relative
+ .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat.PlayerProfileStat--teal {
+   --boxBackground: #0ec28c
```

#### 51. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L300-L309` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L281-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L281-L282) · [Before (L300-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L300-L309)

```diff
- .MetaInventoryItem .MetaInventoryItemNew {
-   background: linear-gradient(125deg, #14924c, #1dd06d);
-   font-size: .95rem;
-   font-weight: 700;
-   left: -.6rem;
-   padding: .05rem .5rem;
-   position: absolute;
-   top: -.6rem;
-   white-space: nowrap;
-   z-index: 1
+ .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat.PlayerProfileStat--pink {
+   --boxBackground: #c26e92
```

#### 52. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L312-L318` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L285-L286) · [Before (L312-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L312-L318)

```diff
- .MetaInventoryItem .MetaInventoryItemText {
-   display: flex;
-   flex: 1 1 8rem;
-   flex-direction: column;
-   gap: .2rem;
-   min-width: 0;
-   overflow-wrap: anywhere
+ .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat.PlayerProfileStat--orange {
+   --boxBackground: #cc7522
```

#### 53. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L321-L322` → after: `L289-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L289-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L289-L292) · [Before (L321-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L321-L322)

```diff
- .MetaInventoryItem .MetaInventoryItemText .MetaInventoryItemTitle {
-   font-size: 1.4rem
+ .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat .PlayerProfileStatIcon {
+   color: #ffb914;
+   flex-shrink: 0;
+   font-size: 1.25rem
```

#### 54. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L325` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L295) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L325)

```diff
- .MetaInventoryItem .MetaInventoryItemActionSlot {
+ .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat .PlayerProfileStatText {
```

#### 55. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L327` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L297-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L297-L298) · [Before (L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L327)

```diff
-   flex-shrink: 0
+   flex-direction: column;
+   min-width: 0
```

#### 56. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L330-L333` → after: `L301-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L301-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L301-L303) · [Before (L330-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L330-L333)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MetaInventoryItem .MetaInventoryItemActionSlot {
-     margin-left: auto
-   }
+ .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat .PlayerProfileStatText .PlayerProfileStatLabel {
+   font-size: .8rem;
+   opacity: .8
```

#### 57. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L336-L337` → after: `L306-L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L306-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L306-L309) · [Before (L336-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L336-L337)

```diff
- .MetaInventoryItem .MetaInventoryItemAction {
-   font-size: 1.2rem
+ .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat .PlayerProfileStatText .PlayerProfileStatValue {
+   font-size: 1.1rem;
+   font-weight: 700;
+   word-break: break-word
```

#### 58. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L340-L342` → after: `L312-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L312-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L312-L314) · [Before (L340-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L340-L342)

```diff
- .MetaInventoryItemDetail {
-   color: #d2d2d2;
-   font-size: 1.1rem
+ .PlayerProfile .PlayerProfileRight .PlayerProfileSectionTitle {
+   font-size: 1.25rem;
+   margin: 0
```

#### 59. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L345` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L317) · [Before (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L345)

```diff
- .MetaInventoryProfileRow {
+ .PlayerProfile .PlayerProfileRight .PlayerProfileGames {
```

#### 60. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L348-L349` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L320) · [Before (L348-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L348-L349)

```diff
-   gap: .75rem;
-   max-width: 50rem
+   gap: 1rem
```

#### 61. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L352-L357` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L323-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L323-L324) · [Before (L352-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L352-L357)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowTitle {
-   align-items: center;
-   display: flex;
-   font-size: 1.25rem;
-   gap: .5rem;
-   margin: 0
+ .PlayerProfile .PlayerProfileRight .PlayerProfileGames .PlayerProfileNoGames {
+   opacity: .7
```

#### 62. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L360-L391` → after: `L327-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L327-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L327-L331) · [Before (L360-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L360-L391)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink {
-   --boxEdgeWidth: 1px;
-   --boxRimWidth: 0.15rem;
-   --boxStripDepth: calc(0.25rem - 1px);
-   --boxLift: 0.15rem;
-   --boxSink: min(0.15rem, var(--boxStripDepth));
-   --boxEdgeColour: #101010;
-   --boxRimColour: hsla(0, 0%, 96%, .12);
-   --boxStripColour: #1d2540;
-   --boxOffset: 0px;
-   --boxStripOffset: initial;
-   --boxArt: none;
-   --boxArtOrigin: padding-box;
-   --boxArtPosition: 0 0;
-   --boxArtSize: auto;
-   --boxArtRepeat: repeat;
- ... (16 more removed lines; see GitHub link above)
+ .PlayerProfile .PlayerProfileRight .PlayerProfileGames .PlayerProfileGamesGrid {
+   display: grid;
+   grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
+   max-height: 20rem;
+   overflow-y: auto
```

#### 63. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L394-L397` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L334-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L334-L335) · [Before (L394-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L394-L397)

```diff
- @media(hover:hover) {
-   .MetaInventoryProfileRow .MetaInventoryProfileRowLink:hover {
-     transform: scale(1.02)
-   }
+ .PlayerProfile:not(.PlayerProfilePortrait) .PlayerProfileContentTopAligned {
+   align-items: flex-start
```

#### 64. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L400-L401` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L338-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L338-L340) · [Before (L400-L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L400-L401)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink.pad-focused {
-   transform: scale(1.02)
+ .PlayerProfile:not(.PlayerProfilePortrait) .PlayerProfileLeft:has(.PlayerProfileNameEditor) {
+   flex-shrink: 0;
+   max-width: max(60%, 23.5rem)
```

#### 65. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L404-L407` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L343-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L343-L344) · [Before (L404-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L404-L407)

```diff
- @media(hover:none) {
-   .MetaInventoryProfileRow .MetaInventoryProfileRowLink:active {
-     transform: scale(1.02)
-   }
+ .PlayerProfile:not(.PlayerProfilePortrait) .PlayerProfileLeft .PlayerProfileModel.PlayerProfileModelWide {
+   overflow: visible
```

#### 66. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L410-L412` → after: `L347-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L347-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L347-L352) · [Before (L410-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L410-L412)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink[data-pressing] {
-   transform: scale(.98);
-   transition: none
+ .PlayerProfile:not(.PlayerProfilePortrait) .PlayerProfileLeft .PlayerProfileModel.PlayerProfileModelWide .CharCustomisationPreview {
+   clip-path: inset(0 0 0 2rem);
+   height: auto;
+   inset: 0 -2rem;
+   position: absolute;
+   width: auto
```

#### 67. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L415-L424` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L355-L356) · [Before (L415-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L415-L424)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowItems {
-   box-sizing: content-box;
-   display: flex;
-   flex: 1 1;
-   flex-wrap: wrap;
-   gap: .75rem;
-   height: 3.5rem;
-   min-width: 0;
-   overflow: hidden;
-   padding: 0 .4rem .4rem 0
+ .PlayerProfile.PlayerProfilePortrait .PlayerProfileContent {
+   flex-direction: column
```

#### 68. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L427-L430` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L359-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L359-L360) · [Before (L427-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L427-L430)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowItems .MetaInventoryItemArt {
-   font-size: 2rem;
-   height: 3.5rem;
-   width: 3.5rem
+ .PlayerProfile.PlayerProfilePortrait .PlayerProfileLeft {
+   max-width: 100%
```

#### 69. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L433-L438` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L363-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L363-L365) · [Before (L433-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L433-L438)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowMore {
-   align-items: center;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.1rem;
-   gap: .5rem
+ .PlayerProfile.PlayerProfilePortrait .PlayerProfileLeft .PlayerProfileModel.PlayerProfileModelWide {
+   aspect-ratio: 1.2;
+   max-width: 100%
```

#### 70. `bundles/bloxd.io/chunks/css/180.css` (Changed code · before: `L441-L446` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b27f2fd256fac79a636bf6941e488fc3fb2d1a6877497764d9d0cc35d647a101) · [After (L368-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/css/180.css#L368-L370) · [Before (L441-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/css/180.css#L441-L446)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowMore .MetaInventoryProfileRowNew {
-   background: linear-gradient(125deg, #14924c, #1dd06d);
-   font-size: .95rem;
-   font-weight: 700;
-   padding: .05rem .5rem;
-   white-space: nowrap
+ .PlayerProfile.PlayerProfilePortrait .PlayerProfileRight {
+   align-self: stretch;
+   max-width: 100%
```
