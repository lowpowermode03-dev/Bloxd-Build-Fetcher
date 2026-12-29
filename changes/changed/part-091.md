# Changed — Bundle Modifications Report (Part 091 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `91 / 97` (**384** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 090](part-090.md) · [Part 092 →](part-092.md)

## `bloxd.io` · `bundles/bloxd.io/main.css` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/main.css` (1396 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1)

#### 1187. `bundles/bloxd.io/main.css` (Changed code · before: `L15580-L15589` → after: `L15281-L15283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15281-L15283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15281-L15283) · [Before (L15580-L15589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15580-L15589)

```diff
- .InPlaceSubscribeConfirm {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   gap: .6rem
- }
- 
- .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmText {
-   font-size: 1.5rem;
-   text-align: center
+   to {
+     transform: scale(1)
+   }
```

#### 1188. `bundles/bloxd.io/main.css` (Changed code · before: `L15592-L15594` → after: `L15286-L15297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15286-L15297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15286-L15297) · [Before (L15592-L15594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15592-L15594)

```diff
- .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmButtons {
-   display: flex;
-   gap: .8rem
+ .TextLinkButton.HyperRankOneOff {
+   align-items: center;
+   color: #adadad;
+   display: inline-flex;
+   flex-wrap: wrap;
+   font-size: max(1.15rem, 12px);
+   font-weight: 400;
+   gap: 0 .4rem;
+   justify-content: center;
+   max-width: 100%;
+   text-align: center;
+   text-decoration: none
```

#### 1189. `bundles/bloxd.io/main.css` (Changed code · before: `L15597-L15598` → after: `L15300-L15304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15300-L15304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15300-L15304) · [Before (L15597-L15598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15597-L15598)

```diff
- .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmButtons .InPlaceSubscribeConfirmBuy {
-   flex: 1 1 auto
+ @media(hover:hover) {
+   .TextLinkButton.HyperRankOneOff:hover {
+     color: #d2d2d2;
+     text-decoration: underline
+   }
```

#### 1190. `bundles/bloxd.io/main.css` (Changed code · before: `L15601-L15602` → after: `L15307-L15309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15307-L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15307-L15309) · [Before (L15601-L15602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15601-L15602)

```diff
- .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmButtons .NewButton .ButtonBody {
-   height: auto
+ .TextLinkButton.HyperRankOneOff.pad-focused {
+   color: #d2d2d2;
+   text-decoration: underline
```

#### 1191. `bundles/bloxd.io/main.css` (Changed code · before: `L15605-L15607` → after: `L15312-L15315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15312-L15315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15312-L15315) · [Before (L15605-L15607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15605-L15607)

```diff
- @media(pointer:coarse) {
-   .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmButtons>* {
-     min-height: 44px
+ @media(hover:none) {
+   .TextLinkButton.HyperRankOneOff:active {
+     color: #d2d2d2;
+     text-decoration: underline
```

#### 1192. `bundles/bloxd.io/main.css` (Changed code · before: `L15611-L15614` → after: `L15319-L15321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15319-L15321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15319-L15321) · [Before (L15611-L15614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15611-L15614)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmButtons {
-     flex-direction: column-reverse
-   }
+ .TextLinkButton.HyperRankOneOff:disabled {
+   color: #adadad;
+   text-decoration: none
```

#### 1193. `bundles/bloxd.io/main.css` (Changed code · before: `L15617-L15618` → after: `L15324-L15328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15324-L15328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15324-L15328) · [Before (L15617-L15618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15617-L15618)

```diff
- .StoreSubscribeCtaGemSalientB .StoreSubscribeSave {
-   font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Verdana, Candara, Local Roboto, Oxygen, Local Ubuntu, Trebuchet MS, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif
+ .TextLinkButton.HyperRankOneOff .HyperRankOneOffPrice {
+   align-items: center;
+   display: inline-flex;
+   gap: .4rem;
+   white-space: nowrap
```

#### 1194. `bundles/bloxd.io/main.css` (Changed code · before: `L15621-L15629` → after: `L15331-L15343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15331-L15343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15331-L15343) · [Before (L15621-L15629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15621-L15629)

```diff
- .StoreSubscribeChoices {
-   align-items: stretch;
-   align-self: stretch;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .6rem;
-   justify-content: center;
-   max-width: 100%;
-   min-width: 0
+ .NewButton.GemSalientB {
+   --boxEdgeWidth: 1px;
+   --boxRimWidth: 0px;
+   --boxStripDepth: 0px;
+   --boxLift: 0px;
+   --boxSink: 0px;
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #303a59;
+   --gemSalientShadow: inset 0 0.21em 0 var(--gemSalientTop), inset 0 -0.21em 0 var(--gemSalientBottom), var(--gemSalientGlow, 0 0 transparent), 0.2rem 0.25rem 0 rgba(0, 0, 0, .32);
+   box-shadow: var(--gemSalientShadow);
+   font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Verdana, Candara, Local Roboto, Oxygen, Local Ubuntu, Trebuchet MS, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;
+   font-weight: 800;
+   transition: transform .2s
```

#### 1195. `bundles/bloxd.io/main.css` (Changed code · before: `L15632-L15636` → after: `L15346-L15350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15346-L15350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15346-L15350) · [Before (L15632-L15636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15632-L15636)

```diff
- .StoreSubscribeChoices>.NewButton,
- .StoreSubscribeChoices>.StoreSubscribeCta {
-   flex: 999 1 auto;
-   min-width: 0;
-   width: auto
+ .NewButton.GemSalientB:not(.DisabledNewButton).DarkBlueButton {
+   --boxBackground: #3c4b68;
+   --gemSalientHover: #394980;
+   --gemSalientTop: #394980;
+   --gemSalientBottom: #22283b
```

#### 1196. `bundles/bloxd.io/main.css` (Changed code · before: `L15639-L15641` → after: `L15353-L15362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15353-L15362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15353-L15362) · [Before (L15639-L15641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15639-L15641)

```diff
- .StoreSubscribeChoices>.StoreSubscribeSmall {
-   align-self: center;
-   flex: 0 0 auto
+ .NewButton.GemSalientB:not(.DisabledNewButton).HyperButton {
+   --boxArt: linear-gradient(180deg, transparent 50%, rgba(70, 59, 217, .75));
+   --boxArtOrigin: padding-box;
+   --boxArtPosition: 0 0;
+   --boxArtSize: auto;
+   --boxArtRepeat: repeat;
+   --boxBackground: #2e80ee;
+   --gemSalientHover: #4f94f1;
+   --gemSalientTop: #3fd2f2;
+   --gemSalientBottom: #222a9f
```

#### 1197. `bundles/bloxd.io/main.css` (Changed code · before: `L15644-L15645` → after: `L15365-L15369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15365-L15369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15365-L15369) · [Before (L15644-L15645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15644-L15645)

```diff
- .StoreSubscribeSmall {
-   display: flex
+ .NewButton.GemSalientB:not(.DisabledNewButton).GoldButton {
+   --boxBackground: #ffb914;
+   --gemSalientHover: #fcd373;
+   --gemSalientTop: #fcd373;
+   --gemSalientBottom: #b6830e
```

#### 1198. `bundles/bloxd.io/main.css` (Changed code · before: `L15648-L15653` → after: `L15372-L15374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15372-L15374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15372-L15374) · [Before (L15648-L15653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15648-L15653)

```diff
- .StoreSubscribeSmall .StoreSubscribeSmallButton {
-   box-sizing: border-box;
-   font-size: max(1.1rem, min(12px, 1.3rem));
-   font-weight: 800;
-   padding: .2em .7em;
-   white-space: nowrap
+ .NewButton.GemSalientB.DisabledNewButton {
+   --gemSalientTop: #cfcfcf;
+   --gemSalientBottom: #838383
```

#### 1199. `bundles/bloxd.io/main.css` (Changed code · before: `L15656-L15658` → after: `L15377-L15380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15377-L15380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15377-L15380) · [Before (L15656-L15658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15656-L15658)

```diff
- @media(pointer:coarse) {
-   .StoreSubscribeSmall .StoreSubscribeSmallButton {
-     min-height: 44px
+ @media(hover:hover) {
+   .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton):hover {
+     --boxBackground: var(--gemSalientHover);
+     transform: scale(1.05)
```

#### 1200. `bundles/bloxd.io/main.css` (Changed code · before: `L15662-L15663` → after: `L15384-L15386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15384-L15386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15384-L15386) · [Before (L15662-L15663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15662-L15663)

```diff
- .StoreSubscribeSmall .StoreSubscribeSmallButton .StoreSubscribeRecurring {
-   font-size: min(.85em, max(.6em, 11px))
+ .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton).pad-focused {
+   --boxBackground: var(--gemSalientHover);
+   transform: scale(1.05)
```

#### 1201. `bundles/bloxd.io/main.css` (Changed code · before: `L15666-L15667` → after: `L15389-L15393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15389-L15393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15389-L15393) · [Before (L15666-L15667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15666-L15667)

```diff
- .RestorePurchases {
-   margin-top: 1rem
+ @media(hover:none) {
+   .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton):active {
+     --boxBackground: var(--gemSalientHover);
+     transform: scale(1.05)
+   }
```

#### 1202. `bundles/bloxd.io/main.css` (Changed code · before: `L15670-L15673` → after: `L15396-L15398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15396-L15398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15396-L15398) · [Before (L15670-L15673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15670-L15673)

```diff
- .RestorePurchases .RestorePurchasesButton {
-   font-size: 1.4rem;
-   width: -moz-fit-content;
-   width: fit-content
+ .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton):active {
+   filter: brightness(.92);
+   transform: translateY(1px)
```

#### 1203. `bundles/bloxd.io/main.css` (Changed code · before: `L15676-L15677` → after: `L15401-L15404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15401-L15404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15401-L15404) · [Before (L15676-L15677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15676-L15677)

```diff
- .RestorePurchases .RestorePurchasesNotice {
-   margin-top: .5rem
+ .NewButton.GemSalientB:not(.DisabledNewButton, .LoadingNewButton)[data-pressing] {
+   filter: brightness(.92);
+   transform: translateY(1px);
+   transition: none
```

#### 1204. `bundles/bloxd.io/main.css` (Changed code · before: `L15680-L15681` → after: `L15407-L15412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15407-L15412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15407-L15412) · [Before (L15680-L15681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15680-L15681)

```diff
- .RestorePurchases .RestorePurchasesNotice .RestorePurchasesFailed {
-   color: #f39898
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   grid-column: 1/-1
```

#### 1205. `bundles/bloxd.io/main.css` (Changed code · before: `L15684-L15685` → after: `L15415-L15417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15415-L15417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15415-L15417) · [Before (L15684-L15685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15684-L15685)

```diff
- .RestorePurchases .RestorePurchasesNotice .RestorePurchasesInfo {
-   color: #82b3f5
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitsTitle {
+   font-size: 1.5rem;
+   font-weight: 900
```

#### 1206. `bundles/bloxd.io/main.css` (Changed code · before: `L15688-L15689` → after: `L15420-L15424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15420-L15424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15420-L15424) · [Before (L15688-L15689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15688-L15689)

```diff
- .RestorePurchases .RestorePurchasesNotice .RestorePurchasesLoginBelow {
-   display: block
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroups {
+   grid-gap: .6rem 1.2rem;
+   display: grid;
+   gap: .6rem 1.2rem;
+   grid-template-columns: repeat(2, minmax(0, 1fr))
```

#### 1207. `bundles/bloxd.io/main.css` (Changed code · before: `L15692-L15693` → after: `L15427-L15431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15427-L15431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15427-L15431) · [Before (L15692-L15693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15692-L15693)

```diff
- .LabelKeepingPriceWholePrice {
-   white-space: nowrap
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup {
+   display: flex;
+   flex-direction: column;
+   gap: .2rem;
+   min-width: 0
```

#### 1208. `bundles/bloxd.io/main.css` (Changed code · before: `L15696-L15699` → after: `L15434-L15441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15434-L15441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15434-L15441) · [Before (L15696-L15699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15696-L15699)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseIcon.SeasonPassSkipCardIcon {
-   align-items: center;
-   background: radial-gradient(circle closest-side, #755a1d, #394980);
-   font-size: 3.5rem
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup ul {
+   grid-gap: .4rem 1.2rem;
+   display: grid;
+   gap: .4rem 1.2rem;
+   grid-template-columns: minmax(0, 1fr);
+   list-style: none;
+   margin: 0;
+   padding: 0
```

#### 1209. `bundles/bloxd.io/main.css` (Changed code · before: `L15702-L15707` → after: `L15444-L15447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15444-L15447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15444-L15447) · [Before (L15702-L15707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15702-L15707)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseIcon.SeasonPassSkipCardIcon .SeasonPassRewardIcon {
-   align-items: center;
-   display: flex;
-   height: 100%;
-   justify-content: center;
-   width: 100%
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup.HyperRankGameBenefitGroupWide {
+   border-top: .1rem solid hsla(0, 0%, 96%, .1);
+   grid-column: 1/-1;
+   padding-top: .4rem
```

#### 1210. `bundles/bloxd.io/main.css` (Changed code · before: `L15710-L15713` → after: `L15450-L15451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15450-L15451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15450-L15451) · [Before (L15710-L15713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15710-L15713)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseIcon.SeasonPassSkipCardIcon .SeasonPassRewardIcon .SeasonPassRewardIconPreview {
-   height: 80%;
-   object-fit: contain;
-   width: 80%
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup.HyperRankGameBenefitGroupWide ul {
+   grid-template-columns: repeat(2, minmax(0, 1fr))
```

#### 1211. `bundles/bloxd.io/main.css` (Changed code · before: `L15716-L15719` → after: `L15454-L15458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15454-L15458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15454-L15458) · [Before (L15716-L15719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15716-L15719)

```diff
- .PremiumCurrencyPurchase.SeasonPassSkipGift .SeasonPassSkipGiftChoices {
-   display: flex;
-   flex-direction: column;
-   gap: 1rem
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroupTitle {
+   font-size: 1.15rem;
+   font-weight: 900;
+   margin: 0;
+   padding: 0 .3rem
```

#### 1212. `bundles/bloxd.io/main.css` (Changed code · before: `L15722-L15723` → after: `L15461-L15465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15461-L15465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15461-L15465) · [Before (L15722-L15723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15722-L15723)

```diff
- .PremiumCurrencyPurchase.SeasonPassSkipGift .SeasonPassSkipGiftChoices:empty {
-   display: none
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroupTitle small {
+   color: #d2d2d2;
+   font-size: 1rem;
+   font-weight: 800;
+   margin-left: .5em
```

#### 1213. `bundles/bloxd.io/main.css` (Changed code · before: `L15726-L15729` → after: `L15468-L15474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15468-L15474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15468-L15474) · [Before (L15726-L15729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15726-L15729)

```diff
- .PremiumCurrencyPurchase.SeasonPassSkipGift .SeasonPassSkipGiftStepper {
-   display: flex;
-   flex-shrink: 0;
-   gap: .4rem
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefit {
+   grid-gap: .6rem;
+   align-items: center;
+   display: grid;
+   gap: .6rem;
+   grid-template-columns: auto minmax(0, 1fr) auto auto auto;
+   padding: .3rem .5rem .3rem .3rem
```

#### 1214. `bundles/bloxd.io/main.css` (Changed code · before: `L15732-L15736` → after: `L15477-L15480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15477-L15480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15477-L15480) · [Before (L15732-L15736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15732-L15736)

```diff
- .PremiumCurrencyPurchase.SeasonPassSkipGift .SeasonPassSkipGiftStep {
-   font-size: 1.3rem;
-   height: 3.2rem;
-   padding: 0;
-   width: 3.2rem
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankPerkIcon {
+   font-size: 1.15rem;
+   height: 2.4rem;
+   width: 2.4rem
```

#### 1215. `bundles/bloxd.io/main.css` (Changed code · before: `L15739-L15744` → after: `L15483-L15484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15483-L15484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15483-L15484) · [Before (L15739-L15744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15739-L15744)

```diff
- @media(pointer:coarse) {
-   .PremiumCurrencyPurchase.SeasonPassSkipGift .SeasonPassSkipGiftStep {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText {
+   min-width: 0
```

#### 1216. `bundles/bloxd.io/main.css` (Changed code · before: `L15747-L15752` → after: `L15487-L15493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15487-L15493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15487-L15493) · [Before (L15747-L15752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15747-L15752)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.SeasonPassSkipGiftPopup {
-     display: flex;
-     flex-direction: column;
-     overflow-y: hidden
-   }
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText b,
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText small {
+   display: block;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
+ }
```

#### 1217. `bundles/bloxd.io/main.css` (Changed code · before: `L15754-L15760` → after: `L15495-L15498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15495-L15498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15495-L15498) · [Before (L15754-L15760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15754-L15760)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.SeasonPassSkipGiftPopup>.PremiumCurrencyPurchase.SeasonPassSkipGift {
-     flex: 0 1 auto;
-     min-height: 0;
-     overflow-x: hidden;
-     overflow-y: auto;
-     overflow: hidden auto
-   }
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText b {
+   font-size: 1.3rem;
+   font-weight: 900
+ }
```

#### 1218. `bundles/bloxd.io/main.css` (Changed code · before: `L15762-L15764` → after: `L15500-L15505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15500-L15505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15500-L15505) · [Before (L15762-L15764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15762-L15764)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.SeasonPassSkipGiftPopup>.PremiumCurrencyPurchase.SeasonPassSkipGift>* {
-     flex-shrink: 0
-   }
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText small {
+   color: #d2d2d2;
+   font-size: 1.05rem;
+   font-weight: 800;
+   white-space: normal
+ }
```

#### 1219. `bundles/bloxd.io/main.css` (Changed code · before: `L15766-L15768` → after: `L15507-L15514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15507-L15514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15507-L15514) · [Before (L15766-L15768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15766-L15768)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.SeasonPassSkipGiftPopup>.PremiumCurrencyPurchase.SeasonPassSkipGift>.PopupHeader {
-     margin: 0
-   }
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitFree {
+   color: #d2d2d2;
+   font-size: 1.2rem;
+   font-weight: 800;
+   text-align: right;
+   white-space: nowrap;
+   width: 2.2em
+ }
```

#### 1220. `bundles/bloxd.io/main.css` (Changed code · before: `L15770-L15776` → after: `L15516-L15519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15516-L15519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15516-L15519) · [Before (L15770-L15776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15770-L15776)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.SeasonPassSkipGiftPopup>.PremiumCurrencyPurchase.SeasonPassSkipGift>.SeasonPassSkipGiftChoices {
-     flex: 0 1 auto;
-     min-height: 0;
-     overflow-x: hidden;
-     overflow-y: auto;
-     overflow: hidden auto
-   }
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitArrow {
+   color: #d2d2d2;
+   font-size: .9rem
+ }
```

#### 1221. `bundles/bloxd.io/main.css` (Changed code · before: `L15778-L15780` → after: `L15521-L15528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15521-L15528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15521-L15528) · [Before (L15778-L15780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15778-L15780)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.SeasonPassSkipGiftPopup>.PremiumCurrencyPurchase.SeasonPassSkipGift>.SeasonPassSkipGiftChoices.SeasonPassSkipGiftChoicesPicks {
-     min-height: 8rem
-   }
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitHyper {
+   color: #3fd2f2;
+   font-size: 1.6rem;
+   font-weight: 900;
+   text-align: right;
+   white-space: nowrap;
+   width: 2.4em
+ }
```

#### 1222. `bundles/bloxd.io/main.css` (Changed code · before: `L15782-L15787` → after: `L15530-L15534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15530-L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15530-L15534) · [Before (L15782-L15787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15782-L15787)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.SeasonPassSkipGiftPopup>.PremiumCurrencyPurchase.SeasonPassSkipGift>.PremiumCurrencyPurchaseButtons {
-     background: none;
-     margin: .4rem 0 0;
-     padding: 0;
-     position: static
-   }
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitFocused {
+   animation: HyperRankGameBenefitPulse .9s ease-in-out 2;
+   background-color: rgba(255, 185, 20, .15);
+   box-shadow: inset 0 0 0 .15rem #ffb914
+ }
```

#### 1223. `bundles/bloxd.io/main.css` (Changed code · before: `L15789-L15790` → after: `L15536-L15538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15536-L15538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15536-L15538) · [Before (L15789-L15790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15789-L15790)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.SeasonPassSkipGiftPopup>.PremiumCurrencyPurchase.SeasonPassSkipGift .StoreRecipientPopover {
-     scroll-margin-bottom: 0
+ @media(prefers-reduced-motion:reduce) {
+   .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitFocused {
+     animation: none
```

#### 1224. `bundles/bloxd.io/main.css` (Changed code · before: `L15794-L15802` → after: `L15542-L15545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15542-L15545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15542-L15545) · [Before (L15794-L15802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15794-L15802)

```diff
- .SocialBarContainer {
-   --collapsed-width: 5rem;
-   --docked-width: 19rem;
-   --social-bar-opacity: 0.45;
-   box-sizing: border-box;
-   height: 100%;
-   position: relative;
-   width: var(--collapsed-width);
-   z-index: 15
+ @keyframes HyperRankGameBenefitPulse {
+   50% {
+     background-color: transparent
+   }
```

#### 1225. `bundles/bloxd.io/main.css` (Changed code · before: `L15805-L15806` → after: `L15548-L15550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15548-L15550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15548-L15550) · [Before (L15805-L15806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15805-L15806)

```diff
- .SocialBarContainer .SocialBarOuter {
-   height: 100%
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup.HyperRankGameBenefitGroupWide ul,
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroups {
+   grid-template-columns: minmax(0, 1fr)
```

#### 1226. `bundles/bloxd.io/main.css` (Changed code · before: `L15809-L15814` → after: `L15553-L15555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15553-L15555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15553-L15555) · [Before (L15809-L15814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15809-L15814)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar {
-   box-sizing: border-box;
-   height: 100%;
-   left: 0;
-   position: absolute;
-   width: var(--collapsed-width)
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup+.HyperRankGameBenefitGroup {
+   border-top: .1rem solid hsla(0, 0%, 96%, .1);
+   padding-top: .4rem
```

#### 1227. `bundles/bloxd.io/main.css` (Changed code · before: `L15817-L15821` → after: `L15558-L15561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15558-L15561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15558-L15561) · [Before (L15817-L15821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15817-L15821)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner {
-   cursor: pointer;
-   display: flex;
-   justify-content: flex-end;
-   pointer-events: auto
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankPerkIcon {
+   font-size: 1.1rem;
+   height: 2.2rem;
+   width: 2.2rem
```

#### 1228. `bundles/bloxd.io/main.css` (Changed code · before: `L15824-L15825` → after: `L15564-L15568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15564-L15568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15564-L15568) · [Before (L15824-L15825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15824-L15825)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .SocialBarDividerContainer {
-   background-color: rgba(57, 73, 128, .4)
+ .DragCover {
+   cursor: grabbing;
+   inset: 0;
+   position: fixed;
+   z-index: 5
```

#### 1229. `bundles/bloxd.io/main.css` (Changed code · before: `L15828-L15833` → after: `L15571-L15573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15571-L15573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15571-L15573) · [Before (L15828-L15833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15828-L15833)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .SocialBarDividerContainer .SocialBarDivider {
-   background-color: #a4a4a4;
-   height: .2rem;
-   margin-left: 10%;
-   opacity: .4;
-   width: 80%
+ .StoreRecipientStrip .StoreRecipientMeMenu {
+   flex-shrink: 0;
+   height: 100%
```

#### 1230. `bundles/bloxd.io/main.css` (Changed code · before: `L15836-L15840` → after: `L15576-L15577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15576-L15577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15576-L15577) · [Before (L15836-L15840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15836-L15840)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   width: var(--collapsed-width)
+ .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMeCaret {
+   font-size: .7em
```

#### 1231. `bundles/bloxd.io/main.css` (Changed code · before: `L15843-L15847` → after: `L15580-L15587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15580-L15587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15580-L15587) · [Before (L15843-L15847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15843-L15847)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   max-width: var(--collapsed-width)
+ .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMeMenuList {
+   font-size: 1.4rem;
+   left: 0;
+   margin: 0;
+   max-height: none;
+   min-width: 100%;
+   top: calc(100% + max(.6rem, 8px));
+   width: max-content
```

#### 1232. `bundles/bloxd.io/main.css` (Changed code · before: `L15850` → after: `L15590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15590) · [Before (L15850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15850)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection {
+ .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMeMenuList .Dropdown-option {
```

#### 1233. `bundles/bloxd.io/main.css` (Changed code · before: `L15854-L15857` → after: `L15593-L15595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15593-L15595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15593-L15595) · [Before (L15854-L15857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15854-L15857)

```diff
-   flex-direction: row;
-   gap: .3rem;
-   justify-content: center;
-   padding: .2rem .5rem
+   gap: .6rem;
+   min-height: 3.4rem;
+   padding: .4rem 1.4rem
```

#### 1234. `bundles/bloxd.io/main.css` (Changed code · before: `L15860-L15865` → after: `L15598-L15603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15598-L15603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15598-L15603) · [Before (L15860-L15865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15860-L15865)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection .CondensedSectionValue {
-   align-items: flex-end;
-   display: flex;
-   font-size: 1.5rem;
-   font-weight: 700;
-   justify-content: center
+ @media(pointer:coarse) {
+   .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMeMenuList .Dropdown-option {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 1235. `bundles/bloxd.io/main.css` (Changed code · before: `L15868-L15875` → after: `L15606-L15608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15606-L15608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15606-L15608) · [Before (L15868-L15875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15868-L15875)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection .CondensedSectionIcon {
-   align-items: flex-end;
-   display: flex;
-   font-size: 1.2rem;
-   justify-content: flex-start;
-   opacity: .6;
-   padding-top: .3rem;
-   width: 50%
+ .StorePortrait .StoreRecipientStrip .StoreRecipientMeMenu {
+   grid-column: 1;
+   grid-row: 2
```

#### 1236. `bundles/bloxd.io/main.css` (Changed code · before: `L15878-L15879` → after: `L15611-L15614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15611-L15614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15611-L15614) · [Before (L15878-L15879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15878-L15879)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection:first-of-type {
-   border-radius: 0 0 0 0
+ .StorePortrait .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMe {
+   min-width: 7rem;
+   padding: 0 1rem;
+   width: auto
```

#### 1237. `bundles/bloxd.io/main.css` (Changed code · before: `L15882-L15884` → after: `L15617-L15622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15617-L15622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15617-L15622) · [Before (L15882-L15884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15882-L15884)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection:last-of-type {
-   border-radius: 0 0 0 0;
-   padding-bottom: .5rem
+ @media(pointer:coarse) {
+   .StorePortrait .StoreRecipientStrip .StoreRecipientMeMenu .StoreRecipientMe {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 1238. `bundles/bloxd.io/main.css` (Changed code · before: `L15887-L15888` → after: `L15625-L15635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15625-L15635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15625-L15635) · [Before (L15887-L15888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15887-L15888)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection.CondensedSectionParty {
-   background-color: rgba(155, 57, 213, var(--social-bar-opacity))
+ .Dropdown-control {
+   background-color: #fff;
+   border: 1px solid #ccc;
+   border-radius: 2px;
+   box-sizing: border-box;
+   color: #333;
+   cursor: default;
+   outline: none;
+   padding: 8px 52px 8px 10px;
+   position: relative;
+   transition: all .2s ease
```

#### 1239. `bundles/bloxd.io/main.css` (Changed code · before: `L15891-L15893` → after: `L15638-L15639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15638-L15639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15638-L15639) · [Before (L15891-L15893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15891-L15893)

```diff
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection.CondensedSectionFriendRequests,
- .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection.CondensedSectionOnlineFriends {
-   background-color: rgba(57, 73, 128, .4)
+ .Dropdown-control:hover {
+   box-shadow: 0 1px 0 rgba(0, 0, 0, .06)
```

#### 1240. `bundles/bloxd.io/main.css` (Changed code · before: `L15896-L15897` → after: `L15642-L15653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15642-L15653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15642-L15653) · [Before (L15896-L15897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15896-L15897)

```diff
- .SocialBarContainer.Docked {
-   width: calc(var(--docked-width) + var(--notchLeft))
+ .Dropdown-arrow {
+   border-color: #999 transparent transparent;
+   border-style: solid;
+   border-width: 5px 5px 0;
+   content: " ";
+   display: block;
+   height: 0;
+   margin-top: -ceil(2.5);
+   position: absolute;
+   right: 10px;
+   top: 14px;
+   width: 0
```

#### 1241. `bundles/bloxd.io/main.css` (Changed code · before: `L15900-L15902` → after: `L15656-L15658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15656-L15658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15656-L15658) · [Before (L15900-L15902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15900-L15902)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar {
-   position: relative;
-   width: 100%
+ .is-open .Dropdown-arrow {
+   border-color: transparent transparent #999;
+   border-width: 0 5px 5px
```

#### 1242. `bundles/bloxd.io/main.css` (Changed code · before: `L15905-L15906` → after: `L15661-L15665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15661-L15665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15661-L15665) · [Before (L15905-L15906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15905-L15906)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner {
-   background-color: #1d2540;
+ .Dropdown-menu {
+   -webkit-overflow-scrolling: touch;
+   background-color: #fff;
+   border: 1px solid #ccc;
+   box-shadow: 0 1px 0 rgba(0, 0, 0, .06);
```

#### 1243. `bundles/bloxd.io/main.css` (Changed code · before: `L15908-L15911` → after: `L15667-L15668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15667-L15668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15667-L15668) · [Before (L15908-L15911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15908-L15911)

```diff
-   display: flex;
-   flex-direction: column;
-   height: 100%;
-   overflow-x: hidden;
+   margin-top: -1px;
+   max-height: 200px;
```

#### 1244. `bundles/bloxd.io/main.css` (Changed code · before: `L15913-L15932` → after: `L15670-L15673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15670-L15673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15670-L15673) · [Before (L15913-L15932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15913-L15932)

```diff
-   padding-left: var(--notchLeft);
-   pointer-events: auto;
-   position: relative;
-   scrollbar-color: #3c4b68 #1d2540;
-   scrollbar-width: thin;
-   z-index: 2
- }
- 
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
- }
- 
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner::-webkit-scrollbar-track {
-   background-color: #1d2540
- }
- ... (4 more removed lines; see GitHub link above)
+   position: absolute;
+   top: 100%;
+   width: 100%;
+   z-index: 1000
```

#### 1245. `bundles/bloxd.io/main.css` (Changed code · before: `L15935-L15937` → after: `L15676-L15680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15676-L15680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15676-L15680) · [Before (L15935-L15937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15935-L15937)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .PlayerRows .ProfilePreview,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriendsPlaceholderRow {
-   background-color: rgba(57, 73, 128, .4)
+ .Dropdown-menu .Dropdown-group>.Dropdown-title {
+   color: #333;
+   font-weight: 700;
+   padding: 8px 10px;
+   text-transform: capitalize
```

#### 1246. `bundles/bloxd.io/main.css` (Changed code · before: `L15940-L15942` → after: `L15683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15683) · [Before (L15940-L15942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15940-L15942)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection {
+ .Dropdown-option {
```

#### 1247. `bundles/bloxd.io/main.css` (Changed code · before: `L15944` → after: `L15685-L15688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15685-L15688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15685-L15688) · [Before (L15944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15944)

```diff
-   width: 100%
+   color: rgba(51, 51, 51, .8);
+   cursor: pointer;
+   display: block;
+   padding: 8px 10px
```

#### 1248. `bundles/bloxd.io/main.css` (Changed code · before: `L15947-L15953` → after: `L15691-L15693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15691-L15693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15691-L15693) · [Before (L15947-L15953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15947-L15953)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends+.SocialBarPeople,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends+.SocialBarSection,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople+.SocialBarPeople,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople+.SocialBarSection,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection+.SocialBarPeople,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection+.SocialBarSection {
-   border-top: .1rem solid hsla(0, 0%, 96%, .1)
+ .Dropdown-option:last-child {
+   border-bottom-left-radius: 2px;
+   border-bottom-right-radius: 2px
```

#### 1249. `bundles/bloxd.io/main.css` (Changed code · before: `L15956-L15962` → after: `L15696-L15699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15696-L15699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15696-L15699) · [Before (L15956-L15962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15956-L15962)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends+.SocialBarPeople>.SocialBarSection:first-child,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends+.SocialBarSection,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople+.SocialBarPeople>.SocialBarSection:first-child,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople+.SocialBarSection,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection+.SocialBarPeople>.SocialBarSection:first-child,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection+.SocialBarSection {
-   padding-top: .9rem
+ .Dropdown-option.is-selected,
+ .Dropdown-option:hover {
+   background-color: #f2f9fc;
+   color: #333
```

#### 1250. `bundles/bloxd.io/main.css` (Changed code · before: `L15965-L15973` → after: `L15702-L15707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15702-L15707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15702-L15707) · [Before (L15965-L15973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15965-L15973)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople {
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   min-height: 13.1rem;
-   overflow-x: hidden;
-   overflow-y: auto;
-   scrollbar-color: #3c4b68 #1d2540;
-   scrollbar-width: thin
+ .Dropdown-noresults {
+   box-sizing: border-box;
+   color: #ccc;
+   cursor: default;
+   display: block;
+   padding: 8px 10px
```

#### 1251. `bundles/bloxd.io/main.css` (Changed code · before: `L15976-L15978` → after: `L15710-L15715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15710-L15715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15710-L15715) · [Before (L15976-L15978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15976-L15978)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ .BloxdDropdownControl {
+   background-color: #3c4b68;
+   border-radius: 0;
+   color: #fff;
+   font-size: 1em;
+   padding-right: 6em
```

#### 1252. `bundles/bloxd.io/main.css` (Changed code · before: `L15981-L15982` → after: `L15718-L15721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15718-L15721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15718-L15721) · [Before (L15981-L15982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15981-L15982)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople::-webkit-scrollbar-track {
-   background-color: #1d2540
+ .BloxdDropdownControl.Dropdown-disabled {
+   color: #949494;
+   cursor: not-allowed;
+   opacity: .6
```

#### 1253. `bundles/bloxd.io/main.css` (Changed code · before: `L15985-L15987` → after: `L15724-L15727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15724-L15727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15724-L15727) · [Before (L15985-L15987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15985-L15987)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
+ .BloxdDropdownArrow {
+   border-color: #f6f6f6 transparent transparent;
+   top: 50%;
+   transform: translateY(-50%)
```

#### 1254. `bundles/bloxd.io/main.css` (Changed code · before: `L15990-L15992` → after: `L15730-L15731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15730-L15731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15730-L15731) · [Before (L15990-L15992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15990-L15992)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection {
-   flex: 0 0 auto;
-   padding-bottom: .9rem
+ .is-open .BloxdDropdownArrow {
+   border-color: transparent transparent #f6f6f6
```

#### 1255. `bundles/bloxd.io/main.css` (Changed code · before: `L15995-L15996` → after: `L15734-L15736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15734-L15736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15734-L15736) · [Before (L15995-L15996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15995-L15996)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarFooter {
-   margin-top: auto
+ .Dropdown-root {
+   position: relative;
+   white-space: nowrap
```

#### 1256. `bundles/bloxd.io/main.css` (Changed code · before: `L15999-L16001` → after: `L15739-L15764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15739-L15764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15739-L15764) · [Before (L15999-L16001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L15999-L16001)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarSameNetwork {
-   background-color: rgba(29, 208, 109, .1);
-   border-left: .2rem solid #1dd06d
+ .Dropdown-control {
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
+ ... (10 more added lines; see GitHub link above)
```

#### 1257. `bundles/bloxd.io/main.css` (Changed code · before: `L16004-L16005` → after: `L15767-L15769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15767-L15769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15767-L15769) · [Before (L16004-L16005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16004-L16005)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarSameNetwork .SocialSectionTitle {
-   color: #4ad98a
+ .Dropdown-control,
+ .Dropdown-control:hover {
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour)
```

#### 1258. `bundles/bloxd.io/main.css` (Changed code · before: `L16008-L16009` → after: `L15772-L15773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15772-L15773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15772-L15773) · [Before (L16008-L16009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16008-L16009)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarSameNetwork .SocialSectionTitleLabel .svg-inline--fa {
-   margin-right: .3rem
+ .Dropdown-menu {
+   margin-top: .1rem
```

#### 1259. `bundles/bloxd.io/main.css` (Changed code · before: `L16012-L16014` → after: `L15776-L15781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15776-L15781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15776-L15781) · [Before (L16012-L16014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16012-L16014)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarRecentPlayers .PlayerRows {
-   box-sizing: border-box;
-   padding: 0 .5rem
+ .BloxdDropdownMenu {
+   background-color: #3c4b68;
+   border-color: #101010;
+   color: #fff;
+   font-size: 1em;
+   max-height: 20rem
```

#### 1260. `bundles/bloxd.io/main.css` (Changed code · before: `L16017-L16022` → after: `L15784-L15787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15784-L15787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15784-L15787) · [Before (L16017-L16022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16017-L16022)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .TitleContainer {
-   align-items: flex-start;
-   box-sizing: border-box;
-   flex: 0 0 auto;
-   font-size: 2.6rem;
-   padding: calc(1rem + var(--notchTop)) .5rem .3rem .5rem
+ .Dropdown-option {
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 1261. `bundles/bloxd.io/main.css` (Changed code · before: `L16025-L16029` → after: `L15790-L15792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15790-L15792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15790-L15792) · [Before (L16025-L16029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16025-L16029)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentityTop {
-   align-items: flex-start;
-   display: flex;
-   gap: .5rem;
-   justify-content: space-between
+ .Dropdown-option,
+ .Dropdown-option:hover {
+   color: #fff
```

#### 1262. `bundles/bloxd.io/main.css` (Changed code · before: `L16032-L16035` → after: `L15795-L15796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15795-L15796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15795-L15796) · [Before (L16032-L16035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16032-L16035)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentityTop .TitleContainer {
-   flex: 0 1 auto;
-   min-width: 0;
-   padding-right: .4rem
+ .Dropdown-option:hover {
+   background-color: transparent
```

#### 1263. `bundles/bloxd.io/main.css` (Changed code · before: `L16038-L16039` → after: `L15799-L15802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15799-L15802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15799-L15802) · [Before (L16038-L16039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16038-L16039)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentityTop .NotificationBellContainer {
-   padding: calc(1.3rem + var(--notchTop)) .5rem 0 0
+ @media(hover:hover) {
+   .Dropdown-option:hover {
+     background-color: rgba(57, 73, 128, .6)
+   }
```

#### 1264. `bundles/bloxd.io/main.css` (Changed code · before: `L16042-L16043` → after: `L15805-L15806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15805-L15806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15805-L15806) · [Before (L16042-L16043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16042-L16043)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialSectionTitle {
-   padding: 0 .5rem .4rem
+ .Dropdown-option.pad-focused {
+   background-color: rgba(57, 73, 128, .6)
```

#### 1265. `bundles/bloxd.io/main.css` (Changed code · before: `L16046-L16047` → after: `L15809-L15812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15809-L15812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15809-L15812) · [Before (L16046-L16047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16046-L16047)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .OwnProfilePreview {
-   flex: 0 0 auto
+ @media(hover:none) {
+   .Dropdown-option:active {
+     background-color: rgba(57, 73, 128, .6)
+   }
```

#### 1266. `bundles/bloxd.io/main.css` (Changed code · before: `L16050-L16051` → after: `L15815-L15817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15815-L15817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15815-L15817) · [Before (L16050-L16051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16050-L16051)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentity {
-   padding-bottom: 0
+ .Dropdown-option.is-selected {
+   background-color: #394980;
+   color: #82b3f5
```

#### 1267. `bundles/bloxd.io/main.css` (Changed code · before: `L16054-L16058` → after: `L15820-L15821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15820-L15821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15820-L15821) · [Before (L16054-L16058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16054-L16058)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection {
-   display: flex;
-   flex: 0 0 auto;
-   flex-direction: column;
-   width: 100%
+ .Dropdown-placeholder {
+   width: 5rem
```

#### 1268. `bundles/bloxd.io/main.css` (Changed code · before: `L16061-L16062` → after: `L15824-L15828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15824-L15828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15824-L15828) · [Before (L16061-L16062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16061-L16062)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection .PartyBar {
-   padding: 0 .5rem
+ .BloxdDropdownControl.BloxdDropdownCompact {
+   color: #d2d2d2;
+   font-size: .75rem;
+   overflow: visible;
+   padding: .15rem 1.5rem .15rem .5rem
```

#### 1269. `bundles/bloxd.io/main.css` (Changed code · before: `L16065-L16067` → after: `L15831-L15836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15831-L15836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15831-L15836) · [Before (L16065-L16067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16065-L16067)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection:has(.PartyInformation) {
-   background-color: rgba(155, 57, 213, .1);
-   border-left: .2rem solid #9b39d5
+ @media(pointer:coarse) {
+   .BloxdDropdownControl.BloxdDropdownCompact:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) max(.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 1270. `bundles/bloxd.io/main.css` (Changed code · before: `L16070-L16071` → after: `L15839-L15840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15839-L15840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15839-L15840) · [Before (L16070-L16071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16070-L16071)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection:has(.PartyInformation) .SocialSectionTitle {
-   color: #cd9cea
+ .BloxdDropdownControl.BloxdDropdownCompact .Dropdown-placeholder {
+   width: auto
```

#### 1271. `bundles/bloxd.io/main.css` (Changed code · before: `L16074-L16075` → after: `L15843-L15844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15843-L15844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15843-L15844) · [Before (L16074-L16075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16074-L16075)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection:has(.PartyInformation) .PartyInformationMembers {
-   max-height: none
+ .BloxdDropdownControl.BloxdDropdownCompact .Dropdown-arrow {
+   right: .5rem
```

#### 1272. `bundles/bloxd.io/main.css` (Changed code · before: `L16078-L16079` → after: `L15847-L15851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15847-L15851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15847-L15851) · [Before (L16078-L16079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16078-L16079)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPlayWithFriends {
-   padding-inline: .5rem
+ .BloxdDropdownControl.BloxdDropdownPlain {
+   background-image: none;
+   border-radius: 0;
+   overflow: visible;
+   text-shadow: none
```

#### 1273. `bundles/bloxd.io/main.css` (Changed code · before: `L16082-L16085` → after: `L15854-L15856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15854-L15856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15854-L15856) · [Before (L16082-L16085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16082-L16085)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPlayWithFriends .PlayWithFriendsButton {
-   font-size: 1.3rem;
-   justify-content: center;
-   width: 100%
+ .BloxdDropdownControl.BloxdDropdownPlain,
+ .BloxdDropdownControl.BloxdDropdownPlain:hover {
+   box-shadow: none
```

#### 1274. `bundles/bloxd.io/main.css` (Changed code · before: `L16088-L16094` → after: `L15859-L15860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15859-L15860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15859-L15860) · [Before (L16088-L16094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16088-L16094)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody {
-   align-items: flex-start;
-   box-sizing: border-box;
-   display: flex;
-   flex: 0 0 auto;
-   flex-direction: column;
-   width: 100%
+ .BloxdDropdownControl.BloxdDropdownPlain .svg-inline--fa path {
+   stroke: none
```

#### 1275. `bundles/bloxd.io/main.css` (Changed code · before: `L16097` → after: `L15863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15863) · [Before (L16097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16097)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarHiddenLocationWarningContainer {
+ .BloxdDropdownControl.BloxdDropdownPlain .Dropdown-placeholder {
```

#### 1276. `bundles/bloxd.io/main.css` (Changed code · before: `L16100-L16102` → after: `L15866-L15867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15866-L15867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15866-L15867) · [Before (L16100-L16102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16100-L16102)

```diff
-   justify-content: center;
-   padding-bottom: .5rem;
-   width: 100%
+   gap: .6rem;
+   width: auto
```

#### 1277. `bundles/bloxd.io/main.css` (Changed code · before: `L16105-L16118` → after: `L15870-L15871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15870-L15871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15870-L15871) · [Before (L16105-L16118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16105-L16118)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarHiddenLocationWarningContainer .SocialBarHiddenLocationWarning {
-   align-items: stretch;
-   background-color: rgba(255, 185, 20, .4);
-   display: flex;
-   justify-content: center;
-   max-width: 100%
- }
- 
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarHiddenLocationWarningContainer .SocialBarHiddenLocationWarning .SocialBarHiddenLocationWarningIcon {
-   align-items: center;
-   background-color: rgba(255, 185, 20, .4);
-   display: flex;
-   justify-content: center;
-   padding: .5rem 1rem
+ .BloxdDropdownControl.BloxdDropdownPlain .Dropdown-arrow-wrapper {
+   display: none
```

#### 1278. `bundles/bloxd.io/main.css` (Changed code · before: `L16121-L16123` → after: `L15874-L15878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15874-L15878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15874-L15878) · [Before (L16121-L16123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16121-L16123)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarHiddenLocationWarningContainer .SocialBarHiddenLocationWarning .SocialBarHiddenLocationWarningText {
-   min-width: 0;
-   padding: .3rem .5rem
+ .BloxdDropdownMenu.BloxdDropdownCompactMenu {
+   font-size: .75rem;
+   min-width: 100%;
+   right: 0;
+   width: max-content
```

#### 1279. `bundles/bloxd.io/main.css` (Changed code · before: `L16126` → after: `L15881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15881) · [Before (L16126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16126)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarLoadingContainer {
+ .BloxdDropdownMenu.BloxdDropdownCompactMenu .Dropdown-option {
```

#### 1280. `bundles/bloxd.io/main.css` (Changed code · before: `L16129-L16132` → after: `L15884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15884) · [Before (L16129-L16132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16129-L16132)

```diff
-   font-size: 2rem;
-   justify-content: center;
-   padding: 1rem 0;
-   width: 100%
+   padding: .3rem .5rem
```

#### 1281. `bundles/bloxd.io/main.css` (Changed code · before: `L16135-L16138` → after: `L15887-L15892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15887-L15892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15887-L15892) · [Before (L16135-L16138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16135-L16138)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarEmpty {
-   font-size: 1.1rem;
-   opacity: .5;
-   padding: .3rem .5rem
+ @media(pointer:coarse) {
+   .BloxdDropdownMenu.BloxdDropdownCompactMenu .Dropdown-option {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 1282. `bundles/bloxd.io/main.css` (Changed code · before: `L16141-L16145` → after: `L15895-L15896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15895-L15896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15895-L15896) · [Before (L16141-L16145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16141-L16145)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarNetworkPlayers {
-   box-sizing: border-box;
-   flex: 0 0 auto;
-   padding: 0 .5rem;
-   width: 100%
+ .BloxdDropdownWrapper {
+   display: contents
```

#### 1283. `bundles/bloxd.io/main.css` (Changed code · before: `L16148-L16149` → after: `L15899-L15901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15899-L15901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15899-L15901) · [Before (L16148-L16149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16148-L16149)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriendsHeader {
-   padding-bottom: 0
+ .BloxdDropdownWrapper .Dropdown-control:focus-visible {
+   outline: 2px solid #ffb914;
+   outline-offset: -2px
```

#### 1284. `bundles/bloxd.io/main.css` (Changed code · before: `L16152-L16153` → after: `L15904-L15905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15904-L15905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15904-L15905) · [Before (L16152-L16153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16152-L16153)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriendsHeader.SocialBarFriendsHeaderAlone {
-   padding-bottom: .9rem
+ .BloxdDropdownWrapper .Dropdown-option.KeyboardActiveOption {
+   background-color: rgba(57, 73, 128, .6)
```

#### 1285. `bundles/bloxd.io/main.css` (Changed code · before: `L16156-L16159` → after: `L15908-L15909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15908-L15909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15908-L15909) · [Before (L16156-L16159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16156-L16159)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends {
-   flex: 0 0 auto;
-   overflow: hidden;
-   padding: .5rem
+ .BloxdDropdownWrapper.RevealsOnOpen .Dropdown-menu {
+   scroll-margin-bottom: calc(var(--notchBottom) + .5rem)
```

#### 1286. `bundles/bloxd.io/main.css` (Changed code · before: `L16162-L16167` → after: `L15912-L15920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15912-L15920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15912-L15920) · [Before (L16162-L16167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16162-L16167)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends .SocialBarFriendsEmptyButton {
-   align-items: center;
-   display: flex;
-   font-size: 1rem;
-   gap: .4rem;
-   padding: .4rem 1rem
+ .BloxdDropdownWrapper.RevealsOnOpen .Dropdown-root.is-open:after {
+   content: "";
+   height: calc(20.6rem + var(--notchBottom));
+   left: 0;
+   pointer-events: none;
+   position: absolute;
+   top: 100%;
+   visibility: hidden;
+   width: 1px
```

#### 1287. `bundles/bloxd.io/main.css` (Changed code · before: `L16170-L16172` → after: `L15923-L15927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15923-L15927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15923-L15927) · [Before (L16170-L16172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16170-L16172)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsAddOnly {
-   display: flex;
-   justify-content: center
+ @keyframes friendGiftPickerMenuPop {
+   0% {
+     opacity: 0;
+     transform: translateY(-.4rem)
+   }
```

#### 1288. `bundles/bloxd.io/main.css` (Changed code · before: `L16175` → after: `L15930-L15931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15930-L15931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15930-L15931) · [Before (L16175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16175)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsAddOnly .SocialBarFriendsAddButtons {
+ .FriendGiftPicker {
+   --pickerHeight: 4rem;
```

#### 1289. `bundles/bloxd.io/main.css` (Changed code · before: `L16179-L16184` → after: `L15935-L15937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15935-L15937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15935-L15937) · [Before (L16179-L16184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16179-L16184)

```diff
-   gap: .6rem
- }
- 
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty {
-   align-content: start;
-   display: grid
+   gap: .3rem;
+   min-width: 0;
+   position: relative
```

#### 1290. `bundles/bloxd.io/main.css` (Changed code · before: `L16187-L16189` → after: `L15940-L15943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15940-L15943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15940-L15943) · [Before (L16187-L16189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16187-L16189)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsEmptyMessage,
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows {
-   grid-area: 1/1
+ @media(pointer:coarse) {
+   .FriendGiftPicker {
+     gap: .8rem
+   }
```

#### 1291. `bundles/bloxd.io/main.css` (Changed code · before: `L16192` → after: `L15946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15946) · [Before (L16192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16192)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows {
+ .FriendGiftPicker .FriendGiftPickerBox {
```

#### 1292. `bundles/bloxd.io/main.css` (Changed code · before: `L16194-L16197` → after: `L15948-L15949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15948-L15949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15948-L15949) · [Before (L16194-L16197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16194-L16197)

```diff
-   flex-direction: column;
-   gap: .5rem;
-   -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, .6), transparent);
-   mask-image: linear-gradient(180deg, rgba(0, 0, 0, .6), transparent)
+   min-width: 0;
+   position: relative
```

#### 1293. `bundles/bloxd.io/main.css` (Changed code · before: `L16200` → after: `L15952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15952) · [Before (L16200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16200)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow {
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger {
```

#### 1294. `bundles/bloxd.io/main.css` (Changed code · before: `L16202` → after: `L15954-L15957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15954-L15957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15954-L15957) · [Before (L16202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16202)

```diff
-   border-radius: 0;
+   background: none;
+   background-color: #2e3a66;
+   border: .2rem solid #3c4b68;
+   box-sizing: content-box;
```

#### 1295. `bundles/bloxd.io/main.css` (Changed code · before: `L16206-L16207` → after: `L15968-L15977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15968-L15977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15968-L15977) · [Before (L16206-L16207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16206-L16207)

```diff
-   height: 2.7rem;
-   padding: 0 .5rem
+   height: var(--pickerHeight);
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   min-width: 0;
+   padding: 0 1rem;
+   text-align: inherit;
+   text-align: left;
+   text-shadow: inherit;
+   text-transform: inherit
```

#### 1296. `bundles/bloxd.io/main.css` (Changed code · before: `L16210-L16214` → after: `L15980-L15982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15980-L15982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15980-L15982) · [Before (L16210-L16214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16210-L16214)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow .SocialBarFriendsPlaceholderAvatar {
-   background-color: hsla(0, 0%, 96%, .12);
-   flex: 0 0 auto;
-   height: 1.8rem;
-   width: 1.8rem
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger:focus-visible {
+   outline: .3rem solid #fff;
+   outline-offset: -.3rem
```

#### 1297. `bundles/bloxd.io/main.css` (Changed code · before: `L16217-L16221` → after: `L15985-L15988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15985-L15988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15985-L15988) · [Before (L16217-L16221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16217-L16221)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow .SocialBarFriendsPlaceholderLines {
-   display: flex;
-   flex: 1 1 auto;
-   flex-direction: column;
-   gap: .35rem
+ @media(hover:hover) {
+   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger:not(:disabled):hover {
+     border-color: rgba(255, 185, 20, .6)
+   }
```

#### 1298. `bundles/bloxd.io/main.css` (Changed code · before: `L16224-L16227` → after: `L15991-L15992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15991-L15992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15991-L15992) · [Before (L16224-L16227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16224-L16227)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow .SocialBarFriendsPlaceholderLines .SocialBarFriendsPlaceholderLine {
-   background-color: hsla(0, 0%, 96%, .12);
-   height: .5rem;
-   width: 55%
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger:not(:disabled).pad-focused {
+   border-color: rgba(255, 185, 20, .6)
```

#### 1299. `bundles/bloxd.io/main.css` (Changed code · before: `L16230-L16231` → after: `L15995-L15998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15995-L15998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L15995-L15998) · [Before (L16230-L16231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16230-L16231)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow .SocialBarFriendsPlaceholderLines .SocialBarFriendsPlaceholderLine+.SocialBarFriendsPlaceholderLine {
-   width: 35%
+ @media(hover:none) {
+   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger:not(:disabled):active {
+     border-color: rgba(255, 185, 20, .6)
+   }
```

#### 1300. `bundles/bloxd.io/main.css` (Changed code · before: `L16234-L16242` → after: `L16001-L16003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16001-L16003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16001-L16003) · [Before (L16234-L16242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16234-L16242)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsEmptyMessage {
-   align-items: stretch;
-   align-self: center;
-   display: flex;
-   flex-direction: column;
-   gap: .6rem;
-   padding: .5rem;
-   position: relative;
-   text-align: center
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger.FriendGiftPickerChosen,
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger.FriendGiftPickerOpen {
+   border-color: #ffb914
```

#### 1301. `bundles/bloxd.io/main.css` (Changed code · before: `L16245-L16247` → after: `L16006-L16007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16006-L16007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16006-L16007) · [Before (L16245-L16247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16245-L16247)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsEmptyMessage .SocialBarFriendsEmptyText {
-   color: #d2d2d2;
-   font-size: 1rem
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger.FriendGiftPickerPulse {
+   animation: storeSearchPulse .5s ease-in-out 3
```

#### 1302. `bundles/bloxd.io/main.css` (Changed code · before: `L16250-L16254` → after: `L16010-L16012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16010-L16012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16010-L16012) · [Before (L16250-L16254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16250-L16254)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter {
-   box-sizing: border-box;
-   flex: 0 0 auto;
-   padding-bottom: calc(.8rem + var(--notchBottom));
-   width: 100%
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger:disabled {
+   color: #949494;
+   cursor: default
```

#### 1303. `bundles/bloxd.io/main.css` (Changed code · before: `L16257-L16259` → after: `L16015-L16018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16015-L16018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16015-L16018) · [Before (L16257-L16259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16257-L16259)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions {
-   flex: 0 0 auto;
-   width: 100%
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger .FriendGiftPickerIcon {
+   color: #ffb914;
+   flex-shrink: 0;
+   font-size: 1.4rem
```

#### 1304. `bundles/bloxd.io/main.css` (Changed code · before: `L16262-L16269` → after: `L16021-L16026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16021-L16026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16021-L16026) · [Before (L16262-L16269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16262-L16269)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner {
-   align-items: stretch;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   padding: 0 .5rem .6rem;
-   width: 100%
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger .FriendGiftPickerLabel {
+   flex: 1 1 auto;
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 1305. `bundles/bloxd.io/main.css` (Changed code · before: `L16272-L16277` → after: `L16029-L16030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16029-L16030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16029-L16030) · [Before (L16272-L16277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16272-L16277)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow {
-   align-items: stretch;
-   display: flex;
-   gap: .5rem;
-   min-width: 0;
-   position: relative
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger:not(.FriendGiftPickerChosen) .FriendGiftPickerLabel {
+   color: #f6f6f6
```

#### 1306. `bundles/bloxd.io/main.css` (Changed code · before: `L16280-L16285` → after: `L16033-L16038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16033-L16038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16033-L16038) · [Before (L16280-L16285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16280-L16285)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow .SocialBarShopDealTag {
-   bottom: calc(100% - .6rem);
-   pointer-events: none;
-   position: absolute;
-   right: 0;
-   z-index: 2
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger .FriendGiftPickerAvatar {
+   flex-shrink: 0;
+   font-size: 1.75rem;
+   height: 2.6rem;
+   position: relative;
+   width: 2.6rem
```

#### 1307. `bundles/bloxd.io/main.css` (Changed code · before: `L16288-L16293` → after: `L16041-L16044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16041-L16044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16041-L16044) · [Before (L16288-L16293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16288-L16293)

```diff
- @supports(overflow-x:clip) {
-   @media(pointer:coarse) {
-     .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow:not(:empty) {
-       margin-bottom: max(0px, (44px - 2.4rem)/2 - .5rem)
-     }
-   }
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger .FriendGiftPickerLoader {
+   flex-shrink: 0;
+   font-size: 1.4rem;
+   width: 1em
```

#### 1308. `bundles/bloxd.io/main.css` (Changed code · before: `L16296-L16300` → after: `L16047-L16051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16047-L16051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16047-L16051) · [Before (L16296-L16300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16296-L16300)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow .SocialBarActionButton {
-   flex: 1 1;
-   font-size: 1rem;
-   min-width: 0;
-   position: relative
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger .FriendGiftPickerChevron {
+   color: #d2d2d2;
+   flex-shrink: 0;
+   font-size: 1.4rem;
+   transition: transform .15s
```

#### 1309. `bundles/bloxd.io/main.css` (Changed code · before: `L16303-L16320` → after: `L16054-L16055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16054-L16055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16054-L16055) · [Before (L16303-L16320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16303-L16320)

```diff
- @supports(overflow-x:clip) {
-   @media(pointer:coarse) {
-     .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow .SocialBarActionButton:before {
-       content: "";
-       inset: min(0px, (100% - 44px)/2) max(.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-       position: absolute
-     }
-   }
- }
- 
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionButton {
-   align-items: center;
-   box-sizing: border-box;
-   display: flex;
-   font-size: 1.2rem;
-   gap: .5rem;
- ... (2 more removed lines; see GitHub link above)
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerTrigger.FriendGiftPickerOpen .FriendGiftPickerChevron {
+   transform: rotate(180deg)
```

#### 1310. `bundles/bloxd.io/main.css` (Changed code · before: `L16323-L16326` → after: `L16058-L16077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16058-L16077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16058-L16077) · [Before (L16323-L16326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16323-L16326)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionButton:not(.NewButton) {
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerClear {
+   background: none;
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   color: #d2d2d2;
+   cursor: pointer;
+   flex-shrink: 0;
+   font: inherit;
+   font-size: 1.4rem;
+   height: var(--pickerHeight);
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   padding: 0;
+   position: relative;
+ ... (4 more added lines; see GitHub link above)
```

#### 1311. `bundles/bloxd.io/main.css` (Changed code · before: `L16329-L16331` → after: `L16080-L16084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16080-L16084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16080-L16084) · [Before (L16329-L16331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16329-L16331)

```diff
- @supports(overflow-x:clip) {
-   .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionButton:not(.NewButton) {
-     overflow-x: clip
+ @media(pointer:coarse) {
+   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerClear:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
```

#### 1312. `bundles/bloxd.io/main.css` (Changed code · before: `L16335-L16337` → after: `L16088-L16090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16088-L16090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16088-L16090) · [Before (L16335-L16337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16335-L16337)

```diff
- @supports not (overflow-x:clip) {
-   .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionButton:not(.NewButton) {
-     overflow-y: hidden
+ @media(hover:hover) {
+   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerClear:hover {
+     color: #fff
```

#### 1313. `bundles/bloxd.io/main.css` (Changed code · before: `L16341-L16353` → after: `L16094-L16095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16094-L16095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16094-L16095) · [Before (L16341-L16353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16341-L16353)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarShopButton .SocialBarShopDot {
-   background-color: #e94646;
-   height: .6rem;
-   pointer-events: none;
-   position: absolute;
-   right: .3rem;
-   top: .3rem;
-   width: .6rem
- }
- 
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarShopButton .SocialBarShopDot.SocialBarShopDotLow {
-   bottom: .3rem;
-   top: auto
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerClear.pad-focused {
+   color: #fff
```

#### 1314. `bundles/bloxd.io/main.css` (Changed code · before: `L16356-L16358` → after: `L16098-L16101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16098-L16101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16098-L16101) · [Before (L16356-L16358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16356-L16358)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow.SocialBarActionsRowDeal .SocialBarActionButton {
-   height: auto;
-   min-height: 3.1rem
+ @media(hover:none) {
+   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerClear:active {
+     color: #fff
+   }
```

#### 1315. `bundles/bloxd.io/main.css` (Changed code · before: `L16361-L16362` → after: `L16104-L16108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16104-L16108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16104-L16108) · [Before (L16361-L16362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16361-L16362)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarShopButton .SocialBarShopLabel {
-   align-items: center;
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu {
+   background-color: #3c4b68;
+   border: .2rem solid #101010;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   box-sizing: border-box;
```

#### 1316. `bundles/bloxd.io/main.css` (Changed code · before: `L16365-L16367` → after: `L16111-L16119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16111-L16119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16111-L16119) · [Before (L16365-L16367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16365-L16367)

```diff
-   gap: .1rem;
-   line-height: 1.1;
-   min-width: 0
+   max-height: min(var(--menuRoom, 100vh), 23.2rem);
+   overflow-y: auto;
+   overscroll-behavior: contain;
+   padding: .4rem;
+   position: fixed;
+   scrollbar-color: #3c4b68 #171d33;
+   scrollbar-width: thin;
+   visibility: hidden;
+   z-index: 22
```

#### 1317. `bundles/bloxd.io/main.css` (Changed code · before: `L16370-L16373` → after: `L16122-L16124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16122-L16124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16122-L16124) · [Before (L16370-L16373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16370-L16373)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarShopButton .SocialBarShopLabel .SocialBarShopLine {
-   align-items: center;
-   display: flex;
-   gap: .5rem
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 1318. `bundles/bloxd.io/main.css` (Changed code · before: `L16376-L16379` → after: `L16127-L16128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16127-L16128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16127-L16128) · [Before (L16376-L16379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16376-L16379)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarDealChipRow {
-   display: flex;
-   justify-content: flex-end;
-   margin-top: .3rem
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu::-webkit-scrollbar-track {
+   background-color: #171d33
```

#### 1319. `bundles/bloxd.io/main.css` (Changed code · before: `L16382-L16386` → after: `L16131-L16133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16131-L16133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16131-L16133) · [Before (L16382-L16386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16382-L16386)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarDealChipRow .SocialBarDealChipButton {
-   background: none;
-   border: none;
-   cursor: pointer;
-   padding: 0
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 1320. `bundles/bloxd.io/main.css` (Changed code · before: `L16390-L16393` → after: `L16137-L16138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16137-L16138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16137-L16138) · [Before (L16390-L16393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16390-L16393)

```diff
-   .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarDealChipRow .SocialBarDealChipButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
+   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu {
+     max-height: min(var(--menuRoom, 100vh), 242px + 1.2rem)
```

#### 1321. `bundles/bloxd.io/main.css` (Changed code · before: `L16397-L16398` → after: `L16142-L16144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16142-L16144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16142-L16144) · [Before (L16397-L16398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16397-L16398)

```diff
- .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .HomeLinkButtons {
-   padding: 0 .5rem
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu.FriendGiftPickerMenuPlaced {
+   animation: friendGiftPickerMenuPop .15s ease-out;
+   visibility: visible
```

#### 1322. `bundles/bloxd.io/main.css` (Changed code · before: `L16401-L16402` → after: `L16147-L16148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16147-L16148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16147-L16148) · [Before (L16401-L16402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16401-L16402)

```diff
- .OwnProfilePreview {
-   align-items: stretch;
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption {
+   align-items: center;
```

#### 1323. `bundles/bloxd.io/main.css` (Changed code · before: `L16405-L16406` → after: `L16152-L16156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16152-L16156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16152-L16156) · [Before (L16405-L16406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16405-L16406)

```diff
-   flex-direction: column;
-   margin: .8rem .5rem
+   flex-shrink: 0;
+   font-size: 1.3rem;
+   min-height: 4rem;
+   overflow: hidden;
+   padding: .2rem .6rem
```

#### 1324. `bundles/bloxd.io/main.css` (Changed code · before: `L16409-L16411` → after: `L16159-L16162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16159-L16162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16159-L16162) · [Before (L16409-L16411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16409-L16411)

```diff
- .OwnProfilePreview .OwnProfilePreviewTop {
-   align-items: stretch;
-   display: flex;
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption .ProfilePreview {
+   align-items: center;
+   flex: 1 1 auto;
+   font-size: inherit;
```

#### 1325. `bundles/bloxd.io/main.css` (Changed code · before: `L16415-L16419` → after: `L16166-L16167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16166-L16167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16166-L16167) · [Before (L16415-L16419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16415-L16419)

```diff
- .OwnProfilePreview .OwnProfilePreviewCardWithEdit {
-   align-items: stretch;
-   display: flex;
-   flex: 1 1 auto;
-   min-width: 0
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption .ProfilePreview .ProfilePicture {
+   font-size: .8em
```

#### 1326. `bundles/bloxd.io/main.css` (Changed code · before: `L16422-L16426` → after: `L16170-L16172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16170-L16172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16170-L16172) · [Before (L16422-L16426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16422-L16426)

```diff
- .OwnProfilePreview .OwnProfilePreviewEditColumn {
-   display: flex;
-   flex: none;
-   flex-direction: column;
-   width: max(1.6rem, 24px)
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption:focus-visible {
+   outline: .3rem solid #fff;
+   outline-offset: -.3rem
```

#### 1327. `bundles/bloxd.io/main.css` (Changed code · before: `L16429-L16433` → after: `L16175-L16178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16175-L16178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16175-L16178) · [Before (L16429-L16433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16429-L16433)

```diff
- .OwnProfilePreview .OwnProfilePreviewEditSlot {
-   align-items: center;
-   display: flex;
-   height: 3.24rem;
-   justify-content: center
+ @media(hover:hover) {
+   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption:hover {
+     background-color: rgba(57, 73, 128, .6)
+   }
```

#### 1328. `bundles/bloxd.io/main.css` (Changed code · before: `L16436-L16439` → after: `L16181-L16187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16181-L16187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16181-L16187) · [Before (L16436-L16439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16436-L16439)

```diff
- @media(pointer:coarse) {
-   .OwnProfilePreview .OwnProfilePreviewEditSlot {
-     height: max(3.24rem, 44px);
-     position: relative
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption.pad-focused {
+   background-color: rgba(57, 73, 128, .6)
+ }
+ 
+ @media(hover:none) {
+   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption:active {
+     background-color: rgba(57, 73, 128, .6)
```

#### 1329. `bundles/bloxd.io/main.css` (Changed code · before: `L16442-L16445` → after: `L16191-L16201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16191-L16201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16191-L16201) · [Before (L16442-L16445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16442-L16445)

```diff
-   .OwnProfilePreview .OwnProfilePreviewEditSlot:before {
-     content: "";
-     inset: 0 0 0 min(0px, 100% - 44px);
-     position: absolute
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption.FriendGiftPickerOptionSelected {
+   background-color: rgba(255, 185, 20, .15)
+ }
+ 
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption.FriendGiftPickerOptionPending {
+   min-height: var(--friendRowHeight, 4rem)
+ }
+ 
+ @media(pointer:coarse) {
+   .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerOption {
+     min-height: 44px
```

#### 1330. `bundles/bloxd.io/main.css` (Changed code · before: `L16449-L16453` → after: `L16205-L16215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16205-L16215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16205-L16215) · [Before (L16449-L16453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16449-L16453)

```diff
- .OwnProfilePreview .OwnProfilePreviewEdit {
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
+ .FriendGiftPicker .FriendGiftPickerBox .FriendGiftPickerMenu .FriendGiftPickerEmpty {
+   align-items: center;
+   color: #d2d2d2;
+   display: flex;
+   font-size: 1.3rem;
+   gap: .6rem;
+   padding: .8rem
+ }
+ 
+ .TextLinkButton.FriendGiftPickerTypeName {
+   align-self: flex-start;
```

#### 1331. `bundles/bloxd.io/main.css` (Changed code · before: `L16458-L16465` → after: `L16218-L16226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16218-L16226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16218-L16226) · [Before (L16458-L16465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16458-L16465)

```diff
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit;
-   transition: color .2s, background-color .2s
+   font-weight: 600
+ }
+ 
+ @media(pointer:coarse) {
+   .TextLinkButton.FriendGiftPickerTypeName:before {
+     content: "";
+     inset: max(-1*0.8rem, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2) min(min(0px, (100% - 44px)/2), 100% - 44px - max(-1 * .8rem, min(0px, (100% - 44px)/2)));
+     position: absolute
+   }
```

#### 1332. `bundles/bloxd.io/main.css` (Changed code · before: `L16469-L16471` → after: `L16230-L16231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16230-L16231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16230-L16231) · [Before (L16469-L16471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16469-L16471)

```diff
-   .OwnProfilePreview .OwnProfilePreviewEdit:hover {
-     background-color: rgba(57, 73, 128, .6);
-     color: #fff
+   .TextLinkButton.FriendGiftPickerTypeName:hover {
+     color: #f6f6f6
```

#### 1333. `bundles/bloxd.io/main.css` (Changed code · before: `L16475-L16477` → after: `L16235-L16236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16235-L16236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16235-L16236) · [Before (L16475-L16477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16475-L16477)

```diff
- .OwnProfilePreview .OwnProfilePreviewEdit.pad-focused {
-   background-color: rgba(57, 73, 128, .6);
-   color: #fff
+ .TextLinkButton.FriendGiftPickerTypeName.pad-focused {
+   color: #f6f6f6
```

#### 1334. `bundles/bloxd.io/main.css` (Changed code · before: `L16481-L16483` → after: `L16240-L16241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16240-L16241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16240-L16241) · [Before (L16481-L16483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16481-L16483)

```diff
-   .OwnProfilePreview .OwnProfilePreviewEdit:active {
-     background-color: rgba(57, 73, 128, .6);
-     color: #fff
+   .TextLinkButton.FriendGiftPickerTypeName:active {
+     color: #f6f6f6
```

#### 1335. `bundles/bloxd.io/main.css` (Changed code · before: `L16487-L16490` → after: `L16245-L16249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16245-L16249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16245-L16249) · [Before (L16487-L16490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16487-L16490)

```diff
- .OwnProfilePreview .OwnProfilePreviewEdit[data-pressing] {
-   background-color: #3c4b68;
-   color: #ffb914;
-   transition: none
+ .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn,
+ .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker {
+   flex: 1 1;
+   max-width: 30rem;
+   min-width: 0
```

#### 1336. `bundles/bloxd.io/main.css` (Changed code · before: `L16493-L16499` → after: `L16252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16252) · [Before (L16493-L16499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16493-L16499)

```diff
- .OwnProfilePreview .OwnProfilePreviewSettingsButton {
-   align-items: center;
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   box-sizing: border-box;
-   color: inherit;
+ .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn {
```

#### 1337. `bundles/bloxd.io/main.css` (Changed code · before: `L16501-L16512` → after: `L16254-L16255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16254-L16255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16254-L16255) · [Before (L16501-L16512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16501-L16512)

```diff
-   flex: none;
-   font: inherit;
-   font-size: 1.1rem;
-   justify-content: flex-end;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0 .55rem 0 0;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit;
-   width: calc(max(1.6rem, 24px) + .55rem)
+   flex-direction: column;
+   gap: .3rem
```

#### 1338. `bundles/bloxd.io/main.css` (Changed code · before: `L16516-L16521` → after: `L16259-L16260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16259-L16260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16259-L16260) · [Before (L16516-L16521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16516-L16521)

```diff
-   .OwnProfilePreview .OwnProfilePreviewSettingsButton {
-     box-sizing: border-box;
-     justify-content: center;
-     min-height: 44px;
-     min-width: 44px;
-     padding-right: 0
+   .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn {
+     gap: .8rem
```

#### 1339. `bundles/bloxd.io/main.css` (Changed code · before: `L16525-L16528` → after: `L16264-L16266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16264-L16266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16264-L16266) · [Before (L16525-L16528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16525-L16528)

```diff
- .OwnProfilePreview .OwnProfilePreviewSettingsButton {
-   color: #adadad;
-   cursor: pointer;
-   transition: color .2s, background-color .2s
+ .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .StoreRecipientSearch {
+   flex: 0 0 auto;
+   max-width: none
```

#### 1340. `bundles/bloxd.io/main.css` (Changed code · before: `L16531-L16534` → after: `L16269-L16299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16269-L16299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16269-L16299) · [Before (L16531-L16534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16531-L16534)

```diff
- @media(hover:hover) {
-   .OwnProfilePreview .OwnProfilePreviewSettingsButton:hover {
-     background-color: rgba(57, 73, 128, .6);
-     color: #f6f6f6
+ .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn,
+ .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker {
+   --pickerHeight: calc(var(--stripHeight) - (var(--stripPad) + var(--stripBorder))*2);
+   align-items: center;
+   flex-direction: row;
+   gap: 1rem;
+   height: var(--pickerHeight);
+   max-width: 44rem
+ }
+ 
+ .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .FriendGiftPickerBox,
+ .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .StoreRecipientSearch,
+ .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker .FriendGiftPickerBox,
+ .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker .StoreRecipientSearch {
+   flex: 1 1 auto
+ }
+ ... (15 more added lines; see GitHub link above)
```

#### 1341. `bundles/bloxd.io/main.css` (Changed code · before: `L16538-L16540` → after: `L16303-L16307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16303-L16307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16303-L16307) · [Before (L16538-L16540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16538-L16540)

```diff
- .OwnProfilePreview .OwnProfilePreviewSettingsButton.pad-focused {
-   background-color: rgba(57, 73, 128, .6);
-   color: #f6f6f6
+ .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .FriendGiftPickerBox,
+ .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .StoreRecipientSearch,
+ .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker .FriendGiftPickerBox,
+ .StoreBarControls .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker .StoreRecipientSearch {
+   height: 100%
```

#### 1342. `bundles/bloxd.io/main.css` (Changed code · before: `L16543-L16546` → after: `L16310-L16363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16310-L16363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16310-L16363) · [Before (L16543-L16546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16543-L16546)

```diff
- @media(hover:none) {
-   .OwnProfilePreview .OwnProfilePreviewSettingsButton:active {
-     background-color: rgba(57, 73, 128, .6);
-     color: #f6f6f6
+ .StorePortrait .StoreRecipientStrip.StoreRecipientStripPicker {
+   grid-auto-rows: auto
+ }
+ 
+ .StorePortrait .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientMe {
+   align-self: start;
+   height: var(--stripRow)
+ }
+ 
+ .StorePortrait .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientNameColumn,
+ .StorePortrait .StoreRecipientStrip.StoreRecipientStripPicker .StoreRecipientPicker {
+   --pickerHeight: var(--stripRow);
+   grid-column: 2;
+   grid-row: 2;
+   max-width: none
+ }
+ ... (38 more added lines; see GitHub link above)
```

#### 1343. `bundles/bloxd.io/main.css` (Changed code · before: `L16550-L16553` → after: `L16367-L16374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16367-L16374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16367-L16374) · [Before (L16550-L16553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16550-L16553)

```diff
- .OwnProfilePreview .OwnProfilePreviewSettingsButton[data-pressing] {
-   background-color: #3c4b68;
-   color: #ffb914;
-   transition: none
+ @media(orientation:landscape)and (max-height:500px)and (pointer:coarse) {
+ 
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientNameColumn .FriendGiftPickerTypeName:before,
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripPicker .StoreRecipientPicker .FriendGiftPickerTypeName:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) max(1rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 1344. `bundles/bloxd.io/main.css` (Changed code · before: `L16556` → after: `L16377-L16411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16377-L16411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16377-L16411) · [Before (L16556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16556)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard {
+ @media(pointer:coarse) {
+ 
+   .CosmeticShopGiftPicker,
+   .MetaInventoryGiftPopupPicker {
+     --pickerHeight: 44px
+   }
+ }
+ 
+ .StoreCta.StoreSubscribeCta .NewButton .ButtonBody {
+   height: auto
+ }
+ 
+ .StoreSubscribeLabel {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+ ... (19 more added lines; see GitHub link above)
```

#### 1345. `bundles/bloxd.io/main.css` (Changed code · before: `L16563-L16564` → after: `L16415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16415) · [Before (L16563-L16564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16563-L16564)

```diff
-   min-width: 0;
-   transition: background-color .2s
+   gap: .6rem
```

#### 1346. `bundles/bloxd.io/main.css` (Changed code · before: `L16567-L16570` → after: `L16418-L16420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16418-L16420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16418-L16420) · [Before (L16567-L16570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16567-L16570)

```diff
- @media(hover:hover) {
-   .OwnProfilePreview .OwnProfilePreviewCard:hover {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmText {
+   font-size: 1.5rem;
+   text-align: center
```

#### 1347. `bundles/bloxd.io/main.css` (Changed code · before: `L16573-L16574` → after: `L16423-L16425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16423-L16425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16423-L16425) · [Before (L16573-L16574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16573-L16574)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard.pad-focused {
-   background-color: rgba(57, 73, 128, .6)
+ .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmButtons {
+   display: flex;
+   gap: .8rem
```

#### 1348. `bundles/bloxd.io/main.css` (Changed code · before: `L16577-L16579` → after: `L16428-L16438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16428-L16438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16428-L16438) · [Before (L16577-L16579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16577-L16579)

```diff
- @media(hover:none) {
-   .OwnProfilePreview .OwnProfilePreviewCard:active {
-     background-color: rgba(57, 73, 128, .6)
+ .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmButtons .InPlaceSubscribeConfirmBuy {
+   flex: 1 1 auto
+ }
+ 
+ .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmButtons .NewButton .ButtonBody {
+   height: auto
+ }
+ 
+ @media(pointer:coarse) {
+   .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmButtons>* {
+     min-height: 44px
```

#### 1349. `bundles/bloxd.io/main.css` (Changed code · before: `L16583-L16585` → after: `L16442-L16445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16442-L16445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16442-L16445) · [Before (L16583-L16585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16583-L16585)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard[data-pressing] {
-   background-color: #3c4b68;
-   transition: none
+ @media(orientation:portrait)and (max-width:600px) {
+   .InPlaceSubscribeConfirm .InPlaceSubscribeConfirmButtons {
+     flex-direction: column-reverse
+   }
```

#### 1350. `bundles/bloxd.io/main.css` (Changed code · before: `L16588-L16591` → after: `L16448-L16459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16448-L16459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16448-L16459) · [Before (L16588-L16591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16588-L16591)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview {
-   background-color: transparent;
-   cursor: inherit;
-   font-size: 1.2rem;
+ .StoreSubscribeCtaGemSalientB .StoreSubscribeSave {
+   font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Verdana, Candara, Local Roboto, Oxygen, Local Ubuntu, Trebuchet MS, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif
+ }
+ 
+ .StoreSubscribeChoices {
+   align-items: stretch;
+   align-self: stretch;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .6rem;
+   justify-content: center;
+   max-width: 100%;
```

#### 1351. `bundles/bloxd.io/main.css` (Changed code · before: `L16595-L16598` → after: `L16463-L16467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16463-L16467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16463-L16467) · [Before (L16595-L16598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16595-L16598)

```diff
- @media(hover:hover) {
-   .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview:hover {
-     background-color: transparent
-   }
+ .StoreSubscribeChoices>.NewButton,
+ .StoreSubscribeChoices>.StoreSubscribeCta {
+   flex: 999 1 auto;
+   min-width: 0;
+   width: auto
```

#### 1352. `bundles/bloxd.io/main.css` (Changed code · before: `L16601-L16602` → after: `L16470-L16472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16470-L16472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16470-L16472) · [Before (L16601-L16602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16601-L16602)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview.pad-focused {
-   background-color: transparent
+ .StoreSubscribeChoices>.StoreSubscribeSmall {
+   align-self: center;
+   flex: 0 0 auto
```

#### 1353. `bundles/bloxd.io/main.css` (Changed code · before: `L16605-L16607` → after: `L16475-L17968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16475-L17968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L16475-L17968) · [Before (L16605-L16607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16605-L16607)

```diff
- @media(hover:none) {
-   .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview:active {
-     background-color: transparent
+ .StoreSubscribeSmall {
+   display: flex
+ }
+ 
+ .StoreSubscribeSmall .StoreSubscribeSmallButton {
+   box-sizing: border-box;
+   font-size: max(1.1rem, min(12px, 1.3rem));
+   font-weight: 800;
+   padding: .2em .7em;
+   white-space: nowrap
+ }
+ 
+ @media(pointer:coarse) {
+   .StoreSubscribeSmall .StoreSubscribeSmallButton {
+     min-height: 44px
+   }
+ ... (1478 more added lines; see GitHub link above)
```

#### 1354. `bundles/bloxd.io/main.css` (Changed code · before: `L16611-L16617` → after: `L17972-L17975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17972-L17975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L17972-L17975) · [Before (L16611-L16617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16611-L16617)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview .ProfilePreviewStatusDot {
-   display: none
- }
- 
- .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview .ProfilePreviewRight {
-   flex: 1 1;
-   padding: 0 0 0 .42rem
+ @media(pointer:coarse)and (prefers-reduced-motion:reduce) {
+   .OwnProfilePreview .SocialBarWallet .StoreWallet .PremiumCurrencyAmountBalance .CurrencyAmountPending:after {
+     animation: none
+   }
```

#### 1355. `bundles/bloxd.io/main.css` (Changed code · before: `L16620-L16622` → after: `L17978-L17982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17978-L17982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L17978-L17982) · [Before (L16620-L16622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16620-L16622)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview .TextFromServerEntityNameWithTags {
-   gap: .1em
- }
+ @media(pointer:coarse) {
+   .OwnProfilePreview .SocialBarWallet .StoreWallet .StoreWalletAmount {
+     align-items: center;
+     display: flex
+   }
```

#### 1356. `bundles/bloxd.io/main.css` (Changed code · before: `L16624-L16627` → after: `L17984-L17987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17984-L17987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L17984-L17987) · [Before (L16624-L16627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16624-L16627)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview .TextFromServerEntityNameTag {
-   flex: none;
-   font-size: .8em
- }
+   .OwnProfilePreview .SocialBarWallet .StoreWallet .StoreWalletExact,
+   .OwnProfilePreview .SocialBarWallet .StoreWallet .StoreWalletShort {
+     transform: translateY(.045em)
+   }
```

#### 1357. `bundles/bloxd.io/main.css` (Changed code · before: `L16629-L16632` → after: `L17989-L17991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17989-L17991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L17989-L17991) · [Before (L16629-L16632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16629-L16632)

```diff
- @supports(width:1cqw) {
-   .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview .ProfilePreviewName {
-     container-type: inline-size;
-     overflow-x: clip
+   .OwnProfilePreview .SocialBarWallet .StoreWallet .StoreWalletExact:not(:last-child) {
+     font-size: 0;
+     letter-spacing: 0
```

#### 1358. `bundles/bloxd.io/main.css` (Changed code · before: `L16635-L16641` → after: `L17994-L17995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17994-L17995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L17994-L17995) · [Before (L16635-L16641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16635-L16641)

```diff
-   .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview .TextFromServerEntityNameWithTags {
-     --nameFade: clamp(0px, (100% - 100cqw) * 2, 1em);
-     --nameMask: linear-gradient(to right, #000 calc(100cqw - var(--nameFade)), transparent 100cqw);
-     -webkit-mask-image: var(--nameMask);
-     mask-image: var(--nameMask);
-     max-width: none;
-     width: max-content
+   .OwnProfilePreview .SocialBarWallet .StoreWallet .StoreWalletShort {
+     display: block
```

#### 1359. `bundles/bloxd.io/main.css` (Changed code · before: `L16644` → after: `L17998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L17998) · [Before (L16644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16644)

```diff
-   .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview .TextFromServerEntityName {
+   .OwnProfilePreview .SocialBarWallet .StoreWallet .StoreWalletPlusContainer {
```

#### 1360. `bundles/bloxd.io/main.css` (Changed code · before: `L16646` → after: `L18000-L18001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18000-L18001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18000-L18001) · [Before (L16646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16646)

```diff
-     overflow: visible
+     height: max(1.5rem, 12px);
+     width: max(1.5rem, 12px)
```

#### 1361. `bundles/bloxd.io/main.css` (Changed code · before: `L16650-L16655` → after: `L18004-L18006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18004-L18006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18004-L18006) · [Before (L16650-L16655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16650-L16655)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .OwnProfilePreviewLoginWarning {
-   align-items: center;
-   background-color: rgba(255, 185, 20, .3);
-   display: flex;
-   min-width: 0
- }
+   .OwnProfilePreview .SocialBarWallet .StoreWallet .StoreWalletPlusContainer .StoreWalletPlus {
+     font-size: 1.1rem
+   }
```

#### 1362. `bundles/bloxd.io/main.css` (Changed code · before: `L16657-L16665` → after: `L18008-L18011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18008-L18011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18008-L18011) · [Before (L16657-L16665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16657-L16665)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .OwnProfilePreviewLoginWarning .OwnProfilePreviewLoginWarningIcon {
-   align-items: center;
-   color: #ffd572;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.1rem;
-   justify-content: center;
-   padding: .4rem .6rem
- }
+   @supports(width:1cqw) {
+     .OwnProfilePreview .SocialBarWallet .StoreWallet {
+       container-type: inline-size
+     }
```

#### 1363. `bundles/bloxd.io/main.css` (Changed code · before: `L16667-L16672` → after: `L18013-L18016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18013-L18016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18013-L18016) · [Before (L16667-L16672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16667-L16672)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard .OwnProfilePreviewLoginWarning .OwnProfilePreviewLoginWarningText {
-   font-size: 1rem;
-   line-height: 1.2;
-   min-width: 0;
-   padding: .4rem .6rem .4rem 0
- }
+     .OwnProfilePreview .SocialBarWallet .StoreWallet .PremiumCurrencyAmountBalance {
+       --amountRoom: calc(100cqw - 3.05rem - clamp(4px, 0.4rem, 6px));
+       font-size: 1.35rem
+     }
```

#### 1364. `bundles/bloxd.io/main.css` (Changed code · before: `L16674-L16691` → after: `L18018-L18020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18018-L18020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18018-L18020) · [Before (L16674-L16691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16674-L16691)

```diff
- .OwnProfilePreview .SocialBarWallet {
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   box-sizing: border-box;
-   color: inherit;
-   cursor: pointer;
-   display: flex;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: .2rem .8rem;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit;
- ... (2 more removed lines; see GitHub link above)
+     .OwnProfilePreview .SocialBarWallet .StoreWallet .PremiumCurrencyAmountBalance .CurrencyAmountPending {
+       width: min(3.15em, var(--amountRoom))
+     }
```

#### 1365. `bundles/bloxd.io/main.css` (Changed code · before: `L16693-L16697` → after: `L18022-L18025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18022-L18025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18022-L18025) · [Before (L16693-L16697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16693-L16697)

```diff
- @media(hover:hover) {
-   .OwnProfilePreview .SocialBarWallet:hover {
-     background-color: rgba(57, 73, 128, .6)
-   }
- }
+     .OwnProfilePreview .SocialBarWallet .StoreWallet .StoreWalletExact,
+     .OwnProfilePreview .SocialBarWallet .StoreWallet .StoreWalletShort {
+       font-size: min(1.35rem, var(--amountRoom)/var(--amountEm))
+     }
```

#### 1366. `bundles/bloxd.io/main.css` (Changed code · before: `L16699-L16701` → after: `L18027-L18031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18027-L18031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18027-L18031) · [Before (L16699-L16701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16699-L16701)

```diff
- .OwnProfilePreview .SocialBarWallet.pad-focused {
-   background-color: rgba(57, 73, 128, .6)
- }
+     .OwnProfilePreview .SocialBarWallet .StoreWallet .StoreWalletExact:not(:last-child) {
+       --fits: calc((var(--amountRoom) - 10px*var(--amountEm))*999);
+       font-size: clamp(0px, var(--fits), min(1.35rem, var(--amountRoom)/var(--amountEm)));
+       letter-spacing: clamp(0px, var(--fits), .03rem)
+     }
```

#### 1367. `bundles/bloxd.io/main.css` (Changed code · before: `L16703-L16705` → after: `L18033-L18037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18033-L18037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18033-L18037) · [Before (L16703-L16705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16703-L16705)

```diff
- @media(hover:none) {
-   .OwnProfilePreview .SocialBarWallet:active {
-     background-color: rgba(57, 73, 128, .6)
+     .OwnProfilePreview .SocialBarWallet .StoreWallet .StoreWalletShort {
+       --exactMissing: calc((10px*var(--exactEm) - var(--amountRoom))*999);
+       font-size: clamp(0px, var(--exactMissing), min(1.35rem, var(--amountRoom)/var(--amountEm)));
+       letter-spacing: clamp(0px, var(--exactMissing), .03rem)
+     }
```

#### 1368. `bundles/bloxd.io/main.css` (Changed code · before: `L16709-L16712` → after: `L18040-L18045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18040-L18045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18040-L18045) · [Before (L16709-L16712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16709-L16712)

```diff
- .OwnProfilePreview .SocialBarWallet[data-pressing] {
-   background-color: #3c4b68;
-   transition: none
- }
+   .OwnProfilePreview .OwnProfilePreviewSettingsButton:before {
+     content: "";
+     inset: calc(-1px - clamp(0px, 44px - 3px - clamp(32px, 4rem, 44px), 4px)) 0 calc(-1px + var(--boxStripDepth)*-1 + var(--boxEdgeWidth)*-1);
+     inset-inline-end: calc(-1px - var(--boxEdgeWidth));
+     position: absolute
+   }
```

#### 1369. `bundles/bloxd.io/main.css` (Changed code · before: `L16714-L16717` → after: `L18047-L18049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18047-L18049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18047-L18049) · [Before (L16714-L16717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16714-L16717)

```diff
- .OwnProfilePreview .SocialBarWallet .StoreWallet {
-   flex: 1 1;
-   justify-content: space-between
- }
+   .OwnProfilePreview.OwnProfilePreviewGuest .OwnProfilePreviewSettingsButton:before {
+     top: -1px
+   }
```

#### 1370. `bundles/bloxd.io/main.css` (Changed code · before: `L16719-L16722` → after: `L18051-L18053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18051-L18053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18051-L18053) · [Before (L16719-L16722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16719-L16722)

```diff
- .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewCard {
-   cursor: default;
-   pointer-events: none
- }
+   .OwnProfilePreview.OwnProfilePreviewGuest .OwnProfilePreviewEditColumn {
+     --gearReach: 0px
+   }
```

#### 1371. `bundles/bloxd.io/main.css` (Changed code · before: `L16724-L16729` → after: `L18055-L18058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18055-L18058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18055-L18058) · [Before (L16724-L16729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16724-L16729)

```diff
- .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonRow {
-   align-items: center;
-   display: flex;
-   gap: .42rem;
-   min-height: 3.24rem
- }
+   .OwnProfilePreview.OwnProfilePreviewNoWallet .OwnProfilePreviewSettingsButton {
+     border-inline-start: none;
+     grid-column: 1/-1
+   }
```

#### 1372. `bundles/bloxd.io/main.css` (Changed code · before: `L16731-L16737` → after: `L18060-L18066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18060-L18066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18060-L18066) · [Before (L16731-L16737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16731-L16737)

```diff
- .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonAvatar,
- .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonEdit,
- .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonName {
-   animation: ownProfilePreviewSkeletonPulse 1.5s ease-in-out infinite alternate;
-   background-color: hsla(0, 0%, 96%, .15);
-   border-radius: 0
- }
+   .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonRow {
+     box-sizing: border-box;
+     gap: calc(.16rem + 2px);
+     height: max(3.6rem, 41px);
+     padding: 0;
+     padding-inline: .53rem 0
+   }
```

#### 1373. `bundles/bloxd.io/main.css` (Changed code · before: `L16739` → after: `L18068-L18073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18068-L18073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18068-L18073) · [Before (L16739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16739)

```diff
- @media(prefers-reduced-motion:reduce) {
+   .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonAvatar {
+     flex-basis: auto;
+     height: 2.97rem;
+     margin: 0;
+     width: 3.1rem
+   }
```

#### 1374. `bundles/bloxd.io/main.css` (Changed code · before: `L16744` → after: `L18076-L18077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18076-L18077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18076-L18077) · [Before (L16744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16744)

```diff
-     animation: none
+     height: 1.512rem;
+     width: 12rem
```

#### 1375. `bundles/bloxd.io/main.css` (Changed code · before: `L16764-L16765` → after: `L18080-L18083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18080-L18083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18080-L18083) · [Before (L16764-L16765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16764-L16765)

```diff
- .OwnProfilePreview.OwnProfilePreviewLoading .SocialBarWallet {
-   pointer-events: none
+   .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonEdit {
+     height: max(1.05rem, 9px);
+     width: max(1.05rem, 9px)
+   }
```

#### 1376. `bundles/bloxd.io/main.css` (Changed code · before: `L16795` → after: `L18113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18113) · [Before (L16795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L16795)

```diff
- .PlayWithFriendsButton .PlayWithFriendsButtonCount {
+ .PlayWithFriendsButton:not(.NewButton) .PlayWithFriendsButtonCount {
```

#### 1377. `bundles/bloxd.io/main.css` (Changed code · before: `L17256-L17361` → after: `L18574-L18577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18574-L18577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18574-L18577) · [Before (L17256-L17361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L17256-L17361)

```diff
- @media(hover:hover) {
-   .PartyBar .PartyInformation .PartyInformationMembers .ProfilePreview:hover {
-     background-color: rgba(57, 73, 128, .6)
-   }
- }
- 
- .PartyBar .PartyInformation .PartyInformationMembers .ProfilePreview.pad-focused {
-   background-color: rgba(57, 73, 128, .6)
- }
- 
- @media(hover:none) {
-   .PartyBar .PartyInformation .PartyInformationMembers .ProfilePreview:active {
-     background-color: rgba(57, 73, 128, .6)
-   }
- }
- 
- ... (90 more removed lines; see GitHub link above)
+ @media(hover:hover) {
+   .PartyBar .PartyInformation .PartyInformationMembers .ProfilePreview:hover {
+     background-color: rgba(57, 73, 128, .6)
+   }
```

#### 1378. `bundles/bloxd.io/main.css` (Changed code · before: `L17364` → after: `L18580-L18582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18580-L18582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18580-L18582) · [Before (L17364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L17364)

```diff
- @media(pointer:coarse) {
+ .PartyBar .PartyInformation .PartyInformationMembers .ProfilePreview.pad-focused {
+   background-color: rgba(57, 73, 128, .6)
+ }
```

#### 1379. `bundles/bloxd.io/main.css` (Changed code · before: `L17366-L17369` → after: `L18584-L18586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18584-L18586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L18584-L18586) · [Before (L17366-L17369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L17366-L17369)

```diff
-   .PlayerRows .PlayerRow .PlayerRowActions .JoinFriendButton,
-   .PlayerRows .PlayerRow .PlayerRowActions .PartyInviteFriendButton {
-     box-sizing: border-box;
-     min-width: 44px
+ @media(hover:none) {
+   .PartyBar .PartyInformation .PartyInformationMembers .ProfilePreview:active {
+     background-color: rgba(57, 73, 128, .6)
```

#### 1380. `bundles/bloxd.io/main.css` (Changed code · before: `L18016-L18160` → after: `L19141-L19143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19141-L19143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L19141-L19143) · [Before (L18016-L18160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L18016-L18160)

```diff
-   font-size: 1.1rem;
-   font-weight: 700;
-   min-width: 0
- }
- 
- .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardDismiss {
-   align-items: center;
-   cursor: pointer;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.1rem;
-   height: 1.6rem;
-   justify-content: center;
-   opacity: .6;
-   width: 1.6rem
- }
- ... (129 more removed lines; see GitHub link above)
+   font-size: 1.1rem;
+   font-weight: 700;
+   min-width: 0
```

#### 1381. `bundles/bloxd.io/main.css` (Changed code · before: `L18163-L18172` → after: `L19146-L19155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19146-L19155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L19146-L19155) · [Before (L18163-L18172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L18163-L18172)

```diff
- .PromptGenericPopup.ReportCard .ReportCardDetails {
-   box-sizing: border-box;
-   font-size: inherit;
-   height: calc(4.5em + 1rem + 2px);
-   line-height: 1.5;
-   margin-top: 1rem;
-   padding: .5rem;
-   resize: none;
-   text-align: left;
-   width: 100%
+ .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardDismiss {
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   flex-shrink: 0;
+   font-size: 1.1rem;
+   height: 1.6rem;
+   justify-content: center;
+   opacity: .6;
+   width: 1.6rem
```

#### 1382. `bundles/bloxd.io/main.css` (Changed code · before: `L18175-L18177` → after: `L19158-L19160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19158-L19160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L19158-L19160) · [Before (L18175-L18177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L18175-L18177)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .PromptGenericPopup.ReportCard .ReportCardDetails {
-     height: calc(3em + 1rem + 2px)
+ @media(hover:hover) {
+   .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardDismiss:hover {
+     opacity: 1
```

#### 1383. `bundles/bloxd.io/main.css` (Changed code · before: `L18181-L18186` → after: `L19164-L19165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19164-L19165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L19164-L19165) · [Before (L18181-L18186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L18181-L18186)

```diff
- .PromptGenericPopup.ReportCard .ReportCardDetailsNeeded {
-   color: #d2d2d2;
-   display: flex;
-   gap: 1rem;
-   justify-content: space-between;
-   padding-top: .25rem
+ .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardDismiss.pad-focused {
+   opacity: 1
```

#### 1384. `bundles/bloxd.io/main.css` (Changed code · before: `L18189-L18191` → after: `L19168-L19171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19168-L19171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L19168-L19171) · [Before (L18189-L18191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L18189-L18191)

```diff
- .PromptGenericPopup.ReportCard .ReportCardDetailsNeeded .ReportCardDetailsCount {
-   flex-shrink: 0;
-   font-size: .85em
+ @media(hover:none) {
+   .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardDismiss:active {
+     opacity: 1
+   }
```

#### 1385. `bundles/bloxd.io/main.css` (Changed code · before: `L18194-L18197` → after: `L19174-L19177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19174-L19177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L19174-L19177) · [Before (L18194-L18197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L18194-L18197)

```diff
- .PromptGenericPopup.ReportCard .ReportCardNote,
- .PromptGenericPopup.ReportKeyBox .ReportCardNote {
-   color: #ffd572;
-   padding-top: 1rem
+ .LeftGamePromptCard .PlayWithThemAgainButton {
+   align-self: stretch;
+   font-size: 1rem;
+   margin: 0 .5rem
```

#### 1386. `bundles/bloxd.io/main.css` (Changed code · before: `L18200-L18201` → after: `L19180-L19181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19180-L19181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L19180-L19181) · [Before (L18200-L18201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L18200-L18201)

```diff
- .PromptGenericPopup.ReportThanks .ReportThanksSupport {
-   padding-top: .75rem
+ .LeftGamePromptCard .PlayWithThemAgainButton.PlayWithThemAgainInvited {
+   color: #d2d2d2
```

#### 1387. `bundles/bloxd.io/main.css` (Changed code · before: `L18204-L18209` → after: `L19184-L19186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19184-L19186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L19184-L19186) · [Before (L18204-L18209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L18204-L18209)

```diff
- .PromptGenericPopup.ReportKeyBox .ReportKeyRow {
-   align-items: center;
-   display: flex;
-   font-size: 1.25rem;
-   gap: 1.5rem;
-   justify-content: center
+ .LeftGamePromptCard .PlayerRows {
+   box-sizing: border-box;
+   padding: 0 .5rem
```

#### 1388. `bundles/bloxd.io/main.css` (Changed code · before: `L18212-L18217` → after: `L19189-L19190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19189-L19190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L19189-L19190) · [Before (L18212-L18217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L18212-L18217)

```diff
- .PromptGenericPopup.ReportKeyBox .ReportKeyRow .ReportKeyInner {
-   overflow-x: auto;
-   padding: .5rem;
-   -webkit-user-select: all;
-   user-select: all;
-   white-space: nowrap
+ .LeftGamePromptCard .PlayerRows .ProfilePreview {
+   background-color: rgba(57, 73, 128, .35)
```

#### 1389. `bundles/bloxd.io/main.css` (Changed code · before: `L18220-L18221` → after: `L19193-L19202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19193-L19202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L19193-L19202) · [Before (L18220-L18221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L18220-L18221)

```diff
- .PromptGenericPopup.ReportKeyBox .ReportKeyRow .ReportKeyCopyButton .ButtonBody {
-   padding: .75rem 1.5rem
+ .LeftGamePromptCard.LeftGamePromptCardInFlow {
+   background-color: #1d2540;
+   margin-bottom: 1rem;
+   padding: .6rem 0;
+   width: 100%
+ }
+ 
+ .LeftGamePromptCard.LeftGamePromptCardInFlow .PlayerRows {
+   display: grid;
+   grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr))
```

#### 1390. `bundles/bloxd.io/main.css` (Changed code · before: `L21940` → after: `L22901-L22902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R22901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L22901-L22902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L22901-L22902) · [Before (L21940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L21940)

```diff
-   gap: .15rem;
+   gap: .25rem;
+   justify-content: space-between;
```

#### 1391. `bundles/bloxd.io/main.css` (Changed code · before: `L22330-L22331` → after: `L23344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R23344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L23344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L23344) · [Before (L22330-L22331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L22330-L22331)

```diff
-   --boxStripColour: #aa617f;
-   --buttonTextColour: #492937
+   --boxStripColour: #aa617f
```

#### 1392. `bundles/bloxd.io/main.css` (Changed code · before: `L22757` → after: `L23770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R23770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L23770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L23770) · [Before (L22757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L22757)

```diff
-   top: calc(7rem + var(--notchTop));
+   top: max(7rem + var(--notchTop), var(--toastsClearTop, 0px));
```

#### 1393. `bundles/bloxd.io/main.css` (Changed code · before: `L22762` → after: `L23775-L23785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R23775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L23775-L23785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L23775-L23785) · [Before (L22762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L22762)

```diff
-   top: calc(1rem + var(--notchTop))
+   top: max(1rem + var(--notchTop), var(--toastsClearTop, 0px))
+ }
+ 
+ html.InventoryAdUnderToasts .NotificationToasts.NotificationToasts-page {
+   top: calc(max(7rem, var(--inventory-ad-height) + .25rem) + var(--notchTop))
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   html.InventoryAdUnderToasts .NotificationToasts.NotificationToasts-page {
+     top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .75rem + var(--inventory-ad-height) + var(--notchTop))
+   }
```

#### 1394. `bundles/bloxd.io/main.css` (Changed code · before: `L22910` → after: `L23935-L23960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R23935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L23935-L23960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L23935-L23960) · [Before (L22910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L22910)

```diff
-   overflow-wrap: break-word
+   display: -webkit-box;
+   overflow-wrap: break-word;
+   overflow-x: hidden;
+   overflow-y: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   white-space: normal
+ }
+ 
+ .NotificationToasts .NotificationToast.NotificationToastNamed .NotificationToastText .NotificationToastMessageText {
+   -webkit-line-clamp: 3;
+   -webkit-box-orient: vertical;
+   display: -webkit-box;
+   overflow-wrap: anywhere;
+   overflow-x: hidden;
+   overflow-y: hidden;
+ ... (10 more added lines; see GitHub link above)
```

#### 1395. `bundles/bloxd.io/main.css` (Changed code · before: `L27096-L27110` → after: `L28254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R28254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L28254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L28254) · [Before (L27096-L27110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L27096-L27110)

```diff
-   position: relative;
-   text-shadow: -1px -1px 0 #28335a, -1px 0 0 #28335a, -1px 1px 0 #28335a, 0 -1px 0 #28335a, 0 0 0 #28335a, 0 1px 0 #28335a, 1px -1px 0 #28335a, 1px 0 0 #28335a, 1px 1px 0 #28335a
- }
- 
- .ClassicHomeActionBar .ClassicHomeActionBarShop .ClassicHomeActionBarButton .svg-inline--fa,
- .ClassicHomeActionBar .ClassicHomeActionBarShop .ClassicHomeActionBarButton.svg-inline--fa {
-   paint-order: stroke fill
- }
- 
- .ClassicHomeActionBar .ClassicHomeActionBarShop .ClassicHomeActionBarButton .svg-inline--fa path:only-of-type,
- .ClassicHomeActionBar .ClassicHomeActionBarShop .ClassicHomeActionBarButton.svg-inline--fa path:only-of-type {
-   stroke: #28335a;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+   position: relative
```

#### 1396. `bundles/bloxd.io/main.css` (Changed code · before: `L27233-L27247` → after: `L28377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R28377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L28377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L28377) · [Before (L27233-L27247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L27233-L27247)

```diff
-   min-height: 0;
-   text-shadow: -1px -1px 0 #28335a, -1px 0 0 #28335a, -1px 1px 0 #28335a, 0 -1px 0 #28335a, 0 0 0 #28335a, 0 1px 0 #28335a, 1px -1px 0 #28335a, 1px 0 0 #28335a, 1px 1px 0 #28335a
- }
- 
- .ClassicHomeActionBar .ClassicHomeActionBarParty .PlayWithFriendsButton .svg-inline--fa,
- .ClassicHomeActionBar .ClassicHomeActionBarParty .PlayWithFriendsButton.svg-inline--fa {
-   paint-order: stroke fill
- }
- 
- .ClassicHomeActionBar .ClassicHomeActionBarParty .PlayWithFriendsButton .svg-inline--fa path:only-of-type,
- .ClassicHomeActionBar .ClassicHomeActionBarParty .PlayWithFriendsButton.svg-inline--fa path:only-of-type {
-   stroke: #28335a;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+   min-height: 0
```

## `bloxd.io` · `bundles/bloxd.io/main.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/main.js` (2305 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1. `bundles/bloxd.io/main.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1)

```diff
- /*! For license information please see vulf6.main.a745cd61.js.LICENSE.txt */
+ /*! For license information please see vzkonn.main.8dead62b.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/main.js` (Changed code · before: `L3` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3)

```diff
-     var ZZ = [, , , , , , , , , (ZZ, fZ, QZ) => {
+     var hh = [, , , , , , (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/main.js` (Changed code · before: `L5-L7` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L5) · [Before (L5-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L5-L7)

```diff
-             $: () => oZ,
-             C: () => LZ,
-             F: () => DZ,
+             D: () => Th,
```

#### 4. `bundles/bloxd.io/main.js` (Changed code · before: `L12` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L11) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L12)

```diff
-             Q: () => EZ,
+             R: () => Ch,
```

#### 5. `bundles/bloxd.io/main.js` (Changed code · before: `L14` → after: `L13-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L13-L17) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L14)

```diff
-             X: () => HZ,
+             V: () => lh,
+             Z: () => ah,
+             _: () => nh,
+             ab: () => Fh,
+             b: () => Hh,
```

#### 6. `bundles/bloxd.io/main.js` (Changed code · before: `L20-L23` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L21-L25) · [Before (L20-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L20-L23)

```diff
-             f: () => zZ,
-             fb: () => aZ,
-             i: () => uZ,
-             k: () => yZ,
+             g: () => Xh,
+             h: () => th,
+             hb: () => Rh,
+             ib: () => Ih,
+             j: () => vh,
```

#### 7. `bundles/bloxd.io/main.js` (Changed code · before: `L28-L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L30) · [Before (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28-L30)

```diff
-             s: () => sZ,
-             u: () => KZ,
-             x: () => IZ,
+             v: () => jh,
```

#### 8. `bundles/bloxd.io/main.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L146) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L146)

```diff
-             return void 0 !== QZ && !0 === yZ(IZ, QZ, ["value"]) ? QZ : void 0
+             return void 0 !== Bh && !0 === vh(oh, Bh, ["value"]) ? Bh : void 0
```

#### 9. `bundles/bloxd.io/main.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L179) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L179)

```diff
-           const sf = (ZZ, fZ) => EZ(ZZ, new RegExp(`^function ${fZ}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)),
+           const Vb = (hh, bh) => ah(hh, new RegExp(`^function ${bh}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)),
```

#### 10. `bundles/bloxd.io/main.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L195) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L195)

```diff
-         }, , , (ZZ, fZ, QZ) => {
+         }, , , , , , , , (hh, bh, Bh) => {
```

#### 11. `bundles/bloxd.io/main.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L197) · [Before (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L197)

```diff
-             e: () => rZ
+             c: () => Zh
```

#### 12. `bundles/bloxd.io/main.js` (Changed code · before: `L199-L201` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L199-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L199-L201) · [Before (L199-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L199-L201)

```diff
-           var aZ = QZ(20),
-             sZ = QZ(1192),
-             GZ = QZ(1196);
+           var xh = Bh(19),
+             Vh = Bh(1155),
+             kh = Bh(1160);
```

#### 13. `bundles/bloxd.io/main.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L223) · [Before (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L223)

```diff
-             (aZ.e.set({
+             (xh.d.set({
```

#### 14. `bundles/bloxd.io/main.js` (Changed code · before: `L226-L227` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L226-L227) · [Before (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L226-L227)

```diff
-           })), "VConsole" in window && (0, sZ.c)(), (0, GZ.b)()
-         }, , , , , , , , (ZZ, fZ, QZ) => {
+           })), "VConsole" in window && (0, Vh.b)(), (0, kh.e)()
+         }, , , , , (hh, bh, Bh) => {
```

#### 15. `bundles/bloxd.io/main.js` (Changed code · before: `L229-L233` → after: `L229-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L229-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L229-L233) · [Before (L229-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L229-L233)

```diff
-             e: () => Ef,
-             h: () => Pf,
-             k: () => Hf,
-             m: () => tf,
-             p: () => Uf
+             d: () => Nb,
+             f: () => sb,
+             i: () => Fb,
+             l: () => gb,
+             m: () => qb
```

#### 16. `bundles/bloxd.io/main.js` (Changed code · before: `L236-L237` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L236-L237) · [Before (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L236-L237)

```diff
-             sZ = QZ(481),
-             GZ = QZ(167),
+             Vh = Bh(429),
+             kh = Bh(133),
```

#### 17. `bundles/bloxd.io/main.js` (Changed code · before: `L239-L240` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L239-L240) · [Before (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L239-L240)

```diff
-             yZ = QZ(69),
-             rZ = QZ(30),
+             vh = Bh(50),
+             Zh = Bh(28),
```

#### 18. `bundles/bloxd.io/main.js` (Changed code · before: `L242-L248` → after: `L242-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L242-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L242-L252) · [Before (L242-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L242-L248)

```diff
-             gZ = QZ(74),
-             IZ = QZ(92),
-             CZ = QZ(116),
-             KZ = QZ(953),
-             vZ = QZ(995),
-             uZ = QZ(1003),
-             qZ = QZ(1010),
+             nh = Bh(52),
+             oh = Bh(66),
+             Wh = Bh(87),
+             Th = Bh(918),
+             Hh = Bh(963),
+             th = Bh(974),
+             fh = Bh(976),
+             Xh = Bh(979),
+             Kh = Bh(1001),
+             mh = Bh(1009),
+             wh = Bh(985),
```

#### 19. `bundles/bloxd.io/main.js` (Changed code · before: `L250-L259` → after: `L254-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L254-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L254-L261) · [Before (L250-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L250-L259)

```diff
-             hZ = QZ(1035),
-             oZ = QZ(1045),
-             nZ = QZ(781),
-             JZ = QZ(801),
-             cZ = QZ(1053),
-             bZ = QZ(1119),
-             AZ = QZ(1128),
-             WZ = QZ(814),
-             SZ = QZ(1132);
-           const LZ = new SZ.e({
+             Ch = Bh(765),
+             ih = Bh(785),
+             Yh = Bh(1020),
+             Qh = Bh(1070),
+             Lh = Bh(1077),
+             ph = Bh(798),
+             dh = Bh(1080);
+           const Ih = new dh.c({
```

#### 20. `bundles/bloxd.io/main.js` (Changed code · before: `L266` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L268) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L266)

```diff
-                 const ZZ = parseFloat(pZ.j.getItem("ab_p_mobile_action_buttons_v1"));
+                 const hh = parseFloat(Oh.e.getItem("ab_p_mobile_action_buttons_v1"));
```

#### 21. `bundles/bloxd.io/main.js` (Changed code · before: `L272` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L274) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L272)

```diff
-               return null !== fZ ? "on" === fZ ? "kept_on" : "kept_off" : ZZ && null === pZ.j.getItem("touchActionButtons") ? CZ.featureFlags.tellsNewPlayers ? "new" : "excluded" : "kept_off"
+               return null !== bh ? "on" === bh ? "kept_on" : "kept_off" : hh && null === Oh.e.getItem("touchActionButtons") ? Wh.featureFlags.tellsNewPlayers ? "new" : "excluded" : "kept_off"
```

#### 22. `bundles/bloxd.io/main.js` (Changed code · before: `L277-L278` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L279-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L279-L280) · [Before (L277-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L277-L278)

```diff
-           var eZ = QZ(1158),
-             MZ = QZ(1184);
+           var Jh = Bh(1109),
+             Sh = Bh(1139);
```

#### 23. `bundles/bloxd.io/main.js` (Changed code · before: `L287` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L289) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L287)

```diff
-               cameraFOVPortrait: (0, MZ.p)(),
+               cameraFOVPortrait: (0, Sh.m)(),
```

#### 24. `bundles/bloxd.io/main.js` (Changed code · before: `L297` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L299) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L297)

```diff
-           var tZ, iZ, HZ, PZ, UZ, kZ, VZ, DZ, YZ, OZ, FZ, TZ, RZ, mZ, lZ, xZ, wZ, jZ, BZ, Zf, ff, Qf, af, sf, Gf, pf, yf, rf, Nf, gf, If, Cf, Kf, vf, uf, qf, zf, hf, of, nf = QZ(1189);
+           var Fh, sh, qh, zh, ch, Dh, jh, eh, Gh, yh, Ph, rh, Uh, Ah, Mh, Eh, uh, hb, bb, Bb, xb, Vb, kb, Ob, vb, Zb, Rb, nb, ob, Wb, Tb, Hb, tb, fb, Xb, Kb, mb, wb, lb, Cb = Bh(1147);
```

#### 25. `bundles/bloxd.io/main.js` (Changed code · before: `L301-L302` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L303-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L303-L304) · [Before (L301-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L301-L302)

```diff
-             if (cZ.g) return "webgl_holdback";
-             if (cZ.p && !(0, zZ.C)() && !(0, uZ.b)() && !(0, vZ.c)()) return "win_old_chromium";
+             if (Yh.e) return "webgl_holdback";
+             if (Yh.n && !(0, Xh.D)() && !(0, th.c)() && !(0, Hh.e)()) return "win_old_chromium";
```

#### 26. `bundles/bloxd.io/main.js` (Changed code · before: `L304` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L306) · [Before (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L304)

```diff
-             return null !== ZZ ? ZZ : cZ.i && !0 === pZ.j.getItem(nZ.K) ? "intel_gen9" : (0, cZ.d)(pZ.j.getItem(nZ.I)) ? "gpu_class_webgl" : !0 === pZ.j.getItem(nZ.Q) ? "gpu_wasm_arm" : (0, zZ.C)() ? "off_after_loss" : (0, uZ.b)() ? "few_wasm_memories" : (0, vZ.c)() ? "firefox_14 … [truncated]
+             return null !== hh ? hh : Yh.f && !0 === Oh.e.getItem(Ch.S) ? "intel_gen9" : (0, Yh.b)(Oh.e.getItem(Ch.P)) ? "gpu_class_webgl" : !0 === Oh.e.getItem(Ch._) ? "gpu_wasm_arm" : (0, Xh.D)() ? "off_after_loss" : (0, th.c)() ? "few_wasm_memories" : (0, Hh.e)() ? "firefox_14 … [truncated]
```

#### 27. `bundles/bloxd.io/main.js` (Changed code · before: `L308-L310` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L310-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L310-L312) · [Before (L308-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L308-L310)

```diff
-             const ZZ = (0, JZ.e)(),
-               fZ = pZ.j.getItem(nZ.N);
-             return !0 === fZ || "failed" === ZZ && (0, JZ.n)() && !1 !== fZ ? (0, JZ.m)(ZZ) : null
+             const hh = (0, ih.j)(),
+               bh = Oh.e.getItem(Ch.U);
+             return !0 === bh || "failed" === hh && (0, ih.v)() && !1 !== bh ? (0, ih.s)(hh) : null
```

#### 28. `bundles/bloxd.io/main.js` (Changed code · before: `L313-L315` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L315-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L315-L317) · [Before (L313-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L313-L315)

```diff
-           const Sf = cZ.l && null === Wf;
-           let Lf = null === pZ.j.getItem(sZ.Kc);
-           null !== pZ.j.getItem("showDebugOverlay") && pZ.j.removeItem("showDebugOverlay");
+           const pb = Yh.j && null === Lb;
+           let db = null === Oh.e.getItem(Vh.Nc);
+           null !== Oh.e.getItem("showDebugOverlay") && Oh.e.removeItem("showDebugOverlay");
```

#### 29. `bundles/bloxd.io/main.js` (Changed code · before: `L328-L329` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L331-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L331-L332) · [Before (L328-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L328-L329)

```diff
-             soundVolume: (0, yZ.c)(),
-             musicVolume: null !== (tZ = pZ.j.getItem("musicVol")) && void 0 !== tZ ? tZ : .5,
+             soundVolume: (0, vh.d)(),
+             musicVolume: null !== (Fh = Oh.e.getItem("musicVol")) && void 0 !== Fh ? Fh : .5,
```

#### 30. `bundles/bloxd.io/main.js` (Changed code · before: `L347-L348` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L350-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L350-L351) · [Before (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L347-L348)

```diff
-               const ZZ = pZ.j.getItem("showDistantNametags");
-               return "boolean" === typeof ZZ ? ZZ : null
+               const hh = Oh.e.getItem("showDistantNametags");
+               return "boolean" === typeof hh ? hh : null
```

#### 31. `bundles/bloxd.io/main.js` (Changed code · before: `L362` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L365) · [Before (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L362)

```diff
-             purchaseProtectionPrompt: (0, nf.b)(),
+             purchaseProtectionPrompt: (0, Cb.d)(),
```

#### 32. `bundles/bloxd.io/main.js` (Changed code · before: `L364` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L367) · [Before (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L364)

```diff
-             enabledDebugFeatures: null !== (iZ = pZ.j.getItem("enabledDebugFeatures")) && void 0 !== iZ ? iZ : {},
+             enabledDebugFeatures: null !== (sh = Oh.e.getItem("enabledDebugFeatures")) && void 0 !== sh ? sh : {},
```

#### 33. `bundles/bloxd.io/main.js` (Changed code · before: `L376-L379` → after: `L382-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L382-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L382-L385) · [Before (L376-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L376-L379)

```diff
-               useProfanityFilter: null === (HZ = pZ.j.getItem("UseProfanityFilter")) || void 0 === HZ || HZ,
-               showChat: null === (PZ = pZ.j.getItem("showChat")) || void 0 === PZ || PZ,
-               showNewItemIndicator: null === (UZ = pZ.j.getItem("showNewItemIndicator")) || void 0 === UZ || UZ,
-               showFriendOnlineToasts: null === (kZ = pZ.j.getItem("showFriendOnlineToasts")) || void 0 === kZ || kZ,
+               useProfanityFilter: null === (qh = Oh.e.getItem("UseProfanityFilter")) || void 0 === qh || qh,
+               showChat: null === (zh = Oh.e.getItem("showChat")) || void 0 === zh || zh,
+               showNewItemIndicator: null === (ch = Oh.e.getItem("showNewItemIndicator")) || void 0 === ch || ch,
+               showFriendOnlineToasts: null === (Dh = Oh.e.getItem("showFriendOnlineToasts")) || void 0 === Dh || Dh,
```

#### 34. `bundles/bloxd.io/main.js` (Changed code · before: `L382-L383` → after: `L388-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L388-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L388-L389) · [Before (L382-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L382-L383)

```diff
-                 const fZ = pZ.j.getItem("friendRequestNotifications");
-                 return null !== (ZZ = bZ.c.find((ZZ => ZZ === fZ))) && void 0 !== ZZ ? ZZ : "toastAndTray"
+                 const bh = Oh.e.getItem("friendRequestNotifications");
+                 return null !== (hh = Qh.d.find((hh => hh === bh))) && void 0 !== hh ? hh : "toastAndTray"
```

#### 35. `bundles/bloxd.io/main.js` (Changed code · before: `L385-L389` → after: `L391-L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L391-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L391-L395) · [Before (L385-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L385-L389)

```diff
-               touchscreenSensitivity: null !== (VZ = pZ.j.getItem("touchscreenSensitivity")) && void 0 !== VZ ? VZ : 150,
-               mouseSensitivity: null !== (DZ = pZ.j.getItem("mouseSensitivity")) && void 0 !== DZ ? DZ : 15,
-               showCoordinates: null !== (YZ = pZ.j.getItem("showCoordinates")) && void 0 !== YZ && YZ,
-               showChunkCoordinates: null !== (OZ = pZ.j.getItem("showChunkCoordinates")) && void 0 !== OZ && OZ,
-               showFPS: null !== (FZ = pZ.j.getItem("showFPS")) && void 0 !== FZ && FZ,
+               touchscreenSensitivity: null !== (jh = Oh.e.getItem("touchscreenSensitivity")) && void 0 !== jh ? jh : 150,
+               mouseSensitivity: null !== (eh = Oh.e.getItem("mouseSensitivity")) && void 0 !== eh ? eh : 15,
+               showCoordinates: null !== (Gh = Oh.e.getItem("showCoordinates")) && void 0 !== Gh && Gh,
+               showChunkCoordinates: null !== (yh = Oh.e.getItem("showChunkCoordinates")) && void 0 !== yh && yh,
+               showFPS: null !== (Ph = Oh.e.getItem("showFPS")) && void 0 !== Ph && Ph,
```

#### 36. `bundles/bloxd.io/main.js` (Changed code · before: `L391-L392` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L397-L398) · [Before (L391-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L391-L392)

```diff
-                 const ZZ = pZ.j.getItem("hudInfoPosition");
-                 return null === ZZ || sZ.Kb.includes(ZZ) ? ZZ : (console.warn("Dropping stored stats position", ZZ), pZ.j.removeItem("hudInfoPosition"), null)
+                 const hh = Oh.e.getItem("hudInfoPosition");
+                 return null === hh || Vh.Sb.includes(hh) ? hh : (console.warn("Dropping stored stats position", hh), Oh.e.removeItem("hudInfoPosition"), null)
```

#### 37. `bundles/bloxd.io/main.js` (Changed code · before: `L394-L407` → after: `L400-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L400-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L400-L413) · [Before (L394-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L394-L407)

```diff
-               disableBunnyHopping: null !== (TZ = pZ.j.getItem("disableBunnyHopping")) && void 0 !== TZ && TZ,
-               disableTexAtlas: null !== (RZ = pZ.j.getItem("disableTexAtlas")) && void 0 !== RZ && RZ,
-               disableFullscreen: null !== (mZ = pZ.j.getItem("disableFullscreen")) && void 0 !== mZ && mZ,
-               ezBridging: null === (lZ = pZ.j.getItem("ezBridging")) || void 0 === lZ || lZ,
-               ezTowering: null === (xZ = pZ.j.getItem("ezTowering")) || void 0 === xZ || xZ,
-               crouchIsToggle: null !== (wZ = pZ.j.getItem("crouchIsToggle")) && void 0 !== wZ && wZ,
-               vibration: null === (jZ = pZ.j.getItem("vibration")) || void 0 === jZ || jZ,
-               hideUiIsToggle: null !== (BZ = pZ.j.getItem("hideUiIsToggle")) && void 0 !== BZ && BZ,
-               enableLighting: null !== (Zf = pZ.j.getItem("enableLighting")) && void 0 !== Zf && Zf,
-               showFog: null !== (ff = pZ.j.getItem("showFog")) && void 0 !== ff && ff,
-               fogChunkDistance: null !== (Qf = pZ.j.getItem("fogChunkDistance")) && void 0 !== Qf ? Qf : 2,
-               disableBobbing: null === (af = pZ.j.getItem("disableBobbing")) || void 0 === af || af,
-               disableAmbientOcclusion: null !== (sf = pZ.j.getItem("disableAmbientOcclusion")) && void 0 !== sf && sf,
-               ambientLightIntensity: null !== (Gf = pZ.j.getItem("ambientLightIntensity")) && void 0 !== Gf ? Gf : .5,
+               disableBunnyHopping: null !== (rh = Oh.e.getItem("disableBunnyHopping")) && void 0 !== rh && rh,
+               disableTexAtlas: null !== (Uh = Oh.e.getItem("disableTexAtlas")) && void 0 !== Uh && Uh,
+               disableFullscreen: null !== (Ah = Oh.e.getItem("disableFullscreen")) && void 0 !== Ah && Ah,
+               ezBridging: null === (Mh = Oh.e.getItem("ezBridging")) || void 0 === Mh || Mh,
+               ezTowering: null === (Eh = Oh.e.getItem("ezTowering")) || void 0 === Eh || Eh,
+               crouchIsToggle: null !== (uh = Oh.e.getItem("crouchIsToggle")) && void 0 !== uh && uh,
+               vibration: null === (hb = Oh.e.getItem("vibration")) || void 0 === hb || hb,
+               hideUiIsToggle: null !== (bb = Oh.e.getItem("hideUiIsToggle")) && void 0 !== bb && bb,
+               enableLighting: null !== (Bb = Oh.e.getItem("enableLighting")) && void 0 !== Bb && Bb,
+               showFog: null !== (xb = Oh.e.getItem("showFog")) && void 0 !== xb && xb,
+               fogChunkDistance: null !== (Vb = Oh.e.getItem("fogChunkDistance")) && void 0 !== Vb ? Vb : 2,
+               disableBobbing: null === (kb = Oh.e.getItem("disableBobbing")) || void 0 === kb || kb,
+               disableAmbientOcclusion: null !== (Ob = Oh.e.getItem("disableAmbientOcclusion")) && void 0 !== Ob && Ob,
+               ambientLightIntensity: null !== (vb = Oh.e.getItem("ambientLightIntensity")) && void 0 !== vb ? vb : .5,
```

#### 38. `bundles/bloxd.io/main.js` (Changed code · before: `L411-L424` → after: `L417-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L417-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L417-L430) · [Before (L411-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L411-L424)

```diff
-               useWebGpu: null !== (pf = pZ.j.getItem(sZ.Kc)) && void 0 !== pf ? pf : Sf,
-               pixelScale: null !== (yf = pZ.j.getItem("pixelScale")) && void 0 !== yf ? yf : (0, CZ.getDeviceDefaultPixelScale)(),
-               pixelSmoothing: null === (rf = pZ.j.getItem("pixelSmoothing")) || void 0 === rf || rf,
-               uiSize: null !== (Nf = pZ.j.getItem("uiSize")) && void 0 !== Nf ? Nf : 1,
-               showChunkBorders: null !== (gf = pZ.j.getItem("showChunkBorders")) && void 0 !== gf && gf,
-               showWeaponRaycasts: null !== (If = pZ.j.getItem("showWeaponRaycasts")) && void 0 !== If && If,
-               hideNametags: null !== (Cf = pZ.j.getItem("hideNametags")) && void 0 !== Cf && Cf,
-               chunkFadeIn: null === (Kf = pZ.j.getItem("chunkFadeIn")) || void 0 === Kf || Kf,
-               enableClipping: null !== (vf = pZ.j.getItem("enableClipping")) && void 0 !== vf && vf,
-               clipDurationSeconds: null !== (uf = pZ.j.getItem("clipDurationSeconds")) && void 0 !== uf ? uf : AZ.g,
-               showSoundDirections: null !== (qf = pZ.j.getItem("showSoundDirections")) && void 0 !== qf && qf,
-               showTeamSymbols: null !== (zf = pZ.j.getItem("showTeamSymbols")) && void 0 !== zf && zf,
-               legacyNavigationBar: null !== (hf = pZ.j.getItem("legacyNavigationBar")) && void 0 !== hf && hf,
-               experimentalNewHud: null !== (of = pZ.j.getItem("experimentalNewHud")) && void 0 !== of && of,
+               useWebGpu: "setting" !== (0, wh.l)() && (null !== (Zb = Oh.e.getItem(Vh.Nc)) && void 0 !== Zb ? Zb : pb),
+               pixelScale: null !== (Rb = Oh.e.getItem("pixelScale")) && void 0 !== Rb ? Rb : (0, Wh.getDeviceDefaultPixelScale)(),
+               pixelSmoothing: null === (nb = Oh.e.getItem("pixelSmoothing")) || void 0 === nb || nb,
+               uiSize: null !== (ob = Oh.e.getItem("uiSize")) && void 0 !== ob ? ob : 1,
+               showChunkBorders: null !== (Wb = Oh.e.getItem("showChunkBorders")) && void 0 !== Wb && Wb,
+               showWeaponRaycasts: null !== (Tb = Oh.e.getItem("showWeaponRaycasts")) && void 0 !== Tb && Tb,
+               hideNametags: null !== (Hb = Oh.e.getItem("hideNametags")) && void 0 !== Hb && Hb,
+               chunkFadeIn: null === (tb = Oh.e.getItem("chunkFadeIn")) || void 0 === tb || tb,
+               enableClipping: null !== (fb = Oh.e.getItem("enableClipping")) && void 0 !== fb && fb,
+               clipDurationSeconds: null !== (Xb = Oh.e.getItem("clipDurationSeconds")) && void 0 !== Xb ? Xb : Lh.d,
+               showSoundDirections: null !== (Kb = Oh.e.getItem("showSoundDirections")) && void 0 !== Kb && Kb,
+               showTeamSymbols: null !== (mb = Oh.e.getItem("showTeamSymbols")) && void 0 !== mb && mb,
+               legacyNavigationBar: null !== (wb = Oh.e.getItem("legacyNavigationBar")) && void 0 !== wb && wb,
+               experimentalNewHud: null !== (lb = Oh.e.getItem("experimentalNewHud")) && void 0 !== lb && lb,
```

#### 39. `bundles/bloxd.io/main.js` (Changed code · before: `L426` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L432) · [Before (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L426)

```diff
-                 const ZZ = pZ.j.getItem(EZ);
+                 const hh = Oh.e.getItem(gh);
```

#### 40. `bundles/bloxd.io/main.js` (Changed code · before: `L437` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L443) · [Before (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L437)

```diff
-                     return [QZ, null !== (fZ = pZ.j.getItem(QZ)) && void 0 !== fZ ? fZ : aZ]
+                     return [Bh, null !== (bh = Oh.e.getItem(Bh)) && void 0 !== bh ? bh : xh]
```

#### 41. `bundles/bloxd.io/main.js` (Changed code · before: `L439` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L445) · [Before (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L439)

```diff
-                 return fZ.cameraFOVPortrait = (0, MZ.l)(), sZ.Tb.includes(fZ.joystickMode) || (console.warn("Dropping stored joystick mode", fZ.joystickMode), pZ.j.removeItem("joystickMode"), fZ.joystickMode = ZZ.joystickMode), fZ
+                 return bh.cameraFOVPortrait = (0, Sh.l)(), Vh.dc.includes(bh.joystickMode) || (console.warn("Dropping stored joystick mode", bh.joystickMode), Oh.e.removeItem("joystickMode"), bh.joystickMode = hh.joystickMode), bh
```

#### 42. `bundles/bloxd.io/main.js` (Changed code · before: `L447` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L453) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L447)

```diff
-             const QZ = null !== (fZ = pZ.j.getItem(qZ.c)) && void 0 !== fZ ? fZ : (0, KZ.i)();
+             const Bh = null !== (bh = Oh.e.getItem(fh.d)) && void 0 !== bh ? bh : (0, Th.j)();
```

#### 43. `bundles/bloxd.io/main.js` (Changed code · before: `L457` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L463) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L457)

```diff
-             return null !== pZ.j.getItem(qZ.c)
+             return null !== Oh.e.getItem(fh.d)
```

#### 44. `bundles/bloxd.io/main.js` (Changed code · before: `L463` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L469) · [Before (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L463)

```diff
-               for (const fZ in ZZ) aZ.l.jI(`appManagerUpdated|${fZ}`, ZZ[fZ])
+               for (const bh in hh) xh.i.OW(`appManagerUpdated|${bh}`, hh[bh])
```

#### 45. `bundles/bloxd.io/main.js` (Changed code · before: `L477` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L483) · [Before (L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L477)

```diff
-               for (const sZ in ZZ)(0, GZ.fd)(ef[sZ], ZZ[sZ]) || (fZ[sZ] = ZZ[sZ], QZ = !0);
+               for (const Vh in hh)(0, kh.Wc)(Ib[Vh], hh[Vh]) || (bh[Vh] = hh[Vh], Bh = !0);
```

#### 46. `bundles/bloxd.io/main.js` (Changed code · before: `L484` → after: `L490-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L490-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L490-L494) · [Before (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L484)

```diff
-                 pZ.j.setItem("UseProfanityFilter", ZZ.useProfanityFilter), pZ.j.setItem("showChat", ZZ.showChat), pZ.j.setItem("showNewItemIndicator", ZZ.showNewItemIndicator), pZ.j.setItem("showFriendOnlineToasts", ZZ.showFriendOnlineToasts), pZ.j.setItem("friendRequestNotificat … [truncated]
+                 if (Oh.e.setItem("UseProfanityFilter", hh.useProfanityFilter), Oh.e.setItem("showChat", hh.showChat), Oh.e.setItem("showNewItemIndicator", hh.showNewItemIndicator), Oh.e.setItem("showFriendOnlineToasts", hh.showFriendOnlineToasts), Oh.e.setItem("friendRequestNotif … [truncated]
+                   if (hh.useWebGpu && (0, mh.c)(), db = hh.useWebGpu === Yh.j && hh.useWebGpu === (Yh.j && null === Yb()), db) Oh.e.removeItem(Vh.Nc), (0, lh.d)();
+                   else {
+                     Oh.e.setItem(Vh.Nc, hh.useWebGpu) || hh.useWebGpu || (0, mh.b)("setting"), (0, lh.f)(hh.useWebGpu, this.webGpuSettingWriter, Yb())
+                   } Oh.e.setItem("pixelScale", hh.pixelScale), Oh.e.setItem("pixelSmoothing", hh.pixelSmoothing), Oh.e.setItem("uiSize", hh.uiSize), Oh.e.setItem("showChunkBorders", hh.showChunkBorders), Oh.e.setItem("showWeaponRaycasts", hh.showWeaponRaycasts), Oh.e.setItem("hid … [truncated]
```

#### 47. `bundles/bloxd.io/main.js` (Changed code · before: `L487-L489` → after: `L497-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L497-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L497-L499) · [Before (L487-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L487-L489)

```diff
-                       aZ = (0, MZ.e)(),
-                       sZ = (0, MZ.q)();
-                     for (const GZ of Object.keys(QZ)) ZZ[GZ] !== fZ[GZ] && "cameraFOVPortrait" !== GZ && (ZZ[GZ] === QZ[GZ] ? pZ.j.removeItem(GZ) : pZ.j.setItem(GZ, ZZ[GZ]));
+                       xh = (0, Sh.d)(),
+                       Vh = (0, Sh.p)();
+                     for (const kh of Object.keys(Bh)) hh[kh] !== bh[kh] && "cameraFOVPortrait" !== kh && (hh[kh] === Bh[kh] ? Oh.e.removeItem(kh) : Oh.e.setItem(kh, hh[kh]));
```

#### 48. `bundles/bloxd.io/main.js` (Changed code · before: `L494` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L504) · [Before (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L494)

```diff
-               void 0 !== fZ.soundVolume && pZ.j.setItem("soundVol", fZ.soundVolume), void 0 !== fZ.musicVolume && pZ.j.setItem("musicVol", fZ.musicVolume), void 0 !== fZ.showDistantNametags && pZ.j.setItem("showDistantNametags", fZ.showDistantNametags), void 0 !== fZ.enabledDebug … [truncated]
+               void 0 !== bh.soundVolume && Oh.e.setItem("soundVol", bh.soundVolume), void 0 !== bh.musicVolume && Oh.e.setItem("musicVol", bh.musicVolume), void 0 !== bh.showDistantNametags && Oh.e.setItem("showDistantNametags", bh.showDistantNametags), void 0 !== bh.enabledDebug … [truncated]
```

#### 49. `bundles/bloxd.io/main.js` (Changed code · before: `L516` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L526) · [Before (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L516)

```diff
-               return Xf() ? ef.clientEscMenuOptions.antiAliasing : null !== (fZ = (0, KZ.e)(ZZ)) && void 0 !== fZ ? fZ : (0, KZ.i)()
+               return Sb() ? Ib.clientEscMenuOptions.antiAliasing : null !== (bh = (0, Th.b)(hh)) && void 0 !== bh ? bh : (0, Th.j)()
```

#### 50. `bundles/bloxd.io/main.js` (Changed code · before: `L519` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L529) · [Before (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L519)

```diff
-               (0, KZ.g)(ZZ);
+               (0, Th.f)(hh);
```

#### 51. `bundles/bloxd.io/main.js` (Changed code · before: `L521` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L531) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L521)

```diff
-               if (Xf() || (QZ = null !== fZ && void 0 !== fZ ? fZ : (0, KZ.i)()), QZ !== ef.clientEscMenuOptions.antiAliasing) {
+               if (Sb() || (Bh = null !== bh && void 0 !== bh ? bh : (0, Th.j)()), Bh !== Ib.clientEscMenuOptions.antiAliasing) {
```

#### 52. `bundles/bloxd.io/main.js` (Changed code · before: `L544` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L554) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L544)

```diff
-               let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, zZ.l)(),
+               let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Xh.n)(),
```

#### 53. `bundles/bloxd.io/main.js` (Changed code · before: `L547-L548` → after: `L557-L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L557-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L557-L558) · [Before (L547-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L547-L548)

```diff
-               const aZ = (0, zZ.w)(ZZ, fZ, QZ);
-               return (0, zZ.C)() && !0 === pZ.j.getItem(sZ.Kc) && (pZ.j.removeItem(sZ.Kc), (0, oZ.c)()), aZ
+               const xh = (0, Xh.w)(hh, bh, Bh) || (0, mh.b)("loss");
+               return (0, Xh.D)() && !0 === Oh.e.getItem(Vh.Nc) && (Oh.e.removeItem(Vh.Nc), (0, lh.d)()), xh
```

#### 54. `bundles/bloxd.io/main.js` (Changed code · before: `L551` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L561) · [Before (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L551)

```diff
-               (0, hZ.d)(ZZ) && (0, zZ.C)() && Lf && ef.clientEscMenuOptions.useWebGpu && (Wf = bf(), this.setEscMenuOptionsUnstored({
+               (0, Kh.e)(hh) && (0, Xh.D)() && db && Ib.clientEscMenuOptions.useWebGpu && (Lb = Yb(), this.setEscMenuOptionsUnstored({
```

#### 55. `bundles/bloxd.io/main.js` (Changed code · before: `L556` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L566) · [Before (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L556)

```diff
-               return (0, zZ.M)() || null !== Af() || (0, uZ.b)() || (0, vZ.c)()
+               return (0, Xh.J)() || null !== Qb() || (0, th.c)() || (0, Hh.e)()
```

#### 56. `bundles/bloxd.io/main.js` (Changed code · before: `L559` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L569) · [Before (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L559)

```diff
-               return (0, zZ.C)()
+               return (0, Xh.D)()
```

#### 57. `bundles/bloxd.io/main.js` (Changed code · before: `L562` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L572) · [Before (L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L562)

```diff
-               return Lf ? Wf : null
+               return db ? Lb : null
```

#### 58. `bundles/bloxd.io/main.js` (Changed code · before: `L565` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L575) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L565)

```diff
-               !0 === pZ.j.getItem(nZ.N) && (0, CZ.hasUsableWebGpuAdapter)()
+               !0 === Oh.e.getItem(Ch.U) && (0, Wh.hasUsableWebGpuAdapter)()
```

#### 59. `bundles/bloxd.io/main.js` (Changed code · before: `L609` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L619) · [Before (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L609)

```diff
-         }, , , (ZZ, fZ, QZ) => {
+         }, , , , (hh, bh, Bh) => {
```

#### 60. `bundles/bloxd.io/main.js` (Changed code · before: `L611` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L621) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L611)

```diff
-             d: () => yZ,
+             e: () => vh,
```

#### 61. `bundles/bloxd.io/main.js` (Changed code · before: `L614-L615` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L624-L625) · [Before (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L614-L615)

```diff
-             l: () => NZ,
-             p: () => IZ
+             i: () => Rh,
+             m: () => oh
```

#### 62. `bundles/bloxd.io/main.js` (Changed code · before: `L617` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L627) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L617)

```diff
-           var aZ = QZ(30),
+           var xh = Bh(28),
```

#### 63. `bundles/bloxd.io/main.js` (Changed code · before: `L627` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L637) · [Before (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L627)

```diff
-               super(...arguments), this.oq = !1, this.Aq = [], this.Yq = {}
+               super(...arguments), this.BX = !1, this.lX = [], this.FX = {}
```

#### 64. `bundles/bloxd.io/main.js` (Changed code · before: `L631` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L641) · [Before (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L631)

```diff
-               this.oq || !QZ ? this.emit(ZZ, fZ) : this.Aq.push({
+               this.BX || !Bh ? this.emit(hh, bh) : this.lX.push({
```

#### 65. `bundles/bloxd.io/main.js` (Changed code · before: `L638-L639` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L648-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L648-L649) · [Before (L638-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L638-L639)

```diff
-               const aZ = this.mq(ZZ, fZ);
-               return this.on(ZZ, aZ), this.Yq[ZZ] = (null !== (QZ = this.Yq[ZZ]) && void 0 !== QZ ? QZ : 0) + 1, {
+               const xh = this.bK(hh, bh);
+               return this.on(hh, xh), this.FX[hh] = (null !== (Bh = this.FX[hh]) && void 0 !== Bh ? Bh : 0) + 1, {
```

#### 66. `bundles/bloxd.io/main.js` (Changed code · before: `L648` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L658) · [Before (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L648)

```diff
-               const QZ = this.mq(ZZ, fZ);
+               const Bh = this.bK(hh, bh);
```

#### 67. `bundles/bloxd.io/main.js` (Changed code · before: `L657-L658` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L667-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L667-L668) · [Before (L657-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L657-L658)

```diff
-                 QZ = this.Yq[fZ];
-               QZ > 1 ? this.Yq[fZ] = QZ - 1 : 1 === QZ && delete this.Yq[fZ]
+                 Bh = this.FX[bh];
+               Bh > 1 ? this.FX[bh] = Bh - 1 : 1 === Bh && delete this.FX[bh]
```

#### 68. `bundles/bloxd.io/main.js` (Changed code · before: `L665` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L675) · [Before (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L665)

```diff
-                   console.error(`Error in PubSub listener for event ${ZZ}:`, aZ)
+                   console.error(`Error in PubSub listener for event ${hh}:`, xh)
```

#### 69. `bundles/bloxd.io/main.js` (Changed code · before: `L670` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L680) · [Before (L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L670)

```diff
-               this.oq = ZZ, ZZ && (this.Aq.forEach((ZZ => {
+               this.BX = hh, hh && (this.lX.forEach((hh => {
```

#### 70. `bundles/bloxd.io/main.js` (Changed code · before: `L675-L676` → after: `L685-L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L685-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L685-L686) · [Before (L675-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L675-L676)

```diff
-                 this.jI(fZ, QZ)
-               })), this.Aq = [])
+                 this.OW(bh, Bh)
+               })), this.lX = [])
```

#### 71. `bundles/bloxd.io/main.js` (Changed code · before: `L679` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L689) · [Before (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L679)

```diff
-               this.Aq = []
+               this.lX = []
```

#### 72. `bundles/bloxd.io/main.js` (Changed code · before: `L685` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L695) · [Before (L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L685)

```diff
-             NZ.Cz(!0)
+             Rh.lK(!0)
```

#### 73. `bundles/bloxd.io/main.js` (Changed code · before: `L694` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L704) · [Before (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L694)

```diff
-         }, , , , , , , ZZ => {
+         }, , , , , hh => {
```

#### 74. `bundles/bloxd.io/main.js` (Changed code · before: `L707` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L717) · [Before (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L707)

```diff
-               rZ = QZ ? QZ + fZ : fZ;
+               Zh = Bh ? Bh + bh : bh;
```

#### 75. `bundles/bloxd.io/main.js` (Changed code · before: `L712` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L722) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L712)

```diff
-             0 === --ZZ._eventsCount ? ZZ._events = new aZ : delete ZZ._events[fZ]
+             0 === --hh._eventsCount ? hh._events = new xh : delete hh._events[bh]
```

#### 76. `bundles/bloxd.io/main.js` (Changed code · before: `L724` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L734) · [Before (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L724)

```diff
-             var fZ = QZ ? QZ + ZZ : ZZ,
+             var bh = Bh ? Bh + hh : hh,
```

#### 77. `bundles/bloxd.io/main.js` (Changed code · before: `L731` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L741) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L731)

```diff
-             var fZ = QZ ? QZ + ZZ : ZZ,
+             var bh = Bh ? Bh + hh : hh,
```

#### 78. `bundles/bloxd.io/main.js` (Changed code · before: `L735` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L745) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L735)

```diff
-             var yZ = QZ ? QZ + ZZ : ZZ;
+             var vh = Bh ? Bh + hh : hh;
```

#### 79. `bundles/bloxd.io/main.js` (Changed code · before: `L783` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L793) · [Before (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L783)

```diff
-             var GZ = QZ ? QZ + ZZ : ZZ;
+             var kh = Bh ? Bh + hh : hh;
```

#### 80. `bundles/bloxd.io/main.js` (Changed code · before: `L790` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L800) · [Before (L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L790)

```diff
-               NZ.length ? this._events[GZ] = 1 === NZ.length ? NZ[0] : NZ : pZ(this, GZ)
+               Rh.length ? this._events[kh] = 1 === Rh.length ? Rh[0] : Rh : Oh(this, kh)
```

#### 81. `bundles/bloxd.io/main.js` (Changed code · before: `L793` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L803) · [Before (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L793)

```diff
-           }, yZ.prototype.UC = function(ZZ) {
+           }, vh.prototype.GW = function(hh) {
```

#### 82. `bundles/bloxd.io/main.js` (Changed code · before: `L795` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L805) · [Before (L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L795)

```diff
-             return ZZ ? (fZ = QZ ? QZ + ZZ : ZZ, this._events[fZ] && pZ(this, fZ)) : (this._events = new aZ, this._eventsCount = 0), this
+             return hh ? (bh = Bh ? Bh + hh : hh, this._events[bh] && Oh(this, bh)) : (this._events = new xh, this._eventsCount = 0), this
```

#### 83. `bundles/bloxd.io/main.js` (Changed code · before: `L797` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L807) · [Before (L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L797)

```diff
-         }, , , , (ZZ, fZ, QZ) => {
+         }, , , , , , (hh, bh, Bh) => {
```

#### 84. `bundles/bloxd.io/main.js` (Changed code · before: `L801-L805` → after: `L813-L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L813-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L813-L815) · [Before (L801-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L801-L805)

```diff
-             j: () => JZ,
-             m: () => cZ,
-             t: () => AZ,
-             p: () => WZ,
-             w: () => hZ
+             l: () => Yh,
+             k: () => Qh,
+             n: () => Kh
```

#### 85. `bundles/bloxd.io/main.js` (Changed code · before: `L807` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L817) · [Before (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L807)

```diff
-           var aZ = QZ(42),
+           var xh = Bh(39),
```

#### 86. `bundles/bloxd.io/main.js` (Changed code · before: `L809` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L819) · [Before (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L809)

```diff
-             GZ = QZ(47),
+             kh = Bh(41),
```

#### 87. `bundles/bloxd.io/main.js` (Changed code · before: `L811-L812` → after: `L821-L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L821-L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L821-L822) · [Before (L811-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L811-L812)

```diff
-             yZ = QZ(52),
-             rZ = QZ(61);
+             vh = Bh(45),
+             Zh = Bh(47);
```

#### 88. `bundles/bloxd.io/main.js` (Changed code · before: `L840` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L850) · [Before (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L840)

```diff
-               return ZZ.startsWith(rZ.d) ? ZZ.slice(rZ.d.length) : null
+               return hh.startsWith(Zh.b) ? hh.slice(Zh.b.length) : null
```

#### 89. `bundles/bloxd.io/main.js` (Changed code · before: `L863` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L873) · [Before (L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L863)

```diff
-                   fZ.push(`${QZ}:${aZ.join("/")}`)
+                   bh.push(`${Bh}:${xh.join("/")}`)
```

#### 90. `bundles/bloxd.io/main.js` (Changed code · before: `L867` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L877) · [Before (L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L867)

```diff
-               null === fZ || fZ.length > 3e3 ? console.warn("Key bindings not kept after reload: " + (null === fZ ? "a key name the bindings cookie can't hold" : `${fZ.length} characters, over 3000`)) : "" === fZ ? this.cookies.removeItem(NZ, {
+               null === bh || bh.length > 3e3 ? console.warn("Key bindings not kept after reload: " + (null === bh ? "a key name the bindings cookie can't hold" : `${bh.length} characters, over 3000`)) : "" === bh ? this.cookies.removeItem(Rh, {
```

#### 91. `bundles/bloxd.io/main.js` (Changed code · before: `L877` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L887) · [Before (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L877)

```diff
-               return `bloxd-${ZZ}`
+               return `bloxd-${hh}`
```

#### 92. `bundles/bloxd.io/main.js` (Changed code · before: `L905` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L915) · [Before (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L905)

```diff
-                   ...QZ ? zZ : qZ,
+                   ...Bh ? Xh : fh,
```

#### 93. `bundles/bloxd.io/main.js` (Changed code · before: `L917` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L927) · [Before (L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L917)

```diff
-                 return console.error("Caught error", QZ, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (fZ = this._cachedVals[ZZ]) && void 0 !== fZ ? fZ : null
+                 return console.error("Caught error", Bh, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (bh = this._cachedVals[hh]) && void 0 !== bh ? bh : null
```

#### 94. `bundles/bloxd.io/main.js` (Changed code · before: `L926` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L936) · [Before (L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L926)

```diff
-                 pZ().remove(ZZ, fZ ? zZ : qZ)
+                 Oh().remove(hh, bh ? Xh : fh)
```

#### 95. `bundles/bloxd.io/main.js` (Changed code · before: `L959` → after: `L969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L969) · [Before (L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L959)

```diff
-                 return console.error("Caught error", sZ, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
+                 return console.error("Caught error", Vh, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
```

#### 96. `bundles/bloxd.io/main.js` (Changed code · before: `L991` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1001) · [Before (L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L991)

```diff
-                 return console.error("Caught error", QZ, "when attempting to read from sessionStorage."), null !== (fZ = this._cachedVals[ZZ]) && void 0 !== fZ ? fZ : null
+                 return console.error("Caught error", Bh, "when attempting to read from sessionStorage."), null !== (bh = this._cachedVals[hh]) && void 0 !== bh ? bh : null
```

#### 97. `bundles/bloxd.io/main.js` (Changed code · before: `L1018` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1028) · [Before (L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1018)

```diff
-                 return null !== (aZ = this._cachedVals[ZZ]) && void 0 !== aZ ? aZ : null
+                 return null !== (xh = this._cachedVals[hh]) && void 0 !== xh ? xh : null
```

#### 98. `bundles/bloxd.io/main.js` (Changed code · before: `L1040` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1050) · [Before (L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1040)

```diff
-                   for (let aZ, sZ, GZ = 0, pZ = 0; sZ = ZZ.charAt(pZ++); ~sZ && (aZ = GZ % 4 ? 64 * aZ + sZ : sZ, GZ++ % 4) ? fZ += String.fromCharCode(255 & aZ >> (-2 * GZ & 6)) : 0) sZ = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(sZ);
+                   for (let xh, Vh, kh = 0, Oh = 0; Vh = hh.charAt(Oh++); ~Vh && (xh = kh % 4 ? 64 * xh + Vh : Vh, kh++ % 4) ? bh += String.fromCharCode(255 & xh >> (-2 * kh & 6)) : 0) Vh = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Vh);
```

#### 99. `bundles/bloxd.io/main.js` (Changed code · before: `L1047` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1057) · [Before (L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1047)

```diff
-               return pZ ? sZ = pZ : (sZ = SZ.FZAkcO(sZ), ZZ[GZ] = sZ), sZ
+               return Oh ? Vh = Oh : (Vh = Lh.FZAkcO(Vh), hh[kh] = Vh), Vh
```

#### 100. `bundles/bloxd.io/main.js` (Changed code · before: `L1082` → after: `L1092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1092) · [Before (L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1082)

```diff
-                 GZ && (NZ = (0, yZ.c)(NZ), IZ && (IZ = (0, yZ.c)(IZ)));
+                 kh && (Rh = (0, vh.h)(Rh), oh && (oh = (0, vh.h)(oh)));
```

#### 101. `bundles/bloxd.io/main.js` (Changed code · before: `L1094` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1104) · [Before (L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1094)

```diff
-         }, , , , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , (hh, bh, Bh) => {
```

#### 102. `bundles/bloxd.io/main.js` (Changed code · before: `L1226` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1236) · [Before (L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1226)

```diff
-                 return ZZ instanceof this ? ZZ : GZ.resolve(new this(sZ), ZZ)
+                 return hh instanceof this ? hh : kh.resolve(new this(Vh), hh)
```

#### 103. `bundles/bloxd.io/main.js` (Changed code · before: `L1275` → after: `L1285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1285) · [Before (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1275)

```diff
-                 return this.state !== rZ ? IZ(QZ, this.state === yZ ? ZZ : fZ, this.outcome) : this.queue.push(new gZ(QZ, ZZ, fZ)), QZ
+                 return this.state !== Zh ? oh(Bh, this.state === vh ? hh : bh, this.outcome) : this.queue.push(new nh(Bh, hh, bh)), Bh
```

#### 104. `bundles/bloxd.io/main.js` (Changed code · before: `L1648` → after: `L1658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1658) · [Before (L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1648)

```diff
-                       return ZZ ? fZ : XZ(fZ)
+                       return hh ? bh : Jh(bh)
```

#### 105. `bundles/bloxd.io/main.js` (Changed code · before: `L1924` → after: `L1934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1934) · [Before (L1924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1924)

```diff
-                   ZZ instanceof ArrayBuffer ? (aZ = ZZ, sZ += Qf) : (aZ = ZZ.buffer, "[object Int8Array]" === QZ ? sZ += sf : "[object Uint8Array]" === QZ ? sZ += Gf : "[object Uint8ClampedArray]" === QZ ? sZ += pf : "[object Int16Array]" === QZ ? sZ += yf : "[object Uint16Array] … [truncated]
+                   hh instanceof ArrayBuffer ? (xh = hh, Vh += Bb) : (xh = hh.buffer, "[object Int8Array]" === Bh ? Vh += Vb : "[object Uint8Array]" === Bh ? Vh += kb : "[object Uint8ClampedArray]" === Bh ? Vh += Ob : "[object Int16Array]" === Bh ? Vh += vb : "[object Uint16Array] … [truncated]
```

#### 106. `bundles/bloxd.io/main.js` (Changed code · before: `L1948` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1958) · [Before (L1948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1948)

```diff
-                   case Qf:
+                   case Bb:
```

#### 107. `bundles/bloxd.io/main.js` (Changed code · before: `L1950` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1960) · [Before (L1950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1950)

```diff
-                   case af:
+                   case xb:
```

#### 108. `bundles/bloxd.io/main.js` (Changed code · before: `L1954` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1964) · [Before (L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1954)

```diff
-                   case sf:
+                   case Vb:
```

#### 109. `bundles/bloxd.io/main.js` (Changed code · before: `L1956` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1966) · [Before (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1956)

```diff
-                   case Gf:
+                   case kb:
```

#### 110. `bundles/bloxd.io/main.js` (Changed code · before: `L1958` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1968) · [Before (L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1958)

```diff
-                   case pf:
+                   case Ob:
```

#### 111. `bundles/bloxd.io/main.js` (Changed code · before: `L1960` → after: `L1970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1970) · [Before (L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1960)

```diff
-                   case yf:
+                   case vb:
```

#### 112. `bundles/bloxd.io/main.js` (Changed code · before: `L1962` → after: `L1972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1972) · [Before (L1962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1962)

```diff
-                   case Nf:
+                   case Rb:
```

#### 113. `bundles/bloxd.io/main.js` (Changed code · before: `L1964` → after: `L1974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1974) · [Before (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1964)

```diff
-                   case rf:
+                   case Zb:
```

#### 114. `bundles/bloxd.io/main.js` (Changed code · before: `L1966` → after: `L1976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1976) · [Before (L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1966)

```diff
-                   case gf:
+                   case nb:
```

#### 115. `bundles/bloxd.io/main.js` (Changed code · before: `L1968` → after: `L1978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1978) · [Before (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1968)

```diff
-                   case If:
+                   case ob:
```

#### 116. `bundles/bloxd.io/main.js` (Changed code · before: `L1970` → after: `L1980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1980) · [Before (L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1970)

```diff
-                   case Cf:
+                   case Wb:
```

#### 117. `bundles/bloxd.io/main.js` (Changed code · before: `L1976` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L1986) · [Before (L1976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L1976)

```diff
-               var of = {
+               var mb = {
```

#### 118. `bundles/bloxd.io/main.js` (Changed code · before: `L2008` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2018) · [Before (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2008)

```diff
-                 return QZ.KJ = of, sZ
+                 return Bh.aK = mb, Vh
```

#### 119. `bundles/bloxd.io/main.js` (Changed code · before: `L2030` → after: `L2040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2040) · [Before (L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2030)

```diff
-                         aZ && (aZ = sZ.KJ.deserialize(aZ)), fZ(aZ)
+                         xh && (xh = Vh.aK.deserialize(xh)), bh(xh)
```

#### 120. `bundles/bloxd.io/main.js` (Changed code · before: `L2050` → after: `L2060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2060) · [Before (L2050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2050)

```diff
-                             if (NZ && (NZ = sZ.KJ.deserialize(NZ)), void 0 !== (NZ = ZZ(NZ, rZ.key, yZ + 1))) return void fZ(NZ)
+                             if (Rh && (Rh = Vh.aK.deserialize(Rh)), void 0 !== (Rh = hh(Rh, Zh.key, vh + 1))) return void bh(Rh)
```

#### 121. `bundles/bloxd.io/main.js` (Changed code · before: `L2070` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2080) · [Before (L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2070)

```diff
-                     rZ.KJ.serialize(fZ, (function(fZ, NZ) {
+                     Zh.aK.serialize(bh, (function(bh, Rh) {
```

#### 122. `bundles/bloxd.io/main.js` (Changed code · before: `L2281` → after: `L2291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2291) · [Before (L2281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2281)

```diff
-                 return QZ.keyPrefix = kf(ZZ, fZ._defaultConfig), Df() ? (fZ._dbInfo = QZ, QZ.KJ = of, NZ.resolve()) : NZ.reject()
+                 return Bh.keyPrefix = sb(hh, bh._defaultConfig), zb() ? (bh._dbInfo = Bh, Bh.aK = mb, Rh.resolve()) : Rh.reject()
```

#### 123. `bundles/bloxd.io/main.js` (Changed code · before: `L2301` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2311) · [Before (L2301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2301)

```diff
-                   return aZ && (aZ = fZ.KJ.deserialize(aZ)), aZ
+                   return xh && (xh = bh.aK.deserialize(xh)), xh
```

#### 124. `bundles/bloxd.io/main.js` (Changed code · before: `L2313` → after: `L2323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2323) · [Before (L2313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2313)

```diff
-                         if (NZ && (NZ = fZ.KJ.deserialize(NZ)), void 0 !== (NZ = ZZ(NZ, rZ.substring(sZ), pZ++))) return NZ
+                         if (Rh && (Rh = bh.aK.deserialize(Rh)), void 0 !== (Rh = hh(Rh, Zh.substring(Vh), Oh++))) return Rh
```

#### 125. `bundles/bloxd.io/main.js` (Changed code · before: `L2371` → after: `L2381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2381) · [Before (L2371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2371)

```diff
-                     pZ.KJ.serialize(fZ, (function(fZ, aZ) {
+                     Oh.aK.serialize(bh, (function(bh, xh) {
```

#### 126. `bundles/bloxd.io/main.js` (Changed code · before: `L2519` → after: `L2529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2529) · [Before (L2519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2519)

```diff
-                     var fZ = NZ.resolve(of);
+                     var bh = Rh.resolve(mb);
```

#### 127. `bundles/bloxd.io/main.js` (Changed code · before: `L2591` → after: `L2601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2601) · [Before (L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2591)

```diff
-         }, , , , , (ZZ, fZ, QZ) => {
+         }, , (hh, bh, Bh) => {
```

#### 128. `bundles/bloxd.io/main.js` (Changed code · before: `L2660` → after: `L2670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2670) · [Before (L2660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2660)

```diff
-         }, , , , , (ZZ, fZ, QZ) => {
+         }, , , , (hh, bh, Bh) => {
```

#### 129. `bundles/bloxd.io/main.js` (Changed code · before: `L2662-L2663` → after: `L2672-L2673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2672-L2673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2672-L2673) · [Before (L2662-L2663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2662-L2663)

```diff
-             b: () => sZ,
-             c: () => rZ
+             d: () => Vh,
+             h: () => Zh
```

#### 130. `bundles/bloxd.io/main.js` (Changed code · before: `L2735` → after: `L2745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2745) · [Before (L2735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2735)

```diff
-             return QZ ? sZ : ZZ
+             return Bh ? Vh : hh
```

#### 131. `bundles/bloxd.io/main.js` (Changed code · before: `L2737` → after: `L2747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2747) · [Before (L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2737)

```diff
-         }, , , , , , , , , (ZZ, fZ, QZ) => {
+         }, , (hh, bh, Bh) => {
```

#### 132. `bundles/bloxd.io/main.js` (Changed code · before: `L2739` → after: `L2749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2749) · [Before (L2739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2739)

```diff
-             d: () => sZ,
+             b: () => Vh,
```

#### 133. `bundles/bloxd.io/main.js` (Changed code · before: `L2938` → after: `L2948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2948) · [Before (L2938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2938)

```diff
-         }, , , , , , , , (ZZ, fZ, QZ) => {
+         }, , , (hh, bh, Bh) => {
```

#### 134. `bundles/bloxd.io/main.js` (Changed code · before: `L2940` → after: `L2950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2950) · [Before (L2940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2940)

```diff
-             c: () => sZ
+             d: () => Vh
```

#### 135. `bundles/bloxd.io/main.js` (Changed code · before: `L2946` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2956) · [Before (L2946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2946)

```diff
-             return null !== (ZZ = aZ.j.getItem("soundVol")) && void 0 !== ZZ ? ZZ : .5
+             return null !== (hh = xh.e.getItem("soundVol")) && void 0 !== hh ? hh : .5
```

#### 136. `bundles/bloxd.io/main.js` (Changed code · before: `L2949-L2951` → after: `L2961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L2961) · [Before (L2949-L2951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L2949-L2951)

```diff
-           ZZ.exports = QZ(78)
-         }, , , , (ZZ, fZ, QZ) => {
-           var aZ = QZ(83),
+           var xh = Bh(59),
```

#### 137. `bundles/bloxd.io/main.js` (Changed code · before: `L3062-L3063` → after: `L3072-L3073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3072-L3073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3072-L3073) · [Before (L3062-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3062-L3063)

```diff
-                   case sZ:
-                   case GZ:
+                   case Vh:
+                   case kh:
```

#### 138. `bundles/bloxd.io/main.js` (Changed code · before: `L3084` → after: `L3094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3094) · [Before (L3084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3084)

```diff
-                   return null === ZZ || "object" !== typeof ZZ ? null : "function" === typeof(ZZ = CZ && ZZ[CZ] || ZZ["@@iterator"]) ? ZZ : null
+                   return null === hh || "object" !== typeof hh ? null : "function" === typeof(hh = Wh && hh[Wh] || hh["@@iterator"]) ? hh : null
```

#### 139. `bundles/bloxd.io/main.js` (Changed code · before: `L3238` → after: `L3248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3248) · [Before (L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3238)

```diff
-         }, , , , , ZZ => {
+         }, , hh => {
```

#### 140. `bundles/bloxd.io/main.js` (Changed code · before: `L3271` → after: `L3281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3281) · [Before (L3271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3271)

```diff
-         }, , , , , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , (hh, bh, Bh) => {
```

#### 141. `bundles/bloxd.io/main.js` (Changed code · before: `L3278-L3282` → after: `L3288-L3292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3288-L3292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3288-L3292) · [Before (L3278-L3282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3278-L3282)

```diff
-           }(), ZZ.exports = QZ(100)
-         }, , , , , , , , (ZZ, fZ, QZ) => {
-           var aZ = QZ(74),
-             sZ = QZ(83),
-             GZ = QZ(105);
+           }(), hh.exports = Bh(69)
+         }, , , (hh, bh, Bh) => {
+           var xh = Bh(52),
+             Vh = Bh(59),
+             kh = Bh(74);
```

#### 142. `bundles/bloxd.io/main.js` (Changed code · before: `L3369` → after: `L3379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3379) · [Before (L3369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3369)

```diff
-             }(fZ) && (null === QZ ? ZZ.removeAttribute(fZ) : ZZ.setAttribute(fZ, "" + QZ)) : sZ.mustUseProperty ? ZZ[sZ.propertyName] = null === QZ ? 3 !== sZ.type && "" : QZ : (fZ = sZ.attributeName, aZ = sZ.attributeNamespace, null === QZ ? ZZ.removeAttribute(fZ) : (QZ = 3 ===  … [truncated]
+             }(bh) && (null === Bh ? hh.removeAttribute(bh) : hh.setAttribute(bh, "" + Bh)) : Vh.mustUseProperty ? hh[Vh.propertyName] = null === Bh ? 3 !== Vh.type && "" : Bh : (bh = Vh.attributeName, xh = Vh.attributeNamespace, null === Bh ? hh.removeAttribute(bh) : (Bh = 3 ===  … [truncated]
```

#### 143. `bundles/bloxd.io/main.js` (Changed code · before: `L3410` → after: `L3420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3420) · [Before (L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3410)

```diff
-             return null === ZZ || "object" !== typeof ZZ ? null : "function" === typeof(ZZ = YZ && ZZ[YZ] || ZZ["@@iterator"]) ? ZZ : null
+             return null === hh || "object" !== typeof hh ? null : "function" === typeof(hh = jh && hh[jh] || hh["@@iterator"]) ? hh : null
```

#### 144. `bundles/bloxd.io/main.js` (Changed code · before: `L3508` → after: `L3518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3518) · [Before (L3508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3508)

```diff
-               case AZ:
+               case Yh:
```

#### 145. `bundles/bloxd.io/main.js` (Changed code · before: `L3510` → after: `L3520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3520) · [Before (L3510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3510)

```diff
-               case bZ:
+               case ih:
```

#### 146. `bundles/bloxd.io/main.js` (Changed code · before: `L3512` → after: `L3522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3522) · [Before (L3512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3512)

```diff
-               case SZ:
+               case Lh:
```

#### 147. `bundles/bloxd.io/main.js` (Changed code · before: `L3514` → after: `L3524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3524) · [Before (L3514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3514)

```diff
-               case WZ:
+               case Qh:
```

#### 148. `bundles/bloxd.io/main.js` (Changed code · before: `L3516` → after: `L3526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3526) · [Before (L3516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3516)

```diff
-               case XZ:
+               case Jh:
```

#### 149. `bundles/bloxd.io/main.js` (Changed code · before: `L3518` → after: `L3528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3528) · [Before (L3518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3518)

```diff
-               case dZ:
+               case Sh:
```

#### 150. `bundles/bloxd.io/main.js` (Changed code · before: `L3522` → after: `L3532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3532) · [Before (L3522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3522)

```diff
-               case eZ:
+               case dh:
```

#### 151. `bundles/bloxd.io/main.js` (Changed code · before: `L3524` → after: `L3534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3534) · [Before (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3524)

```diff
-               case LZ:
+               case ph:
```

#### 152. `bundles/bloxd.io/main.js` (Changed code · before: `L3526` → after: `L3536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3536) · [Before (L3526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3526)

```diff
-               case MZ:
+               case Ih:
```

#### 153. `bundles/bloxd.io/main.js` (Changed code · before: `L3529` → after: `L3539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3539) · [Before (L3529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3529)

```diff
-               case EZ:
+               case ah:
```

#### 154. `bundles/bloxd.io/main.js` (Changed code · before: `L3531` → after: `L3541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3541) · [Before (L3531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3531)

```diff
-               case iZ:
+               case gh:
```

#### 155. `bundles/bloxd.io/main.js` (Changed code · before: `L3533` → after: `L3543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3543) · [Before (L3533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3533)

```diff
-               case tZ:
+               case Nh:
```

#### 156. `bundles/bloxd.io/main.js` (Changed code · before: `L3617` → after: `L3627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3627) · [Before (L3617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3617)

```diff
-               checked: null != QZ ? QZ : ZZ._wrapperState.initialChecked
+               checked: null != Bh ? Bh : hh._wrapperState.initialChecked
```

#### 157. `bundles/bloxd.io/main.js` (Changed code · before: `L3736` → after: `L3746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3746) · [Before (L3736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3736)

```diff
-           var zf, hf, of = (hf = function(ZZ, fZ) {
+           var Xb, Kb, mb = (Kb = function(hh, bh) {
```

#### 158. `bundles/bloxd.io/main.js` (Changed code · before: `L3917` → after: `L3927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3927) · [Before (L3917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3917)

```diff
-             ZZ: switch (fZ) {
+             hh: switch (bh) {
```

#### 159. `bundles/bloxd.io/main.js` (Changed code · before: `L3983` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L3993) · [Before (L3983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L3983)

```diff
-             return 3 === fZ.tag ? QZ : null
+             return 3 === bh.tag ? Bh : null
```

#### 160. `bundles/bloxd.io/main.js` (Changed code · before: `L4055` → after: `L4065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L4065) · [Before (L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L4055)

```diff
-                 return QZ.stateNode.current === QZ ? ZZ : fZ
+                 return Bh.stateNode.current === Bh ? hh : bh
```

#### 161. `bundles/bloxd.io/main.js` (Changed code · before: `L4267` → after: `L4277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L4277) · [Before (L4267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L4267)

```diff
-             return 0 !== (ZZ = -1073741825 & ZZ.pendingLanes) ? ZZ : 1073741824 & ZZ ? 1073741824 : 0
+             return 0 !== (hh = -1073741825 & hh.pendingLanes) ? hh : 1073741824 & hh ? 1073741824 : 0
```

#### 162. `bundles/bloxd.io/main.js` (Changed code · before: `L4391` → after: `L4401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L4401) · [Before (L4391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L4391)

```diff
-             return ga = sZ.slice(ZZ, 1 < fZ ? 1 - fZ : void 0)
+             return Zx = Vh.slice(hh, 1 < bh ? 1 - bh : void 0)
```

#### 163. `bundles/bloxd.io/main.js` (Changed code · before: `L4396` → after: `L4406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L4406) · [Before (L4396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L4396)

```diff
-             return "charCode" in ZZ ? 0 === (ZZ = ZZ.charCode) && 13 === fZ && (ZZ = 13) : ZZ = fZ, 10 === ZZ && (ZZ = 13), 32 <= ZZ || 13 === ZZ ? ZZ : 0
+             return "charCode" in hh ? 0 === (hh = hh.charCode) && 13 === bh && (hh = 13) : hh = bh, 10 === hh && (hh = 13), 32 <= hh || 13 === hh ? hh : 0
```

#### 164. `bundles/bloxd.io/main.js` (Changed code · before: `L4410` → after: `L4420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L4420) · [Before (L4410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L4410)

```diff
-               return this.isDefaultPrevented = (null != sZ.defaultPrevented ? sZ.defaultPrevented : !1 === sZ.returnValue) ? Ka : va, this.isPropagationStopped = va, this
+               return this.isDefaultPrevented = (null != Vh.defaultPrevented ? Vh.defaultPrevented : !1 === Vh.returnValue) ? ox : Wx, this.isPropagationStopped = Wx, this
```

#### 165. `bundles/bloxd.io/main.js` (Changed code · before: `L4671` → after: `L4681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L4681) · [Before (L4671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L4671)

```diff
-           function as(ZZ, fZ, QZ, aZ) {
+           function bV(hh, bh, Bh, xh) {
```

#### 166. `bundles/bloxd.io/main.js` (Changed code · before: `L4712` → after: `L4722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L4722) · [Before (L4712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L4712)

```diff
-               if (as(fZ, Gs, ZZ, Mf(ZZ)), ZZ = ps, Yf) ZZ(fZ);
+               if (bV(bh, xV, hh, db(hh)), hh = VV, cb) hh(bh);
```

#### 167. `bundles/bloxd.io/main.js` (Changed code · before: `L4770` → after: `L4780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L4780) · [Before (L4770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L4770)

```diff
-               ZZ: {
+               hh: {
```

#### 168. `bundles/bloxd.io/main.js` (Changed code · before: `L4812` → after: `L4822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L4822) · [Before (L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L4812)

```diff
-             var aZ = QZ.window === QZ ? QZ.document : 9 === QZ.nodeType ? QZ : QZ.ownerDocument;
+             var xh = Bh.window === Bh ? Bh.document : 9 === Bh.nodeType ? Bh : Bh.ownerDocument;
```

#### 169. `bundles/bloxd.io/main.js` (Changed code · before: `L4850` → after: `L4860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L4860) · [Before (L4850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L4850)

```diff
-               ZZ: {
+               hh: {
```

#### 170. `bundles/bloxd.io/main.js` (Changed code · before: `L4916` → after: `L4926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L4926) · [Before (L4916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L4916)

```diff
-             if (0 === (1 & fZ) && 0 === (2 & fZ) && null !== aZ) ZZ: for (;;) {
+             if (0 === (1 & bh) && 0 === (2 & bh) && null !== xh) hh: for (;;) {
```

#### 171. `bundles/bloxd.io/main.js` (Changed code · before: `L4950` → after: `L4960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L4960) · [Before (L4950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L4950)

```diff
-               ZZ: {
+               hh: {
```

#### 172. `bundles/bloxd.io/main.js` (Changed code · before: `L5000-L5002` → after: `L5010-L5012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5010-L5012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L5010-L5012) · [Before (L5000-L5002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L5000-L5002)

```diff
-                     case iQ:
-                     case HQ:
-                     case PQ:
+                     case aB:
+                     case NB:
+                     case gB:
```

#### 173. `bundles/bloxd.io/main.js` (Changed code · before: `L5005` → after: `L5015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L5015) · [Before (L5005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L5005)

```diff
-                     case UQ:
+                     case FB:
```

#### 174. `bundles/bloxd.io/main.js` (Changed code · before: `L5045-L5046` → after: `L5055-L5056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5055-L5056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L5055-L5056) · [Before (L5045-L5046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L5045-L5046)

```diff
-                 if (rZ = "mouseout" === ZZ || "pointerout" === ZZ, (!(yZ = "mouseover" === ZZ || "pointerover" === ZZ) || 0 !== (16 & fZ) || !(NZ = QZ.relatedTarget || QZ.fromElement) || !qG(NZ) && !NZ[vG]) && (rZ || yZ) && (yZ = sZ.window === sZ ? sZ : (yZ = sZ.ownerDocument) ?  … [truncated]
-                   if (gZ = Aa, uZ = "onMouseLeave", CZ = "onMouseEnter", vZ = "mouse", "pointerout" !== ZZ && "pointerover" !== ZZ || (gZ = ka, uZ = "onPointerLeave", CZ = "onPointerEnter", vZ = "pointer"), IZ = null == rZ ? yZ : hG(rZ), KZ = null == NZ ? yZ : hG(NZ), (yZ = new g … [truncated]
+                 if (Zh = "mouseout" === hh || "pointerout" === hh, (!(vh = "mouseover" === hh || "pointerover" === hh) || 0 !== (16 & bh) || !(Rh = Bh.relatedTarget || Bh.fromElement) || !Wk(Rh) && !Rh[Rk]) && (Zh || vh) && (vh = Vh.window === Vh ? Vh : (vh = Vh.ownerDocument) ?  … [truncated]
+                   if (nh = Cx, th = "onMouseLeave", Wh = "onMouseEnter", Hh = "mouse", "pointerout" !== hh && "pointerover" !== hh || (nh = sx, th = "onPointerLeave", Wh = "onPointerEnter", Hh = "pointer"), oh = null == Zh ? vh : Hk(Zh), Th = null == Rh ? vh : Hk(Rh), (vh = new n … [truncated]
```
