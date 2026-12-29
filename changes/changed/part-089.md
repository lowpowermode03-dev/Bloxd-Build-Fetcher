# Changed — Bundle Modifications Report (Part 089 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `89 / 97` (**374** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 088](part-088.md) · [Part 090 →](part-090.md)

## `bloxd.io` · `bundles/bloxd.io/main.css` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/main.css` (1396 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1)

#### 441. `bundles/bloxd.io/main.css` (Changed code · before: `L10807-L10808` → after: `L10688-L10689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10688-L10689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10688-L10689) · [Before (L10807-L10808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10807-L10808)

```diff
- .StorePortrait .StoreCta .NewButton {
-   font-size: 1.35rem
+ .StoreRecipientStrip .StoreRecipientMe:not(.StoreRecipientChecked).pad-focused {
+   border-color: rgba(255, 185, 20, .6)
```

#### 442. `bundles/bloxd.io/main.css` (Changed code · before: `L10811-L10812` → after: `L10692-L10695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10692-L10695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10692-L10695) · [Before (L10811-L10812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10811-L10812)

```diff
- .StorePortrait .StoreCta .NewButton .ButtonBody {
-   padding: .4rem .8rem
+ @media(hover:none) {
+   .StoreRecipientStrip .StoreRecipientMe:not(.StoreRecipientChecked):active {
+     border-color: rgba(255, 185, 20, .6)
+   }
```

#### 443. `bundles/bloxd.io/main.css` (Changed code · before: `L10815-L10816` → after: `L10698-L10700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10698-L10700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10698-L10700) · [Before (L10815-L10816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10815-L10816)

```diff
- .StorePortrait .StoreSuperRankDetail .StoreDetailHeader {
-   gap: .4rem 1.2rem
+ .StoreRecipientStrip .StoreRecipientMe.StoreRecipientChecked {
+   border-color: #ffb914;
+   color: #ffb914
```

#### 444. `bundles/bloxd.io/main.css` (Changed code · before: `L10819-L10821` → after: `L10703-L10716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10703-L10716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10703-L10716) · [Before (L10819-L10821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10819-L10821)

```diff
- .StorePortrait .StoreSuperRankDetail .StoreDetailHeader .StoreDetailBackButton,
- .StorePortrait .StoreSuperRankDetail .StoreDetailHeader .StoreTileTitle {
-   font-size: 1.8rem
+ .StoreRecipientStrip .StoreRecipientChips {
+   --headRoom: 0.8rem;
+   --scrollbarRoom: 0.6rem;
+   display: flex;
+   flex: 1 1;
+   gap: 0 .6rem;
+   height: calc(100% + var(--scrollbarRoom));
+   margin: calc(var(--headRoom)*-1) 0 calc(var(--scrollbarRoom)*-1);
+   min-width: 0;
+   overflow-x: auto;
+   overflow-y: hidden;
+   padding-top: var(--headRoom);
+   scrollbar-color: #3c4b68 transparent;
+   scrollbar-width: thin
```

#### 445. `bundles/bloxd.io/main.css` (Changed code · before: `L10824-L10827` → after: `L10719-L10721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10719-L10721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10719-L10721) · [Before (L10824-L10827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10824-L10827)

```diff
- .StorePortrait .StoreSuperRankDetail .StoreDetailHeader .StoreDetailRecipient {
-   grid-column: 1/-1;
-   justify-self: center;
-   max-width: 100%
+ .StoreRecipientStrip .StoreRecipientChips::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 446. `bundles/bloxd.io/main.css` (Changed code · before: `L10830-L10836` → after: `L10724-L10725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10724-L10725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10724-L10725) · [Before (L10830-L10836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10830-L10836)

```diff
- .StorePortrait .StoreSuperRankDetail .StoreSuperRankDetailBody {
-   align-items: center;
-   flex-direction: column;
-   gap: 1.2rem;
-   justify-content: flex-start;
-   overflow-y: auto;
-   padding: 1rem
+ .StoreRecipientStrip .StoreRecipientChips::-webkit-scrollbar-track {
+   background-color: transparent
```

#### 447. `bundles/bloxd.io/main.css` (Changed code · before: `L10839-L10840` → after: `L10728-L10730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10728-L10730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10728-L10730) · [Before (L10839-L10840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10839-L10840)

```diff
- .StorePortrait .StoreSuperRankDetail .StoreSuperRankVideo {
-   height: 15rem
+ .StoreRecipientStrip .StoreRecipientChips::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 448. `bundles/bloxd.io/main.css` (Changed code · before: `L10843-L10844` → after: `L10733-L10741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10733-L10741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10733-L10741) · [Before (L10843-L10844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10843-L10844)

```diff
- .StorePortrait .StoreSuperRankDetail .StoreSuperRankVideo .StoreSuperRankPlay {
-   font-size: 1.5rem
+ .StoreRecipientStrip .StoreRecipientChip {
+   background-color: rgba(57, 73, 128, .4);
+   border: .2rem solid #3c4b68;
+   box-sizing: border-box;
+   display: flex;
+   flex-shrink: 0;
+   font-size: 1.2rem;
+   height: calc(var(--stripHeight) - (var(--stripPad) + var(--stripBorder))*2);
+   max-width: min(18rem, 100%)
```

#### 449. `bundles/bloxd.io/main.css` (Changed code · before: `L10847` → after: `L10744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10744) · [Before (L10847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10847)

```diff
- .StorePortrait .StoreSuperRankDetail .StoreSuperRankDetailSide {
+ .StoreRecipientStrip .StoreRecipientChip .ProfilePreview {
```

#### 450. `bundles/bloxd.io/main.css` (Changed code · before: `L10849-L10852` → after: `L10746-L10748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10746-L10748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10746-L10748) · [Before (L10849-L10852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10849-L10852)

```diff
-   flex-shrink: 0;
-   max-height: none;
-   overflow-y: visible;
-   width: 100%
+   flex: 1 1 auto;
+   font-size: inherit;
+   padding: 0 .6rem 0 .4rem
```

#### 451. `bundles/bloxd.io/main.css` (Changed code · before: `L10855-L10857` → after: `L10751-L10752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10751-L10752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10751-L10752) · [Before (L10855-L10857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10855-L10857)

```diff
- .StorePortrait .StoreSuperRankDetail .StoreSuperRankDetailTable {
-   font-size: .9rem;
-   width: 100%
+ .StoreRecipientStrip .StoreRecipientChip .ProfilePreview .ProfilePreviewLeft {
+   transform: translateY(-.15em)
```

#### 452. `bundles/bloxd.io/main.css` (Changed code · before: `L10860-L10861` → after: `L10755-L10756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10755-L10756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10755-L10756) · [Before (L10860-L10861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10860-L10861)

```diff
- .StorePortrait .StoreSuperRankDetail .StoreSuperRankDetailTable .SuperRankPerksTable th {
-   min-width: 0
+ .StoreRecipientStrip .StoreRecipientChip .ProfilePreview .ProfilePicture {
+   font-size: .75em
```

#### 453. `bundles/bloxd.io/main.css` (Changed code · before: `L10864-L10865` → after: `L10759-L10760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10759-L10760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10759-L10760) · [Before (L10864-L10865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10864-L10865)

```diff
- .StorePortrait .StoreSuperRankDetail .StoreTileActions {
-   align-items: center
+ .StoreRecipientStrip .StoreRecipientChip .ProfilePreview .ProfilePreviewTrailing {
+   padding-left: .4rem
```

#### 454. `bundles/bloxd.io/main.css` (Changed code · before: `L10868-L10873` → after: `L10763-L10766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10763-L10766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10763-L10766) · [Before (L10868-L10873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10868-L10873)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup {
-   box-sizing: border-box;
-   max-height: 100%;
-   overflow-x: hidden;
-   overflow-y: auto;
-   overflow: hidden auto
+ @media(hover:hover) {
+   .StoreRecipientStrip .StoreRecipientChip:not(.StoreRecipientChecked):hover {
+     border-color: rgba(255, 185, 20, .6)
+   }
```

#### 455. `bundles/bloxd.io/main.css` (Changed code · before: `L10876-L10880` → after: `L10769-L10775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10769-L10775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10769-L10775) · [Before (L10876-L10880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10876-L10880)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup {
-     box-sizing: border-box;
-     max-width: none;
-     width: calc(100vw - 2rem)
+ .StoreRecipientStrip .StoreRecipientChip:not(.StoreRecipientChecked).pad-focused {
+   border-color: rgba(255, 185, 20, .6)
+ }
+ 
+ @media(hover:none) {
+   .StoreRecipientStrip .StoreRecipientChip:not(.StoreRecipientChecked):active {
+     border-color: rgba(255, 185, 20, .6)
```

#### 456. `bundles/bloxd.io/main.css` (Changed code · before: `L10884-L10889` → after: `L10779-L10780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10779-L10780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10779-L10780) · [Before (L10884-L10889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10884-L10889)

```diff
- .PremiumCurrencyPurchase {
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   max-width: 100%;
-   width: 40rem
+ .StoreRecipientStrip .StoreRecipientChip.StoreRecipientChecked {
+   border-color: #ffb914
```

#### 457. `bundles/bloxd.io/main.css` (Changed code · before: `L10892-L10893` → after: `L10783-L10786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10783-L10786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10783-L10786) · [Before (L10892-L10893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10892-L10893)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTitleGift {
-   color: #82b3f5
+ .StoreRecipientStrip .StoreRecipientLoader {
+   flex-shrink: 0;
+   font-size: 1.4rem;
+   width: 1em
```

#### 458. `bundles/bloxd.io/main.css` (Changed code · before: `L10896` → after: `L10789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10789) · [Before (L10896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10896)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseCard {
+ .StoreRecipientStrip .StoreRecipientSearch {
```

#### 459. `bundles/bloxd.io/main.css` (Changed code · before: `L10898` → after: `L10791-L10794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10791-L10794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10791-L10794) · [Before (L10898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10898)

```diff
-   background: #3c4b68;
+   background-color: #1d2540;
+   border: .2rem solid #3c4b68;
+   box-sizing: border-box;
+   cursor: text;
```

#### 460. `bundles/bloxd.io/main.css` (Changed code · before: `L10900-L10902` → after: `L10796-L10800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10796-L10800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10796-L10800) · [Before (L10900-L10902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10900-L10902)

```diff
-   gap: 1.2rem;
-   min-height: 6.4rem;
-   padding: .8rem
+   flex: 0 0 24rem;
+   gap: .5rem;
+   height: 100%;
+   min-width: 0;
+   padding: 0 .8rem
```

#### 461. `bundles/bloxd.io/main.css` (Changed code · before: `L10905-L10907` → after: `L10803-L10806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10803-L10806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10803-L10806) · [Before (L10905-L10907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10905-L10907)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseArt {
-   height: 6.4rem;
-   width: 6.4rem
+ @media(hover:hover) {
+   .StoreRecipientStrip .StoreRecipientSearch:not(.StoreRecipientChecked):not(.StoreRecipientSearchError):hover {
+     border-color: rgba(255, 185, 20, .6)
+   }
```

#### 462. `bundles/bloxd.io/main.css` (Changed code · before: `L10910-L10919` → after: `L10809-L10810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10809-L10810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10809-L10810) · [Before (L10910-L10919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10910-L10919)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseIcon {
-   align-items: flex-end;
-   background: #394980;
-   display: flex;
-   flex-shrink: 0;
-   height: 6.4rem;
-   justify-content: center;
-   overflow: hidden;
-   position: relative;
-   width: 6.4rem
+ .StoreRecipientStrip .StoreRecipientSearch:not(.StoreRecipientChecked):not(.StoreRecipientSearchError).pad-focused {
+   border-color: rgba(255, 185, 20, .6)
```

#### 463. `bundles/bloxd.io/main.css` (Changed code · before: `L10922-L10924` → after: `L10813-L10816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10813-L10816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10813-L10816) · [Before (L10922-L10924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10922-L10924)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseIcon.PremiumCurrencyPurchaseIconGems {
-   align-items: center;
-   background: none
+ @media(hover:none) {
+   .StoreRecipientStrip .StoreRecipientSearch:not(.StoreRecipientChecked):not(.StoreRecipientSearchError):active {
+     border-color: rgba(255, 185, 20, .6)
+   }
```

#### 464. `bundles/bloxd.io/main.css` (Changed code · before: `L10927-L10929` → after: `L10819-L10822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10819-L10822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10819-L10822) · [Before (L10927-L10929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10927-L10929)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseIcon.PremiumCurrencyPurchaseIconGems .PremiumCurrencyIcon {
-   height: 5rem;
-   width: 5rem
+ .StoreRecipientStrip .StoreRecipientSearch .StoreRecipientSearchIcon {
+   color: rgba(255, 185, 20, .6);
+   flex-shrink: 0;
+   font-size: 1.4rem
```

#### 465. `bundles/bloxd.io/main.css` (Changed code · before: `L10932-L10935` → after: `L10825-L10829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10825-L10829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10825-L10829) · [Before (L10932-L10935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10932-L10935)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseCardText {
-   align-items: flex-start;
-   color: #d2d2d2;
-   display: flex;
+ .StoreRecipientStrip .StoreRecipientSearch .StoreRecipientSearchInput {
+   background: transparent;
+   border: none;
+   box-shadow: none;
+   color: #fff;
```

#### 466. `bundles/bloxd.io/main.css` (Changed code · before: `L10937-L10939` → after: `L10831-L10832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10831-L10832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10831-L10832) · [Before (L10937-L10939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10937-L10939)

```diff
-   flex-direction: column;
-   font-size: 1.4rem;
-   gap: .2rem;
+   font-size: 1.5rem;
+   height: 100%;
```

#### 467. `bundles/bloxd.io/main.css` (Changed code · before: `L10944-L10950` → after: `L10838-L10839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10838-L10839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10838-L10839) · [Before (L10944-L10950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10944-L10950)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseCardText b {
-   color: #fff;
-   font-size: 1.8rem;
-   max-width: 100%;
-   overflow: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .StoreRecipientStrip .StoreRecipientSearch .StoreRecipientSearchInput::placeholder {
+   color: #adadad
```

#### 468. `bundles/bloxd.io/main.css` (Changed code · before: `L10953-L10954` → after: `L10842-L10846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10842-L10846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10842-L10846) · [Before (L10953-L10954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10953-L10954)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchasePerks {
-   justify-content: flex-start
+ .StoreRecipientStrip .StoreRecipientSearch .StoreRecipientClear {
+   cursor: pointer;
+   flex-shrink: 0;
+   font-size: 1.4rem;
+   padding: .3rem
```

#### 469. `bundles/bloxd.io/main.css` (Changed code · before: `L10957-L10961` → after: `L10849-L10850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10849-L10850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10849-L10850) · [Before (L10957-L10961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10957-L10961)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBanner {
-   font-size: 1.5rem;
-   font-weight: 800;
-   padding: .6rem 1rem;
-   text-align: left
+ .StoreRecipientStrip .StoreRecipientSearch.StoreRecipientChecked {
+   border-color: #ffb914
```

#### 470. `bundles/bloxd.io/main.css` (Changed code · before: `L10964-L10967` → after: `L10853-L10856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10853-L10856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10853-L10856) · [Before (L10964-L10967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10964-L10967)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBanner.PremiumCurrencyPurchaseBannerWarning {
-   background: rgba(255, 185, 20, .15);
-   border: .1rem solid #ffb914;
-   color: #ffd572
+ .StoreRecipientStrip .StoreRecipientSearch.StoreRecipientSearchError {
+   background: #1d2540;
+   border-color: #e94646;
+   color: #fff
```

#### 471. `bundles/bloxd.io/main.css` (Changed code · before: `L10970-L10972` → after: `L10859-L10861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10859-L10861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10859-L10861) · [Before (L10970-L10972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10970-L10972)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBonus {
-   color: #1dd06d;
-   white-space: nowrap
+ .StoreRecipientStrip .StoreRecipientSearch.StoreRecipientSearchError .StoreRecipientSearchIcon,
+ .StoreRecipientStrip .StoreRecipientSearch.StoreRecipientSearchError .StoreRecipientSearchInput {
+   color: #fff
```

#### 472. `bundles/bloxd.io/main.css` (Changed code · before: `L10975-L10976` → after: `L10864-L10865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10864-L10865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10864-L10865) · [Before (L10975-L10976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10975-L10976)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBlockPass {
-   min-height: 0
+ .StoreRecipientStrip .StoreRecipientSearch.StoreRecipientSearchPulse {
+   animation: storeSearchPulse .5s ease-in-out 3
```

#### 473. `bundles/bloxd.io/main.css` (Changed code · before: `L10979-L10980` → after: `L10868-L10882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10868-L10882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10868-L10882) · [Before (L10979-L10980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10979-L10980)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBlockPass .PremiumCurrencyPurchaseCardText b {
-   white-space: normal
+ .StoreRecipientStrip .StoreRecipientPopover {
+   --boxEdgeColour: #e94646;
+   --boxEdgeWidth: 0.2rem;
+   animation: storeNoticePop .25s ease-out;
+   box-sizing: border-box;
+   color: #ee6f6f;
+   font-size: 1.3rem;
+   font-weight: 800;
+   max-width: min(36rem, 100%);
+   padding: .6rem 1rem;
+   pointer-events: none;
+   position: absolute;
+   right: 0;
+   top: calc(100% + .6rem);
+   z-index: 1
```

#### 474. `bundles/bloxd.io/main.css` (Changed code · before: `L10983` → after: `L10885-L10890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10885-L10890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10885-L10890) · [Before (L10983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10983)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBlockPass .PremiumCurrencyPurchaseBlockPassButton {
+ .StoreRecipientStrip .StoreRecipientPopover.StoreRecipientPopoverSoft {
+   --boxEdgeColour: #ffb914;
+   color: #ffce5b
+ }
+ 
+ .StoreRecipientAvatar {
```

#### 475. `bundles/bloxd.io/main.css` (Changed code · before: `L10985` → after: `L10892-L10895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10892-L10895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10892-L10895) · [Before (L10985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10985)

```diff
-   font-size: 1.6rem
+   font-size: 1.87rem;
+   height: 2.8rem;
+   position: relative;
+   width: 2.8rem
```

#### 476. `bundles/bloxd.io/main.css` (Changed code · before: `L10988-L10993` → after: `L10898-L10905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10898-L10905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10898-L10905) · [Before (L10988-L10993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10988-L10993)

```diff
- @media(pointer:coarse) {
-   .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBlockPass .PremiumCurrencyPurchaseBlockPassButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StoreNotice {
+   animation: storeNoticePop .35s ease-out;
+   flex-shrink: 0;
+   font-size: 1.5rem;
+   font-weight: 800;
+   padding: .5rem 1rem;
+   position: relative;
+   text-align: center
```

#### 477. `bundles/bloxd.io/main.css` (Changed code · before: `L10996-L10997` → after: `L10908-L10915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10908-L10915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10908-L10915) · [Before (L10996-L10997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L10996-L10997)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUpLoading {
-   justify-content: center
+ .StoreNotice.StoreNoticeGiftSent {
+   --boxArt: linear-gradient(90deg, #f8b8d3, #f38ab6, #f8b8d3);
+   --boxArtOrigin: padding-box;
+   --boxArtPosition: 0 0;
+   --boxArtSize: auto;
+   --boxArtRepeat: repeat;
+   color: #4a0634;
+   cursor: pointer
```

#### 478. `bundles/bloxd.io/main.css` (Changed code · before: `L11000-L11001` → after: `L10918-L10920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10918-L10920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10918-L10920) · [Before (L11000-L11001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11000-L11001)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUp {
-   flex-wrap: wrap
+ .StoreNotice.StoreNoticeError {
+   background-color: rgba(233, 70, 70, .25);
+   border: .2rem solid #e94646
```

#### 479. `bundles/bloxd.io/main.css` (Changed code · before: `L11004-L11005` → after: `L10923-L10925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10923-L10925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10923-L10925) · [Before (L11004-L11005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11004-L11005)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUp .PremiumCurrencyPurchaseCardText {
-   flex-basis: auto
+ .Store .StoreScroller.StoreDailyDropOnly {
+   justify-content: center;
+   padding-inline: var(--storePad)
```

#### 480. `bundles/bloxd.io/main.css` (Changed code · before: `L11008-L11010` → after: `L10928-L10933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10928-L10933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10928-L10933) · [Before (L11008-L11010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11008-L11010)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUp .PremiumCurrencyPurchaseTopUpNeed {
-   min-width: 100%;
-   width: 0
+ .Store .StoreScroller.StoreDailyDropOnly .StoreDailyDropOnlyTile {
+   align-self: center;
+   display: flex;
+   flex-direction: column;
+   flex-shrink: 0;
+   width: min(26rem, 100%)
```

#### 481. `bundles/bloxd.io/main.css` (Changed code · before: `L11013` → after: `L10936-L10945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10936-L10945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10936-L10945) · [Before (L11013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11013)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUp .PremiumCurrencyPurchaseTopUpButton {
+ .Store .StoreScroller.StoreDailyDropOnly .StoreAppUpdateLine {
+   align-self: center;
+   color: #d2d2d2;
+   margin-top: .8rem;
+   text-align: center
+ }
+ 
+ .StorePackGrid {
+   grid-gap: var(--storeGap);
+   display: grid;
```

#### 482. `bundles/bloxd.io/main.css` (Changed code · before: `L11015-L11016` → after: `L10947-L10949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10947-L10949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10947-L10949) · [Before (L11015-L11016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11015-L11016)

```diff
-   font-size: 1.6rem;
-   margin-left: auto
+   gap: var(--storeGap);
+   grid-auto-rows: 22rem;
+   grid-template-columns: repeat(auto-fit, minmax(19rem, 1fr))
```

#### 483. `bundles/bloxd.io/main.css` (Changed code · before: `L11019-L11021` → after: `L10952-L10953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10952-L10953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10952-L10953) · [Before (L11019-L11021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11019-L11021)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseNotice {
-   font-size: 1.4rem;
-   text-align: inherit
+ .StoreTile:focus-visible {
+   outline: none
```

#### 484. `bundles/bloxd.io/main.css` (Changed code · before: `L11024-L11029` → after: `L10956-L10963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10956-L10963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10956-L10963) · [Before (L11024-L11029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11024-L11029)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseButtons {
-   display: flex;
-   font-size: 1.8rem;
-   gap: 1rem;
-   justify-content: space-between;
-   margin-top: .4rem
+ .StoreTile:focus-visible .StoreTileClip:after {
+   border: .4rem solid #fff;
+   box-shadow: inset 0 0 0 .3rem rgba(0, 0, 0, .7), 0 0 0 .2rem rgba(0, 0, 0, .7);
+   content: "";
+   inset: 0;
+   pointer-events: none;
+   position: absolute;
+   z-index: 5
```

#### 485. `bundles/bloxd.io/main.css` (Changed code · before: `L11032-L11038` → after: `L10966-L10971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10966-L10971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10966-L10971) · [Before (L11032-L11038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11032-L11038)

```diff
- .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons {
-   background: #2e3a66;
-   bottom: -1.5rem;
-   margin: 0 -1.5rem -1.5rem;
-   padding: 1rem 1.5rem 1.5rem;
-   position: sticky;
-   z-index: 1
+ .StoreTile {
+   --boxStripColour: #0b0f1a;
+   cursor: pointer;
+   flex-direction: column;
+   isolation: isolate;
+   justify-content: flex-end
```

#### 486. `bundles/bloxd.io/main.css` (Changed code · before: `L11041-L11042` → after: `L10974-L10979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10974-L10979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10974-L10979) · [Before (L11041-L11042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11041-L11042)

```diff
- .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons>.GoldButton {
-   flex-grow: 1
+ .StoreTile,
+ .StoreTile .StoreTileClip {
+   display: flex;
+   min-height: 0;
+   min-width: 0;
+   position: relative
```

#### 487. `bundles/bloxd.io/main.css` (Changed code · before: `L11045-L11048` → after: `L10982-L10990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10982-L10990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10982-L10990) · [Before (L11045-L11048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11045-L11048)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons {
-     flex-wrap: wrap
-   }
+ .StoreTile .StoreTileClip {
+   align-items: inherit;
+   align-self: stretch;
+   border-radius: inherit;
+   flex: 1 1 auto;
+   flex-direction: inherit;
+   justify-content: inherit;
+   overflow: hidden
+ }
```

#### 488. `bundles/bloxd.io/main.css` (Changed code · before: `L11050-L11052` → after: `L10992-L10994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10992-L10994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10992-L10994) · [Before (L11050-L11052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11050-L11052)

```diff
-   .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons>.GoldButton {
-     flex-basis: 100%;
-     order: -1
+ @media(hover:hover) {
+   .StoreTile:hover .StorePackCharacter {
+     translate: 0 -.4rem
```

#### 489. `bundles/bloxd.io/main.css` (Changed code · before: `L11055-L11056` → after: `L10998-L11008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R10998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L10998-L11008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L10998-L11008) · [Before (L11055-L11056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11055-L11056)

```diff
-   .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons>:not(.GoldButton) {
-     flex: 1 1
+ .StoreTile.pad-focused .StorePackCharacter {
+   translate: 0 -.4rem
+ }
+ 
+ .StoreTile.StoreTileGift {
+   --boxEdgeColour: rgba(243, 138, 182, .6)
+ }
+ 
+ @media(hover:hover) {
+   .StoreTile.StoreTileGift:hover {
+     --boxEdgeColour: #f38ab6
```

#### 490. `bundles/bloxd.io/main.css` (Changed code · before: `L11060-L11061` → after: `L11012-L11041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11012-L11041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11012-L11041) · [Before (L11060-L11061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11060-L11061)

```diff
- .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBuy {
-   align-items: center;
+ .StoreTile.StoreTileGift.pad-focused {
+   --boxEdgeColour: #f38ab6
+ }
+ 
+ .StoreTile .PackBackground {
+   z-index: 0
+ }
+ 
+ .StoreTile .StoreTileScrim {
+   background: linear-gradient(180deg, transparent, rgba(29, 37, 64, .8) 45%, rgba(29, 37, 64, .96));
+   height: 70%;
+   inset: auto 0 0 0;
+   pointer-events: none;
+   position: absolute;
+   z-index: 2
+ }
+ ... (14 more added lines; see GitHub link above)
```

#### 491. `bundles/bloxd.io/main.css` (Changed code · before: `L11063` → after: `L11043-L11048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11043-L11048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11043-L11048) · [Before (L11063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11063)

```diff
-   gap: .6rem
+   flex-direction: column;
+   gap: .5rem;
+   min-width: 0;
+   padding: 1.2rem;
+   position: relative;
+   z-index: 3
```

#### 492. `bundles/bloxd.io/main.css` (Changed code · before: `L11066-L11067` → after: `L11051-L11054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11051-L11054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11051-L11054) · [Before (L11066-L11067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11066-L11067)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.BuyOrGiftPopup .PremiumCurrencyPurchase {
-   width: 46rem
+ .StoreTile .StoreTilePitch {
+   color: #fde9b5;
+   font-size: 1.5rem;
+   font-weight: 800
```

#### 493. `bundles/bloxd.io/main.css` (Changed code · before: `L11070-L11074` → after: `L11057-L11060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11057-L11060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11057-L11060) · [Before (L11070-L11074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11070-L11074)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip {
-   --chipHeight: calc(var(--stripHeight) - (var(--stripPad) + var(--stripBorder))*2);
-   flex-wrap: wrap;
-   height: auto;
-   row-gap: .6rem
+ .StoreTile .StoreTileMeta {
+   color: #f6f6f6;
+   font-size: 1.3rem;
+   font-weight: 800
```

#### 494. `bundles/bloxd.io/main.css` (Changed code · before: `L11077-L11078` → after: `L11063-L11064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11063-L11064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11063-L11064) · [Before (L11077-L11078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11077-L11078)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientLabel {
-   display: none
+ .StoreTile .StoreTileMeta .StoreTileOwned {
+   color: #4ad98a
```

#### 495. `bundles/bloxd.io/main.css` (Changed code · before: `L11081-L11083` → after: `L11067-L11072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11067-L11072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11067-L11072) · [Before (L11081-L11083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11081-L11083)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientRadios {
-   flex: 1 1 100%;
-   height: var(--chipHeight)
+ .StoreTile .StoreTileActions {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .6rem 1.2rem;
+   max-width: 100%
```

#### 496. `bundles/bloxd.io/main.css` (Changed code · before: `L11086-L11090` → after: `L11075-L11078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11075-L11078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11075-L11078) · [Before (L11086-L11090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11086-L11090)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientSearch,
- .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripNoChips .StoreRecipientSearch {
-   flex: 1 1 100%;
-   height: var(--chipHeight);
-   max-width: none
+ .StoreTileNote {
+   color: #fde9b5;
+   font-size: 1.25rem;
+   font-weight: 800
```

#### 497. `bundles/bloxd.io/main.css` (Changed code · before: `L11093-L11097` → after: `L11081-L11083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11081-L11083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11081-L11083) · [Before (L11093-L11097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11093-L11097)

```diff
- @media(pointer:coarse) {
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip {
-     --chipHeight: max(calc(var(--stripHeight) - (var(--stripPad) + var(--stripBorder))*2), 44px);
-     row-gap: 1rem
-   }
+ .StoreTileNote.StoreTileNoteGift {
+   color: #f8b8d3
+ }
```

#### 498. `bundles/bloxd.io/main.css` (Changed code · before: `L11099-L11102` → after: `L11085-L11087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11085-L11087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11085-L11087) · [Before (L11099-L11102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11099-L11102)

```diff
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientChip,
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientMe {
-     height: var(--chipHeight)
-   }
+ .StoreTileNote.StoreTileNoteError {
+   color: #f39898
+ }
```

#### 499. `bundles/bloxd.io/main.css` (Changed code · before: `L11104-L11106` → after: `L11089-L11092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11089-L11092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11089-L11092) · [Before (L11104-L11106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11104-L11106)

```diff
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientClear {
-     position: relative
-   }
+ .StoreTileNote.StoreManageSubscription {
+   color: #82b3f5;
+   position: relative
+ }
```

#### 500. `bundles/bloxd.io/main.css` (Changed code · before: `L11108` → after: `L11094-L11095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11094-L11095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11094-L11095) · [Before (L11108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11108)

```diff
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientClear:before {
+ @media(pointer:coarse) {
+   .StoreTileNote.StoreManageSubscription:before {
```

#### 501. `bundles/bloxd.io/main.css` (Changed code · before: `L11115-L11123` → after: `L11102-L11104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11102-L11104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11102-L11104) · [Before (L11115-L11123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11115-L11123)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientRadios {
-     flex: 1 1;
-     min-width: 0
-   }
- 
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientSearch {
-     flex: 0 1 18rem;
-     min-width: 0
+ @media(hover:hover) {
+   .StoreTileNote.StoreManageSubscription:hover {
+     color: #f6f6f6
```

#### 502. `bundles/bloxd.io/main.css` (Changed code · before: `L11126-L11128` → after: `L11108-L11110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11108-L11110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11108-L11110) · [Before (L11126-L11128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11126-L11128)

```diff
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripNoChips .StoreRecipientRadios {
-     flex: 0 0 auto
-   }
+ .StoreTileNote.StoreManageSubscription.pad-focused {
+   color: #f6f6f6
+ }
```

#### 503. `bundles/bloxd.io/main.css` (Changed code · before: `L11130-L11131` → after: `L11112-L11114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11112-L11114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11112-L11114) · [Before (L11130-L11131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11130-L11131)

```diff
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripNoChips .StoreRecipientSearch {
-     flex: 1 1
+ @media(hover:none) {
+   .StoreTileNote.StoreManageSubscription:active {
+     color: #f6f6f6
```

#### 504. `bundles/bloxd.io/main.css` (Changed code · before: `L11135-L11176` → after: `L11118-L11126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11118-L11126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11118-L11126) · [Before (L11135-L11176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11135-L11176)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientPopover {
-   position: static;
-   scroll-margin-bottom: 9rem
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientPopover {
-     scroll-margin-bottom: 12rem
-   }
- }
- 
- .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientPopover {
-   animation: none;
-   flex: 1 1 100%;
-   max-width: none
- }
- ... (26 more removed lines; see GitHub link above)
+ .StoreTileTitle {
+   font-size: 2.4rem;
+   font-weight: 900;
+   line-height: 1.3;
+   max-width: 100%;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   text-shadow: 0 .2rem 0 rgba(0, 0, 0, .45);
+   white-space: nowrap
```

#### 505. `bundles/bloxd.io/main.css` (Changed code · before: `L11179-L11181` → after: `L11129-L11133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11129-L11133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11129-L11133) · [Before (L11179-L11181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11179-L11181)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftUngiftable {
-   color: #d2d2d2;
-   font-weight: 600
+ .StoreSuperRankTitle {
+   align-items: center;
+   color: #ffce5b;
+   display: inline-flex;
+   gap: .5rem
```

#### 506. `bundles/bloxd.io/main.css` (Changed code · before: `L11184-L11185` → after: `L11136-L11145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11136-L11145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11136-L11145) · [Before (L11184-L11185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11184-L11185)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .HyperRankTilePerks {
-   grid-template-columns: repeat(2, minmax(0, 1fr))
+ .StoreChip {
+   font-size: 1.15rem;
+   font-weight: 900;
+   letter-spacing: .04em;
+   max-width: 100%;
+   overflow: hidden;
+   padding: .2rem .6rem;
+   text-overflow: ellipsis;
+   text-transform: uppercase;
+   white-space: nowrap
```

#### 507. `bundles/bloxd.io/main.css` (Changed code · before: `L11188-L11189` → after: `L11148-L11152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11148-L11152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11148-L11152) · [Before (L11188-L11189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11188-L11189)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .HyperRankTilePerks li {
-   text-align: start;
+ .StoreChip.StoreChipGift {
+   text-wrap: balance;
+   background-color: #f38ab6;
+   color: #4a0634;
+   line-height: 1.25;
```

#### 508. `bundles/bloxd.io/main.css` (Changed code · before: `L11193-L11195` → after: `L11156-L11158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11156-L11158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11156-L11158) · [Before (L11193-L11195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11193-L11195)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftUpgradeText {
-   font-size: 1.5rem;
-   text-align: center
+ .StoreCta {
+   max-width: 100%;
+   min-width: 0
```

#### 509. `bundles/bloxd.io/main.css` (Changed code · before: `L11198-L11203` → after: `L11161-L11162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11161-L11162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11161-L11162) · [Before (L11198-L11203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11198-L11203)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSent {
-   color: #82b3f5;
-   font-size: 2rem;
-   overflow-wrap: anywhere;
-   padding: 2rem 0;
-   text-align: center
+ .StoreCta.StoreCtaHighlight {
+   animation: loginResumeHighlight .8s ease-in-out 3
```

#### 510. `bundles/bloxd.io/main.css` (Changed code · before: `L11206-L11207` → after: `L11165-L11166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11165-L11166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11165-L11166) · [Before (L11206-L11207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11206-L11207)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSent+.PremiumCurrencyPurchaseButtons {
-   justify-content: center
+ .StoreCta.StoreCtaLabelFirst .NewButton .ButtonBody {
+   flex-direction: row
```

#### 511. `bundles/bloxd.io/main.css` (Changed code · before: `L11210-L11213` → after: `L11169-L11170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11169-L11170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11169-L11170) · [Before (L11210-L11213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11210-L11213)

```diff
- @media(pointer:coarse) {
-   .PremiumCurrencyPurchase.BuyOrGift>.PremiumCurrencyPurchaseButtons>* {
-     min-height: 44px
-   }
+ .StoreCta.StoreCtaLabelFirst .NewButton .ButtonBody .StoreCtaPrice {
+   order: 0
```

#### 512. `bundles/bloxd.io/main.css` (Changed code · before: `L11216-L11217` → after: `L11173-L11174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11173-L11174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11173-L11174) · [Before (L11216-L11217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11216-L11217)

```diff
- .PremiumCurrencyPurchase.BuyOrGift>.PremiumCurrencyPurchaseButtons.BuyOrGiftCancelOnly {
-   justify-content: center
+ .StoreCta.StoreCtaLabelFirst .NewButton .ButtonBody .StoreCtaIcon {
+   flex-shrink: 0
```

#### 513. `bundles/bloxd.io/main.css` (Changed code · before: `L11220-L11221` → after: `L11177-L11180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11177-L11180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11177-L11180) · [Before (L11220-L11221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11220-L11221)

```diff
- .PremiumCurrencyPurchase.BuyOrGift>.PremiumCurrencyPurchaseButtons.BuyOrGiftCancelOnly>.RedButton {
-   flex: 0 1 auto
+ .StoreCta .NewButton {
+   font-size: 1.5rem;
+   font-weight: 800;
+   max-width: 100%
```

#### 514. `bundles/bloxd.io/main.css` (Changed code · before: `L11224-L11225` → after: `L11183-L11185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11183-L11185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11183-L11185) · [Before (L11224-L11225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11224-L11225)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe {
-   align-items: stretch;
+ .StoreCta .NewButton .ButtonBody {
+   align-items: center;
+   box-sizing: border-box;
```

#### 515. `bundles/bloxd.io/main.css` (Changed code · before: `L11227-L11228` → after: `L11187-L11196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11187-L11196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11187-L11196) · [Before (L11227-L11228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11227-L11228)

```diff
-   flex-direction: column;
-   gap: .6rem
+   flex-direction: row-reverse;
+   flex-wrap: wrap;
+   gap: 1rem .5rem;
+   height: calc(1.3em + 1rem);
+   justify-content: center;
+   line-height: 1.3;
+   min-width: 0;
+   overflow: hidden;
+   padding: .5rem 1.2rem;
+   white-space: nowrap
```

#### 516. `bundles/bloxd.io/main.css` (Changed code · before: `L11231-L11232` → after: `L11199-L11204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11199-L11204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11199-L11204) · [Before (L11231-L11232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11231-L11232)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe>.BuyOrGiftSubscribeButton {
-   width: 100%
+ .StoreCta .StoreCtaLabel {
+   max-width: 100%;
+   min-width: 0;
+   overflow: hidden;
+   padding: 2px;
+   text-overflow: ellipsis
```

#### 517. `bundles/bloxd.io/main.css` (Changed code · before: `L11235-L11237` → after: `L11207-L11214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11207-L11214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11207-L11214) · [Before (L11235-L11237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11235-L11237)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .StoreSubscribeChoices>.BuyOrGiftSubscribeButton {
-   font-size: 1.5rem;
-   font-weight: 800
+ .StoreCta .StoreCtaLabelPending {
+   background-color: rgba(23, 29, 51, .3);
+   display: inline-block;
+   height: .8em;
+   overflow: hidden;
+   position: relative;
+   vertical-align: middle;
+   width: 3em
```

#### 518. `bundles/bloxd.io/main.css` (Changed code · before: `L11240-L11241` → after: `L11217-L11226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11217-L11226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11217-L11226) · [Before (L11240-L11241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11240-L11241)

```diff
- .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .NewButton .ButtonBody {
-   height: auto
+ .StoreCta .StoreCtaLabelPending:after {
+   animation: loadingShimmer 1.8s ease-in-out infinite;
+   background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
+   content: "";
+   height: 100%;
+   left: 0;
+   pointer-events: none;
+   position: absolute;
+   top: 0;
+   width: 300%
```

#### 519. `bundles/bloxd.io/main.css` (Changed code · before: `L11244-L11249` → after: `L11229-L11231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11229-L11231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11229-L11231) · [Before (L11244-L11249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11244-L11249)

```diff
- @media(pointer:coarse) {
- 
-   .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .BuyOrGiftSubscribeButton,
-   .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .BuyOrGiftSubscribeRestore {
-     min-height: 44px
-   }
+ .StoreCta .StoreCtaLabelPending[data-off-screen]:after,
+ html[data-app-covered] .WholeAppWrapper .StoreCta .StoreCtaLabelPending:after {
+   animation-play-state: paused
```

#### 520. `bundles/bloxd.io/main.css` (Changed code · before: `L11252-L11259` → after: `L11234-L11238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11234-L11238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11234-L11238) · [Before (L11252-L11259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11252-L11259)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .PremiumCurrencyPurchase.BuyOrGift:has(.AppStoreSubscribeTerms) {
-     gap: .6rem
-   }
- 
-   .PremiumCurrencyPurchase.BuyOrGift:has(.AppStoreSubscribeTerms)>.PremiumCurrencyPurchaseCard:not(.PremiumCurrencyPurchaseTopUp, .PremiumCurrencyPurchaseTopUpLoading) {
-     min-height: 0;
-     padding: .4rem .8rem
+ @media(prefers-reduced-motion:reduce) {
+   .StoreCta .StoreCtaLabelPending {
+     background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
+     background-repeat: no-repeat;
+     background-size: 300% 100%
```

#### 521. `bundles/bloxd.io/main.css` (Changed code · before: `L11262-L11264` → after: `L11241-L11242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11241-L11242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11241-L11242) · [Before (L11262-L11264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11262-L11264)

```diff
-   .PremiumCurrencyPurchase.BuyOrGift:has(.AppStoreSubscribeTerms)>.PremiumCurrencyPurchaseCard>.PremiumCurrencyPurchaseArt {
-     height: 3.2rem;
-     width: 3.2rem
+   .StoreCta .StoreCtaLabelPending:after {
+     display: none
```

#### 522. `bundles/bloxd.io/main.css` (Changed code · before: `L11268-L11269` → after: `L11246-L11248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11246-L11248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11246-L11248) · [Before (L11268-L11269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11268-L11269)

```diff
- .PremiumCurrencyPurchase.BuyOrGift:has(.BuyOrGiftButtonsWithTierGift) .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientPopover {
-   scroll-margin-bottom: calc(12rem + 44px)
+ .StoreCta .StoreCtaPrice {
+   flex-shrink: 0;
+   order: -1
```

#### 523. `bundles/bloxd.io/main.css` (Changed code · before: `L11272-L11275` → after: `L11251-L11253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11251-L11253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11251-L11253) · [Before (L11272-L11275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11272-L11275)

```diff
- .PremiumCurrencyProductArt {
-   container-type: size;
-   align-items: flex-end;
-   background: #394980;
+ .StoreCta .StoreCtaLead,
+ .StoreCta .StoreCtaPrice {
+   align-items: center;
```

#### 524. `bundles/bloxd.io/main.css` (Changed code · before: `L11277-L11280` → after: `L11255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11255) · [Before (L11277-L11280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11277-L11280)

```diff
-   flex-shrink: 0;
-   justify-content: center;
-   overflow: hidden;
-   position: relative
+   gap: .5rem
```

#### 525. `bundles/bloxd.io/main.css` (Changed code · before: `L11283-L11285` → after: `L11258-L11266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11258-L11266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11258-L11266) · [Before (L11283-L11285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11283-L11285)

```diff
- .PremiumCurrencyProductArt .PackBackground {
-   inset: 0;
-   position: absolute
+ .StoreSuperRankTile {
+   --boxArt: radial-gradient(circle at 78% 40%, rgba(255, 214, 102, .5), transparent 55%), linear-gradient(135deg, #3d2a00, #6e4800 50%, #715209);
+   --boxArtOrigin: padding-box, padding-box;
+   --boxArtPosition: 0 0, 0 0;
+   --boxArtSize: auto, auto;
+   --boxArtRepeat: repeat, repeat;
+   --boxEdgeColour: #b3820e;
+   flex-shrink: 0;
+   height: 19rem
```

#### 526. `bundles/bloxd.io/main.css` (Changed code · before: `L11288` → after: `L11269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11269) · [Before (L11288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11288)

```diff
- .PremiumCurrencyProductArt img {
+ .StoreSuperRankTile .StoreSuperRankArt {
```

#### 527. `bundles/bloxd.io/main.css` (Changed code · before: `L11290` → after: `L11271-L11275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11271-L11275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11271-L11275) · [Before (L11290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11290)

```diff
-   height: 92%;
+   background-position: 50%;
+   background-repeat: no-repeat;
+   background-size: contain;
+   bottom: 4%;
+   filter: drop-shadow(0 .4rem .4rem rgba(0, 0, 0, .4));
```

#### 528. `bundles/bloxd.io/main.css` (Changed code · before: `L11295-L11302` → after: `L11280-L11283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11280-L11283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11280-L11283) · [Before (L11295-L11302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11295-L11302)

```diff
-   position: relative
- }
- 
- .PremiumCurrencyProductArt>.fa-shirt {
-   align-self: center;
-   color: #ffb914;
-   height: 50%;
-   width: 50%
+   position: absolute;
+   right: 3%;
+   top: 8%;
+   width: 38%
```

#### 529. `bundles/bloxd.io/main.css` (Changed code · before: `L11305-L11306` → after: `L11286-L11287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11286-L11287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11286-L11287) · [Before (L11305-L11306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11305-L11306)

```diff
- .PremiumCurrencyProductArt.PremiumCurrencyProductArtRank {
-   align-items: center
+ .StoreSuperRankTile .StoreTileContent {
+   max-width: 62%
```

#### 530. `bundles/bloxd.io/main.css` (Changed code · before: `L11309-L11310` → after: `L11290-L11291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11290-L11291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11290-L11291) · [Before (L11309-L11310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11309-L11310)

```diff
- .PremiumCurrencyProductArt.PremiumCurrencyProductArtRank img {
-   height: 80%
+ .StoreSuperRankTile .StoreTileTitle {
+   font-size: 3rem
```

#### 531. `bundles/bloxd.io/main.css` (Changed code · before: `L11313-L11314` → after: `L11294-L11303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11294-L11303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11294-L11303) · [Before (L11313-L11314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11313-L11314)

```diff
- .PremiumCurrencyProductArt.PremiumCurrencyProductArtSuper {
-   background: radial-gradient(circle at 78% 40%, rgba(255, 214, 102, .5), transparent 55%), linear-gradient(135deg, #3d2a00, #6e4800 50%, #715209)
+ .StorePerks {
+   grid-gap: .4rem 2rem;
+   display: grid;
+   font-size: 1.5rem;
+   font-weight: 800;
+   gap: .4rem 2rem;
+   grid-template-columns: repeat(2, max-content);
+   list-style: none;
+   margin: 0;
+   padding: 0
```

#### 532. `bundles/bloxd.io/main.css` (Changed code · before: `L11317` → after: `L11306-L11311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11306-L11311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11306-L11311) · [Before (L11317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11317)

```diff
- @keyframes buyButtonPulse {
+ .StorePerks li {
+   align-items: center;
+   display: flex;
+   gap: .5rem;
+   white-space: nowrap
+ }
```

#### 533. `bundles/bloxd.io/main.css` (Changed code · before: `L11319-L11322` → after: `L11313-L11315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11313-L11315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11313-L11315) · [Before (L11319-L11322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11319-L11322)

```diff
-   0%,
-   to {
-     transform: scale(1)
-   }
+ .StorePerks li svg {
+   color: #4ad98a
+ }
```

#### 534. `bundles/bloxd.io/main.css` (Changed code · before: `L11324-L11326` → after: `L11317-L11321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11317-L11321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11317-L11321) · [Before (L11324-L11326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11324-L11326)

```diff
-   50% {
-     transform: scale(1.05)
-   }
+ .StoreSuperRankMeterArea {
+   display: flex;
+   flex-direction: column;
+   gap: .3rem;
+   width: min(100%, 24rem)
```

#### 535. `bundles/bloxd.io/main.css` (Changed code · before: `L11329-L11332` → after: `L11324-L11328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11324-L11328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11324-L11328) · [Before (L11329-L11332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11329-L11332)

```diff
- .CosmeticShopContainer {
-   align-items: center;
-   gap: 1rem;
-   justify-content: center
+ .StoreSuperRankMeterArea .StoreSuperRankDaysLeft {
+   color: #fff3c4;
+   font-size: 1.5rem;
+   font-weight: 800;
+   line-height: 1.2
```

#### 536. `bundles/bloxd.io/main.css` (Changed code · before: `L11335-L11336` → after: `L11331-L11334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11331-L11334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11331-L11334) · [Before (L11335-L11336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11335-L11336)

```diff
- .CosmeticPackPrice {
-   font-weight: 800
+ .StoreSuperRankMeterArea .StoreSuperRankMeter {
+   background-color: rgba(0, 0, 0, .4);
+   height: .8rem;
+   overflow: hidden
```

#### 537. `bundles/bloxd.io/main.css` (Changed code · before: `L11339-L11343` → after: `L11337-L11340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11337-L11340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11337-L11340) · [Before (L11339-L11343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11339-L11343)

```diff
- .CosmeticShopBanner {
-   --boxEdgeWidth: 0.3rem;
-   border-image: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 1;
-   border-image-width: var(--boxEdgeWidth);
-   flex-shrink: 0
+ .StoreSuperRankMeterArea .StoreSuperRankMeter i {
+   background: linear-gradient(90deg, #ffce5b, #ffb914);
+   display: block;
+   height: 100%
```

#### 538. `bundles/bloxd.io/main.css` (Changed code · before: `L11346-L11353` → after: `L11343-L11344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11343-L11344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11343-L11344) · [Before (L11346-L11353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11346-L11353)

```diff
- .CosmeticShopBanner .CosmeticShopBannerHeader {
-   align-items: center;
-   color: #fff;
-   display: flex;
-   font-size: 1.8rem;
-   gap: .8rem;
-   justify-content: center;
-   padding: .6rem 2rem
+ .StoreSuperRankMeterArea.StoreSuperRankMeterUrgent .StoreSuperRankDaysLeft {
+   color: #ffd2d2
```

#### 539. `bundles/bloxd.io/main.css` (Changed code · before: `L11356-L11360` → after: `L11347-L11348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11347-L11348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11347-L11348) · [Before (L11356-L11360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11356-L11360)

```diff
- .CosmeticShopBanner .CosmeticShopBannerHeader .CosmeticShopBannerIcon {
-   background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d);
-   background-clip: text;
-   -webkit-background-clip: text;
-   color: transparent
+ .StoreSuperRankMeterArea.StoreSuperRankMeterUrgent .StoreSuperRankMeter i {
+   background: linear-gradient(90deg, #ee6f6f, #e94646)
```

#### 540. `bundles/bloxd.io/main.css` (Changed code · before: `L11363-L11366` → after: `L11351-L11352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11351-L11352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11351-L11352) · [Before (L11363-L11366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11363-L11366)

```diff
- .CosmeticShopBanner .CosmeticShopBannerHeader .CosmeticShopBannerSubtitle,
- .CosmeticShopBanner .CosmeticShopBannerHeader .CosmeticShopBannerTitle,
- .CosmeticShopBanner .CosmeticShopBannerHeader .CountdownTime {
-   font-weight: 800
+ .StoreSuperRankTile.StoreSuperRankTileUrgent {
+   --boxEdgeColour: #ee6f6f
```

#### 541. `bundles/bloxd.io/main.css` (Changed code · before: `L11369-L11370` → after: `L11355-L11357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11355-L11357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11355-L11357) · [Before (L11369-L11370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11369-L11370)

```diff
- .CosmeticShopBanner .CosmeticShopBannerHeader .CountdownTime {
-   color: #ffb914
+ .StoreSuperRankTile.StoreSuperRankTileUrgent .StoreSuperRankEnding {
+   color: #ffe1e1;
+   max-width: 40rem
```

#### 542. `bundles/bloxd.io/main.css` (Changed code · before: `L11373-L11375` → after: `L11360-L11361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11360-L11361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11360-L11361) · [Before (L11373-L11375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11373-L11375)

```diff
- .CosmeticShopBanner .CosmeticShopBannerContent {
-   align-items: center;
-   color: #fff;
+ .StorePackTile .StorePackCharacters {
+   align-items: flex-start;
```

#### 543. `bundles/bloxd.io/main.css` (Changed code · before: `L11377` → after: `L11363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11363) · [Before (L11377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11377)

```diff
-   font-size: 1.4rem;
+   inset: .4rem .4rem 0 .4rem;
```

#### 544. `bundles/bloxd.io/main.css` (Changed code · before: `L11379-L11384` → after: `L11365-L11367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11365-L11367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11365-L11367) · [Before (L11379-L11384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11379-L11384)

```diff
-   padding: .4rem 2rem .6rem;
-   text-align: center
- }
- 
- .CosmeticShopBanner .CosmeticShopBannerContent .CosmeticShopBannerContentText {
-   max-width: 70rem
+   pointer-events: none;
+   position: absolute;
+   z-index: 1
```

#### 545. `bundles/bloxd.io/main.css` (Changed code · before: `L11387-L11391` → after: `L11370-L11375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11370-L11375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11370-L11375) · [Before (L11387-L11391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11387-L11391)

```diff
- .CosmeticShopBanner .CosmeticShopBannerContent .CosmeticShopBannerContentLink {
-   color: #ffb914;
-   font-weight: 800;
-   text-decoration: underline;
-   white-space: nowrap
+ .StorePackTile .StorePackCharacters .StorePackCharacter {
+   aspect-ratio: 1/2;
+   flex: 0 1 auto;
+   height: 75%;
+   margin-left: -1.5rem;
+   min-width: 0
```

#### 546. `bundles/bloxd.io/main.css` (Changed code · before: `L11394-L11397` → after: `L11378-L11379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11378-L11379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11378-L11379) · [Before (L11394-L11397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11394-L11397)

```diff
- @media(hover:hover) {
-   .CosmeticShopBanner .CosmeticShopBannerContent .CosmeticShopBannerContentLink:hover {
-     color: #ffce5b
-   }
+ .StorePackTile .StorePackCharacters .StorePackCharacter:first-child {
+   margin-left: 0
```

#### 547. `bundles/bloxd.io/main.css` (Changed code · before: `L11400-L11401` → after: `L11382-L11391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11382-L11391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11382-L11391) · [Before (L11400-L11401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11400-L11401)

```diff
- .CosmeticShopBanner .CosmeticShopBannerContent .CosmeticShopBannerContentLink.pad-focused {
-   color: #ffce5b
+ .StorePackTile .StorePackCharacters .StorePackCharacter {
+   -ms-interpolation-mode: nearest-neighbor;
+   background-position: top;
+   background-repeat: no-repeat;
+   background-size: contain;
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+   image-rendering: pixelated;
+   image-rendering: optimize-contrast;
+   transition: translate .15s
```

#### 548. `bundles/bloxd.io/main.css` (Changed code · before: `L11404-L11409` → after: `L11394-L11395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11394-L11395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11394-L11395) · [Before (L11404-L11409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11404-L11409)

```diff
- .CosmeticPackOwned {
-   background-color: #ffb914;
-   color: #fff;
-   font-size: 1.2rem;
-   padding: .1rem .5rem .2rem;
-   text-shadow: -1px -1px 0 #2e3a66, -1px 0 0 #2e3a66, -1px 1px 0 #2e3a66, 0 -1px 0 #2e3a66, 0 0 0 #2e3a66, 0 1px 0 #2e3a66, 1px -1px 0 #2e3a66, 1px 0 0 #2e3a66, 1px 1px 0 #2e3a66
+ .StorePackTile .StoreTileTitle {
+   text-shadow: -2px -2px 0 #1d2540, -2px -1px 0 #1d2540, -2px 0 0 #1d2540, -2px 1px 0 #1d2540, -2px 2px 0 #1d2540, -1px -2px 0 #1d2540, -1px -1px 0 #1d2540, -1px 0 0 #1d2540, -1px 1px 0 #1d2540, -1px 2px 0 #1d2540, 0 -2px 0 #1d2540, 0 -1px 0 #1d2540, 0 0 0 #1d2540, 0 1px 0 #1d254 … [truncated]
```

#### 549. `bundles/bloxd.io/main.css` (Changed code · before: `L11412-L11413` → after: `L11398-L11399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11398-L11399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11398-L11399) · [Before (L11412-L11413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11412-L11413)

```diff
- .CosmeticPackOwned .svg-inline--fa,
- .CosmeticPackOwned.svg-inline--fa {
+ .StorePackTile .StoreTileTitle .svg-inline--fa,
+ .StorePackTile .StoreTileTitle.svg-inline--fa {
```

#### 550. `bundles/bloxd.io/main.css` (Changed code · before: `L11417-L11419` → after: `L11403-L11405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11403-L11405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11403-L11405) · [Before (L11417-L11419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11417-L11419)

```diff
- .CosmeticPackOwned .svg-inline--fa path:only-of-type,
- .CosmeticPackOwned.svg-inline--fa path:only-of-type {
-   stroke: #2e3a66;
+ .StorePackTile .StoreTileTitle .svg-inline--fa path:only-of-type,
+ .StorePackTile .StoreTileTitle.svg-inline--fa path:only-of-type {
+   stroke: #1d2540;
```

#### 551. `bundles/bloxd.io/main.css` (Changed code · before: `L11421` → after: `L11407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11407) · [Before (L11421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11421)

```diff
-   stroke-width: 2px;
+   stroke-width: 4px;
```

#### 552. `bundles/bloxd.io/main.css` (Changed code · before: `L11425-L11430` → after: `L11411-L11415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11411-L11415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11411-L11415) · [Before (L11425-L11430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11425-L11430)

```diff
- .CosmeticPackItemCount {
-   border: .2rem solid #ffb914;
-   color: #ffb914;
-   font-size: 1.2rem;
-   font-weight: 800;
-   padding: 0 .3rem .2rem
+ .StorePackTile.StorePackTileOwned .PackBackground,
+ .StorePackTile.StorePackTileOwned .StorePackCharacters,
+ .StorePackTile.StorePackTileRecipientOwns .PackBackground,
+ .StorePackTile.StorePackTileRecipientOwns .StorePackCharacters {
+   filter: saturate(.45) brightness(.7)
```

#### 553. `bundles/bloxd.io/main.css` (Changed code · before: `L11433-L11434` → after: `L11418-L11428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11418-L11428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11418-L11428) · [Before (L11433-L11434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11433-L11434)

```diff
- .CosmeticShopDetail {
-   background-color: #2e3a66;
+ .StoreDetailView.StoreGift .StoreSuperRankDetail .StoreDetailHeader {
+   background: linear-gradient(90deg, rgba(243, 138, 182, .6), rgba(243, 138, 182, .2));
+   border-bottom: .2rem solid #f38ab6
+ }
+ 
+ .StoreDetailView.StoreGift .StoreSuperRankDetail .StoreSuperRankDetailBody {
+   background: radial-gradient(circle at 100% 0, rgba(243, 138, 182, .22), transparent 55%)
+ }
+ 
+ .StoreSuperRankDetail {
+   background: radial-gradient(circle at 78% 40%, rgba(255, 214, 102, .5), transparent 55%), linear-gradient(135deg, #3d2a00, #6e4800 50%, #715209);
```

#### 554. `bundles/bloxd.io/main.css` (Changed code · before: `L11444-L11448` → after: `L11437-L11438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11437-L11438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11437-L11438) · [Before (L11444-L11448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11444-L11448)

```diff
- .CosmeticShopDetail>:not(.PackBackground) {
-   position: relative
- }
- 
- .CosmeticShopDetail .CosmeticShopDetailHeader {
+ .StoreSuperRankDetail .StoreDetailHeader {
+   grid-gap: 2rem;
```

#### 555. `bundles/bloxd.io/main.css` (Changed code · before: `L11450-L11451` → after: `L11440-L11441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11440-L11441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11440-L11441) · [Before (L11450-L11451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11450-L11451)

```diff
-   background-color: #394980;
-   display: flex;
+   background-color: rgba(46, 58, 102, .35);
+   display: grid;
```

#### 556. `bundles/bloxd.io/main.css` (Changed code · before: `L11453-L11459` → after: `L11443-L11445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11443-L11445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11443-L11445) · [Before (L11453-L11459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11453-L11459)

```diff
-   gap: 1rem;
-   padding: .6rem 1rem;
-   z-index: 1
- }
- 
- .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailHeaderSide {
-   width: 15rem
+   gap: 2rem;
+   grid-template-columns: 1fr auto 1fr;
+   padding: .6rem 1rem
```

#### 557. `bundles/bloxd.io/main.css` (Changed code · before: `L11462` → after: `L11448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11448) · [Before (L11462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11462)

```diff
- .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailBackButton {
+ .StoreSuperRankDetail .StoreDetailHeader .StoreDetailBackButton {
```

#### 558. `bundles/bloxd.io/main.css` (Changed code · before: `L11468` → after: `L11455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11455) · [Before (L11468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11468)

```diff
-   .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailBackButton:before {
+   .StoreSuperRankDetail .StoreDetailHeader .StoreDetailBackButton:before {
```

#### 559. `bundles/bloxd.io/main.css` (Changed code · before: `L11475-L11487` → after: `L11462-L11472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11462-L11472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11462-L11472) · [Before (L11475-L11487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11475-L11487)

```diff
- .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea {
-   align-items: center;
-   display: flex;
-   flex-grow: 1;
-   gap: 1rem;
-   justify-content: center
- }
- 
- .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea .CosmeticShopDetailTitle {
-   color: #ffb914;
-   font-size: 3rem;
-   font-weight: 800;
-   text-align: center
+ .StoreSuperRankDetail .StoreDetailHeader .StoreDetailRecipient {
+   background-color: #f38ab6;
+   color: #4a0634;
+   font-size: 1.6rem;
+   font-weight: 900;
+   justify-self: flex-end;
+   min-width: 0;
+   overflow: hidden;
+   padding: .3rem 1rem;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 560. `bundles/bloxd.io/main.css` (Changed code · before: `L11490-L11492` → after: `L11475-L11476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11475-L11476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11475-L11476) · [Before (L11490-L11492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11490-L11492)

```diff
- .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea .CosmeticShopDetailTier {
-   font-size: 1.5rem;
-   margin-top: .3rem
+ .StoreSuperRankDetail .StoreDetailHeader .StoreDetailRecipient.StoreDetailRecipientChoose {
+   cursor: pointer
```

#### 561. `bundles/bloxd.io/main.css` (Changed code · before: `L11495-L11496` → after: `L11479-L11482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11479-L11482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11479-L11482) · [Before (L11495-L11496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11495-L11496)

```diff
- .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea .CosmeticPackItemCount {
-   margin-top: .3rem
+ @media(hover:hover) {
+   .StoreSuperRankDetail .StoreDetailHeader .StoreDetailRecipient.StoreDetailRecipientChoose:hover {
+     background-color: #f8b8d3
+   }
```

#### 562. `bundles/bloxd.io/main.css` (Changed code · before: `L11499-L11503` → after: `L11485-L11486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11485-L11486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11485-L11486) · [Before (L11499-L11503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11499-L11503)

```diff
- .CosmeticShopDetail .CosmeticShopBanner {
-   background-color: #ffb914;
-   border-width: 0;
-   box-shadow: none;
-   position: relative
+ .StoreSuperRankDetail .StoreDetailHeader .StoreDetailRecipient.StoreDetailRecipientChoose.pad-focused {
+   background-color: #f8b8d3
```

#### 563. `bundles/bloxd.io/main.css` (Changed code · before: `L11506-L11509` → after: `L11489-L11492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11489-L11492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11489-L11492) · [Before (L11506-L11509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11506-L11509)

```diff
- .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerHeader {
-   font-size: 1.2rem;
-   padding: .3rem .5rem;
-   text-shadow: -1px -1px 0 #2e3a66, -1px 0 0 #2e3a66, -1px 1px 0 #2e3a66, 0 -1px 0 #2e3a66, 0 0 0 #2e3a66, 0 1px 0 #2e3a66, 1px -1px 0 #2e3a66, 1px 0 0 #2e3a66, 1px 1px 0 #2e3a66
+ @media(hover:none) {
+   .StoreSuperRankDetail .StoreDetailHeader .StoreDetailRecipient.StoreDetailRecipientChoose:active {
+     background-color: #f8b8d3
+   }
```

#### 564. `bundles/bloxd.io/main.css` (Changed code · before: `L11512-L11514` → after: `L11495-L11506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11495-L11506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11495-L11506) · [Before (L11512-L11514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11512-L11514)

```diff
- .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerHeader .svg-inline--fa,
- .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerHeader.svg-inline--fa {
-   paint-order: stroke fill
+ .StoreSuperRankDetail .StoreSuperRankDetailBody {
+   align-items: stretch;
+   box-sizing: border-box;
+   display: flex;
+   flex: 1 1;
+   gap: 3rem;
+   justify-content: center;
+   margin: 0 auto;
+   max-width: 130rem;
+   min-height: 0;
+   padding: 1.5rem 2rem;
+   width: 100%
```

#### 565. `bundles/bloxd.io/main.css` (Changed code · before: `L11517-L11522` → after: `L11509-L11515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11509-L11515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11509-L11515) · [Before (L11517-L11522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11517-L11522)

```diff
- .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerHeader .svg-inline--fa path:only-of-type,
- .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerHeader.svg-inline--fa path:only-of-type {
-   stroke: #2e3a66;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .StoreSuperRankDetail .StoreSuperRankVideo {
+   align-self: center;
+   aspect-ratio: 2/3;
+   flex-shrink: 0;
+   height: 100%;
+   max-height: 45rem;
+   position: relative
```

#### 566. `bundles/bloxd.io/main.css` (Changed code · before: `L11525-L11527` → after: `L11518-L11524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11518-L11524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11518-L11524) · [Before (L11525-L11527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11525-L11527)

```diff
- .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerHeader .CosmeticShopBannerIcon,
- .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerHeader .CountdownTime {
-   color: #fff
+ .StoreSuperRankDetail .StoreSuperRankVideo video {
+   background-color: #2e3a66;
+   height: 100%;
+   inset: 0;
+   object-fit: cover;
+   position: absolute;
+   width: 100%
```

#### 567. `bundles/bloxd.io/main.css` (Changed code · before: `L11530-L11531` → after: `L11527-L11533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11527-L11533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11527-L11533) · [Before (L11530-L11531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11530-L11531)

```diff
- .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerContent {
-   display: none
+ .StoreSuperRankDetail .StoreSuperRankVideo .StoreSuperRankPlay {
+   align-items: center;
+   display: flex;
+   font-size: 2rem;
+   inset: 0;
+   justify-content: center;
+   position: absolute
```

#### 568. `bundles/bloxd.io/main.css` (Changed code · before: `L11534-L11541` → after: `L11536-L11541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11536-L11541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11536-L11541) · [Before (L11534-L11541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11534-L11541)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody {
-   align-items: stretch;
-   box-sizing: border-box;
-   display: flex;
-   flex: 1 0 1rem;
-   min-height: 0;
-   padding: 0 2rem;
-   width: 100%
+ @media(pointer:coarse) {
+   .StoreSuperRankDetail .StoreSuperRankVideo .StoreSuperRankPlay .NewButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 569. `bundles/bloxd.io/main.css` (Changed code · before: `L11544` → after: `L11544-L11545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11544-L11545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11544-L11545) · [Before (L11544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11544)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea {
+ .StoreSuperRankDetail .StoreSuperRankDetailSide {
+   align-items: flex-start;
```

#### 570. `bundles/bloxd.io/main.css` (Changed code · before: `L11547-L11550` → after: `L11548-L11551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11548-L11551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11548-L11551) · [Before (L11547-L11550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11547-L11550)

```diff
-   gap: .5rem;
-   overflow-y: auto;
-   padding: 1rem;
-   width: 46rem
+   gap: 1.5rem;
+   justify-content: center;
+   max-height: 100%;
+   min-width: 0
```

#### 571. `bundles/bloxd.io/main.css` (Changed code · before: `L11553-L11554` → after: `L11554-L11556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11554-L11556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11554-L11556) · [Before (L11553-L11554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11553-L11554)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailTypeSection {
-   width: 100%
+ .StoreSuperRankDetail .StoreSuperRankDetailTable {
+   font-size: 1rem;
+   min-height: 0
```

#### 572. `bundles/bloxd.io/main.css` (Changed code · before: `L11557-L11563` → after: `L11559-L11561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11559-L11561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11559-L11561) · [Before (L11557-L11563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11557-L11563)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailCharacters {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .8rem;
-   justify-content: space-between;
-   padding: .5rem 0
+ .StoreCompact {
+   --storeGap: 0.6rem;
+   --storePad: 0.6rem
```

#### 573. `bundles/bloxd.io/main.css` (Changed code · before: `L11566-L11570` → after: `L11564-L11565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11564-L11565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11564-L11565) · [Before (L11566-L11570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11566-L11570)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailCharacterCard {
-   border: .2rem solid transparent;
-   cursor: pointer;
-   padding: .5rem;
-   transition: transform .15s, border-color .15s, background-color .15s
+ .StoreCompact .StoreRecipientStrip {
+   --stripHeight: 4.6rem
```

#### 574. `bundles/bloxd.io/main.css` (Changed code · before: `L11573-L11576` → after: `L11568-L11570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11568-L11570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11568-L11570) · [Before (L11573-L11576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11573-L11576)

```diff
- @media(hover:hover) {
-   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailCharacterCard:hover {
-     transform: scale(1.05)
-   }
+ .StoreCompact .StoreRecipientStrip .StoreRecipientMe,
+ .StoreCompact .StoreRecipientStrip .StoreRecipientSearch .StoreRecipientSearchInput {
+   font-size: 1.5rem
```

#### 575. `bundles/bloxd.io/main.css` (Changed code · before: `L11579-L11580` → after: `L11573-L11575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11573-L11575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11573-L11575) · [Before (L11579-L11580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11579-L11580)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailCharacterCard.pad-focused {
-   transform: scale(1.05)
+ .StoreCompact .StoreNotice {
+   font-size: 1.5rem;
+   padding: .3rem 1rem
```

#### 576. `bundles/bloxd.io/main.css` (Changed code · before: `L11583-L11586` → after: `L11578-L11581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11578-L11581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11578-L11581) · [Before (L11583-L11586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11583-L11586)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailCharacterCard.CosmeticShopDetailCharacterCardTryingOn {
-   background-color: rgba(255, 185, 20, .15);
-   border-color: #ffb914;
-   border-style: dashed
+ .StoreCompact .StoreChip,
+ .StoreCompact .StoreTile .StoreTileMeta,
+ .StoreCompact .StoreTileNote {
+   font-size: 1.5rem
```

#### 577. `bundles/bloxd.io/main.css` (Changed code · before: `L11589-L11594` → after: `L11584-L11586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11584-L11586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11584-L11586) · [Before (L11589-L11594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11589-L11594)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailCharacterCard .CosmeticShopDetailCharacterPreview {
-   background-position: 50%;
-   background-repeat: no-repeat;
-   background-size: contain;
-   height: 12rem;
-   width: 8rem
+ .StoreCompact .StoreSuperRankDetail .StoreSuperRankDetailBody {
+   gap: 2rem;
+   padding: .8rem 1.5rem
```

#### 578. `bundles/bloxd.io/main.css` (Changed code · before: `L11597-L11606` → after: `L11589-L11590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11589-L11590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11589-L11590) · [Before (L11597-L11606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11597-L11606)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailTypeLabel {
-   align-items: center;
-   border-bottom: .1rem solid rgba(255, 185, 20, .2);
-   color: #ffb914;
-   display: flex;
-   font-size: 1.4rem;
-   font-weight: 800;
-   gap: .5rem;
-   margin-bottom: .3rem;
-   padding: .4rem .2rem .2rem
+ .StoreCompact .StoreSuperRankDetail .StoreSuperRankDetailSide {
+   gap: .8rem
```

#### 579. `bundles/bloxd.io/main.css` (Changed code · before: `L11609-L11611` → after: `L11593-L11594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11593-L11594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11593-L11594) · [Before (L11609-L11611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11609-L11611)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailTypeLabel .svg-inline--fa {
-   font-size: 1.2rem;
-   opacity: .7
+ .StoreCompact .StoreSuperRankDetail .StoreSuperRankDetailTable {
+   font-size: 1.1rem
```

#### 580. `bundles/bloxd.io/main.css` (Changed code · before: `L11614-L11621` → after: `L11597-L11598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11597-L11598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11597-L11598) · [Before (L11614-L11621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11614-L11621)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup {
-   grid-gap: .5rem;
-   align-items: center;
-   display: grid;
-   gap: .5rem;
-   grid-template-columns: repeat(6, 1fr);
-   padding: .3rem 0;
-   width: 100%
+ .StoreCompact .StoreSuperRankDetail .StoreSuperRankDetailTable .SuperRankPerksTable .TableTitle {
+   height: 3.2em
```

#### 581. `bundles/bloxd.io/main.css` (Changed code · before: `L11624-L11629` → after: `L11601-L11602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11601-L11602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11601-L11602) · [Before (L11624-L11629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11624-L11629)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup .CosmeticColorSwatchCell {
-   align-items: flex-start;
-   display: flex;
-   flex-wrap: wrap;
-   justify-content: flex-start;
-   position: relative
+ .StoreCompact .StoreSuperRankDetail .StoreSuperRankDetailTable .SuperRankPerksTable .Perk {
+   padding: .2em .8em
```

#### 582. `bundles/bloxd.io/main.css` (Changed code · before: `L11632-L11637` → after: `L11605-L11606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11605-L11606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11605-L11606) · [Before (L11632-L11637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11632-L11637)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup .CosmeticColorSwatchCell .CosmeticColorOption {
-   aspect-ratio: 1/1;
-   box-sizing: border-box;
-   cursor: pointer;
-   transition: transform .15s;
-   width: 33%
+ .StoreCompact .StoreSuperRankDetail .StoreSuperRankDetailTable .SuperRankPerksTable tr:last-of-type .PerkContainer {
+   height: auto
```

#### 583. `bundles/bloxd.io/main.css` (Changed code · before: `L11640-L11643` → after: `L11609-L11610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11609-L11610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11609-L11610) · [Before (L11640-L11643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11640-L11643)

```diff
- @media(hover:hover) {
-   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup .CosmeticColorSwatchCell .CosmeticColorOption:hover {
-     transform: scale(1.1)
-   }
+ .StoreCompact .StoreSuperRankTile .StoreTilePitch {
+   display: none
```

#### 584. `bundles/bloxd.io/main.css` (Changed code · before: `L11646-L11647` → after: `L11613-L11615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11613-L11615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11613-L11615) · [Before (L11646-L11647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11646-L11647)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup .CosmeticColorSwatchCell .CosmeticColorOption.pad-focused {
-   transform: scale(1.1)
+ .StoreCompact .StorePackGrid {
+   grid-auto-rows: 18rem;
+   grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr))
```

#### 585. `bundles/bloxd.io/main.css` (Changed code · before: `L11650-L11653` → after: `L11618-L11620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11618-L11620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11618-L11620) · [Before (L11650-L11653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11650-L11653)

```diff
- @media(hover:none) {
-   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup .CosmeticColorSwatchCell .CosmeticColorOption:active {
-     transform: scale(1.1)
-   }
+ .StoreCompact .StoreTile .StoreTileContent {
+   gap: .4rem;
+   padding: .8rem
```

#### 586. `bundles/bloxd.io/main.css` (Changed code · before: `L11656-L11657` → after: `L11623-L11624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11623-L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11623-L11624) · [Before (L11656-L11657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11656-L11657)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup .CosmeticColorSwatchCell .CosmeticColorOption.CosmeticColorOptionSelected {
-   border: .25rem solid #ffb914
+ .StoreCompact .StoreTile .StoreTileTitle {
+   font-size: 2rem
```

#### 587. `bundles/bloxd.io/main.css` (Changed code · before: `L11660-L11670` → after: `L11627-L11628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11627-L11628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11627-L11628) · [Before (L11660-L11670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11660-L11670)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper {
-   align-items: center;
-   border: .2rem solid transparent;
-   cursor: pointer;
-   display: flex;
-   height: 7rem;
-   isolation: isolate;
-   justify-content: center;
-   position: relative;
-   transition: transform .1s, background-color .1s, border-color .1s;
-   width: 7rem
+ .StoreCompact .StoreSuperRankTile {
+   height: 17rem
```

#### 588. `bundles/bloxd.io/main.css` (Changed code · before: `L11673-L11676` → after: `L11631-L11632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11631-L11632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11631-L11632) · [Before (L11673-L11676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11673-L11676)

```diff
- @media(hover:hover) {
-   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper:hover {
-     transform: scale(1.05)
-   }
+ .StoreCompact .StoreSuperRankTile .StoreTileTitle {
+   font-size: 2.4rem
```

#### 589. `bundles/bloxd.io/main.css` (Changed code · before: `L11679-L11680` → after: `L11635-L11637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11635-L11637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11635-L11637) · [Before (L11679-L11680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11679-L11680)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper.pad-focused {
-   transform: scale(1.05)
+ .StoreCompact .StorePackTile .StorePackCharacters .StorePackCharacter {
+   height: 60%;
+   margin-left: -1.2rem
```

#### 590. `bundles/bloxd.io/main.css` (Changed code · before: `L11683-L11686` → after: `L11640-L11641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11640-L11641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11640-L11641) · [Before (L11683-L11686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11683-L11686)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper.TryingOnCharCustomPartWrapper {
-   background-color: rgba(255, 185, 20, .15);
-   border-color: #ffb914;
-   border-style: dashed
+ .StoreCompact .StorePackTile .StorePackCharacters .StorePackCharacter:first-child {
+   margin-left: 0
```

#### 591. `bundles/bloxd.io/main.css` (Changed code · before: `L11689-L11693` → after: `L11644-L11645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11644-L11645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11644-L11645) · [Before (L11689-L11693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11689-L11693)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper.CharCustomPartWrapperProfileEffect {
-   box-sizing: border-box;
-   height: 4rem;
-   padding: .3rem;
-   width: 16rem
+ .StoreCompact .StoreCta .NewButton {
+   font-size: 1.5rem
```

#### 592. `bundles/bloxd.io/main.css` (Changed code · before: `L11696-L11703` → after: `L11648-L11649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11648-L11649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11648-L11649) · [Before (L11696-L11703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11696-L11703)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPart {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   gap: .3rem;
-   height: 100%;
-   justify-content: center;
-   width: 100%
+ .StoreCompact .StoreCta .NewButton .ButtonBody {
+   padding: .4rem .8rem
```

#### 593. `bundles/bloxd.io/main.css` (Changed code · before: `L11706-L11711` → after: `L11652-L11653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11652-L11653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11652-L11653) · [Before (L11706-L11711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11706-L11711)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPart .EmoteCustomPartIcon {
-   aspect-ratio: 1/1;
-   background-position: 50%;
-   background-repeat: no-repeat;
-   background-size: contain;
-   width: 100%
+ .StoreSuperRankTileWithChip .StoreTilePitch {
+   display: none
```

#### 594. `bundles/bloxd.io/main.css` (Changed code · before: `L11714-L11717` → after: `L11656-L11658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11656-L11658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11656-L11658) · [Before (L11714-L11717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11714-L11717)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPart .EmoteCustomPartLabel {
-   color: #ffce5b;
-   font-size: 1rem;
-   text-align: center
+ .StorePortrait {
+   --storeGap: 0.8rem;
+   --storePad: 0.8rem
```

#### 595. `bundles/bloxd.io/main.css` (Changed code · before: `L11720-L11722` → after: `L11661-L11669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11661-L11669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11661-L11669) · [Before (L11720-L11722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11720-L11722)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper .CharCustomPart {
-   height: 85%;
-   width: 85%
+ .StorePortrait .StoreRecipientStrip {
+   --stripRow: 3.6rem;
+   grid-gap: .6rem;
+   display: grid;
+   gap: .6rem;
+   grid-auto-rows: var(--stripRow);
+   grid-template-columns: auto minmax(0, 1fr);
+   grid-template-rows: auto;
+   height: auto
```

#### 596. `bundles/bloxd.io/main.css` (Changed code · before: `L11725-L11727` → after: `L11672-L11674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11672-L11674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11672-L11674) · [Before (L11725-L11727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11725-L11727)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper .CharCustomPart.CharCustomProfileEffect {
-   height: 100%;
-   width: 100%
+ .StorePortrait .StoreRecipientStrip .StoreRecipientLabel {
+   grid-column: 1/-1;
+   padding-left: 0
```

#### 597. `bundles/bloxd.io/main.css` (Changed code · before: `L11730-L11737` → after: `L11677-L11678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11677-L11678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11677-L11678) · [Before (L11730-L11737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11730-L11737)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   flex-grow: 1;
-   height: 100%;
-   min-width: 12rem;
-   position: relative
+ .StorePortrait .StoreRecipientStrip .StoreRecipientRadios {
+   display: contents
```

#### 598. `bundles/bloxd.io/main.css` (Changed code · before: `L11740-L11741` → after: `L11681-L11687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11681-L11687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11681-L11687) · [Before (L11740-L11741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11740-L11741)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea:focus {
-   outline: none
+ .StorePortrait .StoreRecipientStrip .StoreRecipientMe {
+   font-size: 1.5rem;
+   grid-column: 1;
+   grid-row: 2;
+   justify-content: center;
+   padding: 0;
+   width: 7rem
```

#### 599. `bundles/bloxd.io/main.css` (Changed code · before: `L11744-L11750` → after: `L11690-L11694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11690-L11694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11690-L11694) · [Before (L11744-L11750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11744-L11750)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CharCustomisationPreview {
-   align-items: center;
-   display: flex;
-   flex-grow: 1;
-   height: 100%;
-   justify-content: center;
-   width: 100%
+ .StorePortrait .StoreRecipientStrip .StoreRecipientSearch,
+ .StorePortrait .StoreRecipientStrip.StoreRecipientStripNoChips .StoreRecipientSearch {
+   grid-column: 2;
+   grid-row: 2;
+   max-width: none
```

#### 600. `bundles/bloxd.io/main.css` (Changed code · before: `L11753-L11754` → after: `L11697-L11699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11697-L11699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11697-L11699) · [Before (L11753-L11754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11753-L11754)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea.CosmeticShopDetailPreviewAreaStill .CharCustomisationPreview {
-   visibility: hidden
+ .StorePortrait .StoreRecipientStrip .StoreRecipientChips {
+   grid-column: 1/-1;
+   grid-row: 3
```

#### 601. `bundles/bloxd.io/main.css` (Changed code · before: `L11757-L11764` → after: `L11702-L11704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11702-L11704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11702-L11704) · [Before (L11757-L11764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11757-L11764)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreviewStill {
-   background-position: center 87.2%;
-   background-repeat: no-repeat;
-   background-size: auto 76.5%;
-   inset: 0;
-   pointer-events: none;
-   position: absolute;
-   transition: opacity ease-out
+ .StorePortrait .StoreRecipientStrip .StoreRecipientChip {
+   font-size: 1.1rem;
+   height: var(--stripRow)
```

#### 602. `bundles/bloxd.io/main.css` (Changed code · before: `L11767-L11768` → after: `L11707-L11709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11707-L11709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11707-L11709) · [Before (L11767-L11768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11767-L11768)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreviewStill.CosmeticShopDetailPreviewStillCamera {
-   background-size: auto 100%
+ .StorePortrait .StorePackGrid {
+   grid-auto-rows: 13rem;
+   grid-template-columns: minmax(0, 1fr)
```

#### 603. `bundles/bloxd.io/main.css` (Changed code · before: `L11771-L11772` → after: `L11712-L11714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11712-L11714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11712-L11714) · [Before (L11771-L11772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11771-L11772)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreviewStill.CosmeticShopDetailPreviewStillFading {
-   opacity: 0
+ .StorePortrait .StoreTile .StoreTileContent {
+   gap: .3rem;
+   padding: .8rem 1rem
```

#### 604. `bundles/bloxd.io/main.css` (Changed code · before: `L11775-L11778` → after: `L11717-L11718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11717-L11718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11717-L11718) · [Before (L11775-L11778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11775-L11778)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreviewStill {
-     transition: none
-   }
+ .StorePortrait .StoreTile .StoreTileTitle {
+   font-size: 2rem
```

#### 605. `bundles/bloxd.io/main.css` (Changed code · before: `L11781-L11796` → after: `L11721-L11722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11721-L11722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11721-L11722) · [Before (L11781-L11796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11781-L11796)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreview3dCue {
-   align-items: center;
-   background-color: rgba(23, 29, 51, .6);
-   border: none;
-   color: #fff;
-   cursor: pointer;
-   display: flex;
-   font: inherit;
-   font-size: 1.4rem;
-   gap: .5rem;
-   inset-block-end: 1rem;
-   inset-inline-end: 1rem;
-   min-height: 44px;
-   padding: .5rem 1.2rem;
-   position: absolute;
-   white-space: nowrap
+ .StorePortrait .StoreSuperRankTile {
+   height: 22rem
```

#### 606. `bundles/bloxd.io/main.css` (Changed code · before: `L11799-L11801` → after: `L11725-L11726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11725-L11726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11725-L11726) · [Before (L11799-L11801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11799-L11801)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreview3dCue:focus-visible {
-   outline: .2rem solid #fff;
-   outline-offset: .2rem
+ .StorePortrait .StoreSuperRankTile .StoreTileTitle {
+   font-size: 2.4rem
```

#### 607. `bundles/bloxd.io/main.css` (Changed code · before: `L11804-L11805` → after: `L11729-L11730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11729-L11730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11729-L11730) · [Before (L11804-L11805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11804-L11805)

```diff
- .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreview3dCue.CosmeticShopDetailPreview3dCueLoading {
-   cursor: default
+ .StorePortrait .StoreSuperRankTile .StoreTileContent {
+   max-width: 68%
```

#### 608. `bundles/bloxd.io/main.css` (Changed code · before: `L11808-L11817` → after: `L11733-L11734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11733-L11734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11733-L11734) · [Before (L11808-L11817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11808-L11817)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter {
-   align-items: center;
-   -webkit-backdrop-filter: blur(.3rem);
-   backdrop-filter: blur(.3rem);
-   background-color: rgba(46, 58, 102, .2);
-   display: flex;
-   flex-direction: column;
-   flex-shrink: 0;
-   justify-content: center;
-   min-height: 9rem
+ .StorePortrait .StoreSuperRankTile .StoreSuperRankArt {
+   width: 32%
```

#### 609. `bundles/bloxd.io/main.css` (Changed code · before: `L11820-L11821` → after: `L11737-L11738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11737-L11738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11737-L11738) · [Before (L11820-L11821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11820-L11821)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter:has(.FriendGiftPickerMenu) {
-   z-index: 2
+ .StorePortrait .StoreSuperRankTileGiftReady .StoreTileContent {
+   max-width: none
```

#### 610. `bundles/bloxd.io/main.css` (Changed code · before: `L11824-L11829` → after: `L11741-L11742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11741-L11742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11741-L11742) · [Before (L11824-L11829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11824-L11829)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftReady {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.4rem;
-   gap: .4rem
+ .StorePortrait .StoreSuperRankTileGiftReady .StoreSuperRankArt {
+   display: none
```

#### 611. `bundles/bloxd.io/main.css` (Changed code · before: `L11832-L11833` → after: `L11745-L11747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11745-L11747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11745-L11747) · [Before (L11832-L11833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11832-L11833)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftReady .StoreCta .NewButton {
-   font-size: 1.8rem
+ .StorePortrait .StoreSuperRankTileGiftReady .StorePerks {
+   column-gap: 1rem;
+   grid-template-columns: repeat(2, max-content)
```

#### 612. `bundles/bloxd.io/main.css` (Changed code · before: `L11836-L11841` → after: `L11750-L11751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11750-L11751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11750-L11751) · [Before (L11836-L11841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11836-L11841)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow {
-   align-items: center;
-   box-sizing: border-box;
-   display: flex;
-   max-width: 100%;
-   padding: 0 1rem
+ .StorePortrait.StoreGift .StoreSuperRankTile:not(.StoreSuperRankTileGiftReady) .StorePerks {
+   display: none
```

#### 613. `bundles/bloxd.io/main.css` (Changed code · before: `L11844-L11849` → after: `L11754-L11755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11754-L11755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11754-L11755) · [Before (L11844-L11849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11844-L11849)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow .CosmeticShopGiftRecipientInput {
-   box-sizing: border-box;
-   flex-grow: 1;
-   font-size: inherit;
-   min-width: 0;
-   padding: .4rem 0
+ .StorePortrait .StoreChip {
+   font-size: 1.1rem
```

#### 614. `bundles/bloxd.io/main.css` (Changed code · before: `L11852-L11855` → after: `L11758-L11761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11758-L11761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11758-L11761) · [Before (L11852-L11855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11852-L11855)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow .CosmeticShopGiftNameColumn,
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow .CosmeticShopGiftPicker {
-   flex-grow: 1;
-   min-width: 0
+ .StorePortrait .StorePerks {
+   font-size: 1.35rem;
+   gap: .2rem;
+   grid-template-columns: max-content
```

#### 615. `bundles/bloxd.io/main.css` (Changed code · before: `L11858-L11862` → after: `L11764-L11765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11764-L11765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11764-L11765) · [Before (L11858-L11862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11858-L11862)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow:has(.CosmeticShopGiftPicker, .CosmeticShopGiftNameColumn) {
-   align-items: flex-start;
-   flex-wrap: wrap;
-   gap: .6rem 1.5rem;
-   justify-content: center
+ .StorePortrait .StorePackTile {
+   align-items: flex-end
```

#### 616. `bundles/bloxd.io/main.css` (Changed code · before: `L11865-L11867` → after: `L11768-L11771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11768-L11771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11768-L11771) · [Before (L11865-L11867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11865-L11867)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow:has(.CosmeticShopGiftPicker, .CosmeticShopGiftNameColumn) .CosmeticShopGiftNameColumn,
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow:has(.CosmeticShopGiftPicker, .CosmeticShopGiftNameColumn) .CosmeticShopGiftPicker {
-   min-width: min(22rem, 100vw - 4rem)
+ .StorePortrait .StorePackTile .StorePackCharacters {
+   inset: .4rem auto 0 .4rem;
+   justify-content: flex-start;
+   width: 42%
```

#### 617. `bundles/bloxd.io/main.css` (Changed code · before: `L11870-L11871` → after: `L11774-L11777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11774-L11777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11774-L11777) · [Before (L11870-L11871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11870-L11871)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow:has(.CosmeticShopGiftPicker, .CosmeticShopGiftNameColumn) .StoreCta {
-   margin-left: 0
+ .StorePortrait .StorePackTile .StorePackCharacters .StorePackCharacter {
+   height: 140%;
+   margin-left: 0;
+   margin-right: -2.5rem
```

#### 618. `bundles/bloxd.io/main.css` (Changed code · before: `L11874-L11877` → after: `L11780-L11784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11780-L11784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11780-L11784) · [Before (L11874-L11877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11874-L11877)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow .CosmeticShopGiftNameColumn {
-   display: flex;
-   flex-direction: column;
-   gap: .3rem
+ .StorePortrait .StorePackTile .StoreTileScrim {
+   background: linear-gradient(90deg, transparent, rgba(29, 37, 64, .9) 35%);
+   height: 100%;
+   inset: 0 0 0 auto;
+   width: 70%
```

#### 619. `bundles/bloxd.io/main.css` (Changed code · before: `L11880-L11882` → after: `L11787-L11789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11787-L11789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11787-L11789) · [Before (L11880-L11882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11880-L11882)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow .StoreCta {
-   flex-shrink: 0;
-   margin-left: 1.5rem
+ .StorePortrait .StorePackTile .StoreTileContent {
+   box-sizing: border-box;
+   width: 58%
```

#### 620. `bundles/bloxd.io/main.css` (Changed code · before: `L11885-L11886` → after: `L11792-L11793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11792-L11793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11792-L11793) · [Before (L11885-L11886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11885-L11886)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow .StoreCta .NewButton {
-   font-size: 1.6rem
+ .StorePortrait .StoreCta .NewButton {
+   font-size: 1.35rem
```

#### 621. `bundles/bloxd.io/main.css` (Changed code · before: `L11889-L11892` → after: `L11796-L11797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11796-L11797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11796-L11797) · [Before (L11889-L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11889-L11892)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter>.RainbowButton {
-   animation: buyButtonPulse 2s ease-in-out infinite;
-   font-size: 2rem;
-   font-weight: 800
+ .StorePortrait .StoreCta .NewButton .ButtonBody {
+   padding: .4rem .8rem
```

#### 622. `bundles/bloxd.io/main.css` (Changed code · before: `L11895-L11896` → after: `L11800-L11801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11800-L11801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11800-L11801) · [Before (L11895-L11896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11895-L11896)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter>.RainbowButton .ButtonClip:before {
-   animation: none
+ .StorePortrait .StoreSuperRankDetail .StoreDetailHeader {
+   gap: .4rem 1.2rem
```

#### 623. `bundles/bloxd.io/main.css` (Changed code · before: `L11899-L11900` → after: `L11804-L11806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11804-L11806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11804-L11806) · [Before (L11899-L11900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11899-L11900)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter>.RainbowButton .ButtonBody {
-   padding: .7rem 4rem
+ .StorePortrait .StoreSuperRankDetail .StoreDetailHeader .StoreDetailBackButton,
+ .StorePortrait .StoreSuperRankDetail .StoreDetailHeader .StoreTileTitle {
+   font-size: 1.8rem
```

#### 624. `bundles/bloxd.io/main.css` (Changed code · before: `L11903-L11906` → after: `L11809-L11812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11809-L11812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11809-L11812) · [Before (L11903-L11906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11903-L11906)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopPurchaseError {
-   color: #f39898;
-   font-size: 1.3rem;
-   margin-top: .5rem
+ .StorePortrait .StoreSuperRankDetail .StoreDetailHeader .StoreDetailRecipient {
+   grid-column: 1/-1;
+   justify-self: center;
+   max-width: 100%
```

#### 625. `bundles/bloxd.io/main.css` (Changed code · before: `L11909-L11914` → after: `L11815-L11821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11815-L11821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11815-L11821) · [Before (L11909-L11914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11909-L11914)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftToggle {
-   color: #ffb914;
-   cursor: pointer;
-   font-size: 1.3rem;
-   margin-top: .5rem;
-   transition: opacity .15s
+ .StorePortrait .StoreSuperRankDetail .StoreSuperRankDetailBody {
+   align-items: center;
+   flex-direction: column;
+   gap: 1.2rem;
+   justify-content: flex-start;
+   overflow-y: auto;
+   padding: 1rem
```

#### 626. `bundles/bloxd.io/main.css` (Changed code · before: `L11917-L11920` → after: `L11824-L11825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11824-L11825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11824-L11825) · [Before (L11917-L11920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11917-L11920)

```diff
- @media(hover:hover) {
-   .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftToggle:hover {
-     opacity: .8
-   }
+ .StorePortrait .StoreSuperRankDetail .StoreSuperRankVideo {
+   height: 15rem
```

#### 627. `bundles/bloxd.io/main.css` (Changed code · before: `L11923-L11924` → after: `L11828-L11829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11828-L11829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11828-L11829) · [Before (L11923-L11924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11923-L11924)

```diff
- .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftToggle.pad-focused {
-   opacity: .8
+ .StorePortrait .StoreSuperRankDetail .StoreSuperRankVideo .StoreSuperRankPlay {
+   font-size: 1.5rem
```

#### 628. `bundles/bloxd.io/main.css` (Changed code · before: `L11927-L11930` → after: `L11832-L11837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11832-L11837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11832-L11837) · [Before (L11927-L11930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11927-L11930)

```diff
- @media(hover:none) {
-   .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftToggle:active {
-     opacity: .8
-   }
+ .StorePortrait .StoreSuperRankDetail .StoreSuperRankDetailSide {
+   align-items: center;
+   flex-shrink: 0;
+   max-height: none;
+   overflow-y: visible;
+   width: 100%
```

#### 629. `bundles/bloxd.io/main.css` (Changed code · before: `L11933-L11934` → after: `L11840-L11842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11840-L11842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11840-L11842) · [Before (L11933-L11934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11933-L11934)

```diff
- .CosmeticShopDetail .CosmeticShopDetailCtaHighlight .RainbowButton {
-   animation: loginResumeHighlight .8s ease-in-out 3
+ .StorePortrait .StoreSuperRankDetail .StoreSuperRankDetailTable {
+   font-size: .9rem;
+   width: 100%
```

#### 630. `bundles/bloxd.io/main.css` (Changed code · before: `L11937-L11938` → after: `L11845-L11846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11845-L11846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11845-L11846) · [Before (L11937-L11938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11937-L11938)

```diff
- .CosmeticShopDetail .CosmeticShopDetailCtaHighlight .RainbowButton .ButtonClip:before {
-   animation: none
+ .StorePortrait .StoreSuperRankDetail .StoreSuperRankDetailTable .SuperRankPerksTable th {
+   min-width: 0
```

#### 631. `bundles/bloxd.io/main.css` (Changed code · before: `L11941-L11945` → after: `L11849-L11850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11849-L11850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11849-L11850) · [Before (L11941-L11945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11941-L11945)

```diff
- .CosmeticShopDetail .CosmeticShopPurchaseLabel {
-   align-items: center;
-   display: flex;
-   gap: .5rem;
-   justify-content: center
+ .StorePortrait .StoreSuperRankDetail .StoreTileActions {
+   align-items: center
```

#### 632. `bundles/bloxd.io/main.css` (Changed code · before: `L11948-L11955` → after: `L11853-L11858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11853-L11858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11853-L11858) · [Before (L11948-L11955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11948-L11955)

```diff
- .CosmeticShopDetail .CosmeticShopPurchaseLabel .CosmeticShopPurchaseLabelPending {
-   background-color: rgba(23, 29, 51, .3);
-   display: inline-block;
-   height: .8em;
-   overflow: hidden;
-   position: relative;
-   vertical-align: middle;
-   width: 2em
+ .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup {
+   box-sizing: border-box;
+   max-height: 100%;
+   overflow-x: hidden;
+   overflow-y: auto;
+   overflow: hidden auto
```

#### 633. `bundles/bloxd.io/main.css` (Changed code · before: `L11958-L11967` → after: `L11861-L11866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11861-L11866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11861-L11866) · [Before (L11958-L11967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11958-L11967)

```diff
- .CosmeticShopDetail .CosmeticShopPurchaseLabel .CosmeticShopPurchaseLabelPending:after {
-   animation: loadingShimmer 1.8s ease-in-out infinite;
-   background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
-   content: "";
-   height: 100%;
-   left: 0;
-   pointer-events: none;
-   position: absolute;
-   top: 0;
-   width: 300%
+ @media(orientation:portrait)and (max-width:600px) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup {
+     box-sizing: border-box;
+     max-width: none;
+     width: calc(100vw - 2rem)
+   }
```

#### 634. `bundles/bloxd.io/main.css` (Changed code · before: `L11970-L11972` → after: `L11869-L11874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11869-L11874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11869-L11874) · [Before (L11970-L11972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11970-L11972)

```diff
- .CosmeticShopDetail .CosmeticShopPurchaseLabel .CosmeticShopPurchaseLabelPending[data-off-screen]:after,
- html[data-app-covered] .WholeAppWrapper .CosmeticShopDetail .CosmeticShopPurchaseLabel .CosmeticShopPurchaseLabelPending:after {
-   animation-play-state: paused
+ .PremiumCurrencyPurchase {
+   display: flex;
+   flex-direction: column;
+   gap: 1rem;
+   max-width: 100%;
+   width: 40rem
```

#### 635. `bundles/bloxd.io/main.css` (Changed code · before: `L11975-L11984` → after: `L11877-L11878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11877-L11878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11877-L11878) · [Before (L11975-L11984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11975-L11984)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .CosmeticShopDetail .CosmeticShopPurchaseLabel .CosmeticShopPurchaseLabelPending {
-     background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
-     background-repeat: no-repeat;
-     background-size: 300% 100%
-   }
- 
-   .CosmeticShopDetail .CosmeticShopPurchaseLabel .CosmeticShopPurchaseLabelPending:after {
-     display: none
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTitleGift {
+   color: #82b3f5
```

#### 636. `bundles/bloxd.io/main.css` (Changed code · before: `L11987` → after: `L11881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11881) · [Before (L11987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11987)

```diff
- .CosmeticShopDetail .CosmeticShopDetailHeaderCta {
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseCard {
```

#### 637. `bundles/bloxd.io/main.css` (Changed code · before: `L11990-L11991` → after: `L11885-L11887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11885-L11887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11885-L11887) · [Before (L11990-L11991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11990-L11991)

```diff
-   gap: .8rem;
-   justify-content: flex-end
+   gap: 1.2rem;
+   min-height: 6.4rem;
+   padding: .8rem
```

#### 638. `bundles/bloxd.io/main.css` (Changed code · before: `L11994-L11996` → after: `L11890-L11892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11890-L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11890-L11892) · [Before (L11994-L11996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11994-L11996)

```diff
- .CosmeticShopDetail .CosmeticShopDetailHeaderCta>.RainbowButton {
-   font-size: 1.6rem;
-   font-weight: 800
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseArt {
+   height: 6.4rem;
+   width: 6.4rem
```

#### 639. `bundles/bloxd.io/main.css` (Changed code · before: `L11999-L12000` → after: `L11895-L11904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11895-L11904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11895-L11904) · [Before (L11999-L12000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L11999-L12000)

```diff
- .CosmeticShopDetail .CosmeticShopDetailHeaderCta>.RainbowButton .ButtonBody {
-   padding: .4rem 1.2rem
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseIcon {
+   align-items: flex-end;
+   background: #394980;
+   display: flex;
+   flex-shrink: 0;
+   height: 6.4rem;
+   justify-content: center;
+   overflow: hidden;
+   position: relative;
+   width: 6.4rem
```

#### 640. `bundles/bloxd.io/main.css` (Changed code · before: `L12003-L12007` → after: `L11907-L11909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11907-L11909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11907-L11909) · [Before (L12003-L12007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12003-L12007)

```diff
- .CosmeticShopDetail .CosmeticShopDetailHeaderCta .CosmeticShopGiftToggle {
-   color: #ffb914;
-   cursor: pointer;
-   font-size: 1.5rem;
-   white-space: nowrap
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseIcon.PremiumCurrencyPurchaseIconGems {
+   align-items: center;
+   background: none
```

#### 641. `bundles/bloxd.io/main.css` (Changed code · before: `L12010-L12018` → after: `L11912-L11915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11912-L11915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11912-L11915) · [Before (L12010-L12018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12010-L12018)

```diff
- @media(max-height:420px) {
-   .CosmeticShopDetail .CosmeticShopDetailHeader {
-     padding: .3rem .8rem
-   }
- 
-   .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailHeaderSide {
-     flex-shrink: 0;
-     width: auto
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseIcon.PremiumCurrencyPurchaseIconGems .PremiumCurrencyIcon {
+   height: 5rem;
+   width: 5rem
+ }
```

#### 642. `bundles/bloxd.io/main.css` (Changed code · before: `L12020-L12022` → after: `L11917-L11927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11917-L11927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11917-L11927) · [Before (L12020-L12022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12020-L12022)

```diff
-   .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailBackButton {
-     font-size: 1.6rem
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseCardText {
+   align-items: flex-start;
+   color: #d2d2d2;
+   display: flex;
+   flex: 1 1;
+   flex-direction: column;
+   font-size: 1.4rem;
+   gap: .2rem;
+   min-width: 0;
+   text-align: left
+ }
```

#### 643. `bundles/bloxd.io/main.css` (Changed code · before: `L12024-L12026` → after: `L11929-L11936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11929-L11936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11929-L11936) · [Before (L12024-L12026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12024-L12026)

```diff
-   .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea .CosmeticShopDetailTitle {
-     font-size: 2.2rem
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseCardText b {
+   color: #fff;
+   font-size: 1.8rem;
+   max-width: 100%;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
+ }
```

#### 644. `bundles/bloxd.io/main.css` (Changed code · before: `L12028-L12031` → after: `L11938-L11939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11938-L11939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11938-L11939) · [Before (L12028-L12031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12028-L12031)

```diff
-   .CosmeticShopDetail .CosmeticShopDetailFooter {
-     height: auto;
-     padding: .4rem 0
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchasePerks {
+   justify-content: flex-start
```

#### 645. `bundles/bloxd.io/main.css` (Changed code · before: `L12034-L12038` → after: `L11942-L11947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11942-L11947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11942-L11947) · [Before (L12034-L12038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12034-L12038)

```diff
- @media(max-width:700px)and (orientation:portrait) {
-   .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailHeaderSide {
-     flex-shrink: 0;
-     width: auto
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBanner {
+   font-size: 1.5rem;
+   font-weight: 800;
+   padding: .6rem 1rem;
+   text-align: left
+ }
```

#### 646. `bundles/bloxd.io/main.css` (Changed code · before: `L12040-L12042` → after: `L11949-L11953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11949-L11953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11949-L11953) · [Before (L12040-L12042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12040-L12042)

```diff
-   .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailHeaderSide:empty {
-     display: none
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBanner.PremiumCurrencyPurchaseBannerWarning {
+   background: rgba(255, 185, 20, .15);
+   border: .1rem solid #ffb914;
+   color: #ffd572
+ }
```

#### 647. `bundles/bloxd.io/main.css` (Changed code · before: `L12044-L12048` → after: `L11955-L11958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11955-L11958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11955-L11958) · [Before (L12044-L12048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12044-L12048)

```diff
-   .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea {
-     flex-wrap: wrap;
-     min-width: 0;
-     row-gap: .2rem
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBonus {
+   color: #1dd06d;
+   white-space: nowrap
+ }
```

#### 648. `bundles/bloxd.io/main.css` (Changed code · before: `L12050-L12052` → after: `L11960-L11962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11960-L11962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11960-L11962) · [Before (L12050-L12052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12050-L12052)

```diff
-   .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea .CosmeticShopDetailTitle {
-     font-size: min(2.4rem, 7vw)
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBlockPass {
+   min-height: 0
+ }
```

#### 649. `bundles/bloxd.io/main.css` (Changed code · before: `L12054-L12056` → after: `L11964-L11966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11964-L11966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11964-L11966) · [Before (L12054-L12056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12054-L12056)

```diff
-   .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea .CosmeticPackItemCount {
-     white-space: nowrap
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBlockPass .PremiumCurrencyPurchaseCardText b {
+   white-space: normal
+ }
```

#### 650. `bundles/bloxd.io/main.css` (Changed code · before: `L12058-L12061` → after: `L11968-L11971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11968-L11971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11968-L11971) · [Before (L12058-L12061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12058-L12061)

```diff
-   .CosmeticShopDetail .CosmeticShopDetailBody {
-     container-type: size;
-     padding: 0 .5rem
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBlockPass .PremiumCurrencyPurchaseBlockPassButton {
+   flex-shrink: 0;
+   font-size: 1.6rem
+ }
```

#### 651. `bundles/bloxd.io/main.css` (Changed code · before: `L12063` → after: `L11973-L11974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11973-L11974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11973-L11974) · [Before (L12063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12063)

```diff
-   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea {
+ @media(pointer:coarse) {
+   .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBlockPass .PremiumCurrencyPurchaseBlockPassButton {
```

#### 652. `bundles/bloxd.io/main.css` (Changed code · before: `L12065-L12093` → after: `L11976-L11977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11976-L11977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11976-L11977) · [Before (L12065-L12093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12065-L12093)

```diff
-     flex-shrink: 0;
-     overflow-x: hidden;
-     padding: 1rem .5rem;
-     width: calc(10.4rem + 1.5vmin)
-   }
- 
-   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailCharacters {
-     justify-content: center
-   }
- 
-   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup {
-     grid-template-columns: minmax(0, 1fr)
-   }
- 
-   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper {
-     justify-self: center
- ... (13 more removed lines; see GitHub link above)
+     min-height: 44px;
+     min-width: 44px
```

#### 653. `bundles/bloxd.io/main.css` (Changed code · before: `L12096-L12098` → after: `L11981-L11982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11981-L11982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11981-L11982) · [Before (L12096-L12098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12096-L12098)

```diff
-   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreview3dCue {
-     inset-block: min(100% + 1rem, 100cqb - 1rem - 44px) auto
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUpLoading {
+   justify-content: center
```

#### 654. `bundles/bloxd.io/main.css` (Changed code · before: `L12101-L12103` → after: `L11985-L11986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11985-L11986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11985-L11986) · [Before (L12101-L12103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12101-L12103)

```diff
- .CharCustomProfileEffect {
-   align-items: center;
-   display: flex
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUp {
+   flex-wrap: wrap
```

#### 655. `bundles/bloxd.io/main.css` (Changed code · before: `L12106-L12108` → after: `L11989-L11990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11989-L11990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11989-L11990) · [Before (L12106-L12108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12106-L12108)

```diff
- .CharCustomProfileEffect .ProfilePreview {
-   height: 100%;
-   width: 100%
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUp .PremiumCurrencyPurchaseCardText {
+   flex-basis: auto
```

#### 656. `bundles/bloxd.io/main.css` (Changed code · before: `L12111-L12112` → after: `L11993-L11995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11993-L11995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11993-L11995) · [Before (L12111-L12112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12111-L12112)

```diff
- .CharCustomProfileEffect .ProfilePreview .ProfilePreviewBackground {
-   opacity: 1
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUp .PremiumCurrencyPurchaseTopUpNeed {
+   min-width: 100%;
+   width: 0
```

#### 657. `bundles/bloxd.io/main.css` (Changed code · before: `L12115-L12125` → after: `L11998-L12001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R11998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L11998-L12001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L11998-L12001) · [Before (L12115-L12125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12115-L12125)

```diff
- .ProfilePreview {
-   align-items: stretch;
-   border-radius: 0;
-   cursor: pointer;
-   display: flex;
-   font-size: 1rem;
-   justify-content: flex-start;
-   min-width: 0;
-   overflow: visible;
-   position: relative;
-   transition: opacity .3s
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseTopUp .PremiumCurrencyPurchaseTopUpButton {
+   flex-shrink: 0;
+   font-size: 1.6rem;
+   margin-left: auto
```

#### 658. `bundles/bloxd.io/main.css` (Changed code · before: `L12128-L12131` → after: `L12004-L12007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12004-L12007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12004-L12007) · [Before (L12128-L12131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12128-L12131)

```diff
- @media(hover:hover) {
-   .ProfilePreview:hover {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseLeftOver {
+   color: #d2d2d2;
+   font-size: max(1.4rem, 11px);
+   text-align: left
```

#### 659. `bundles/bloxd.io/main.css` (Changed code · before: `L12134-L12135` → after: `L12010-L12012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12010-L12012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12010-L12012) · [Before (L12134-L12135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12134-L12135)

```diff
- .ProfilePreview.pad-focused {
-   background-color: rgba(57, 73, 128, .6)
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseNotice {
+   font-size: 1.4rem;
+   text-align: inherit
```

#### 660. `bundles/bloxd.io/main.css` (Changed code · before: `L12138-L12141` → after: `L12015-L12020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12015-L12020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12015-L12020) · [Before (L12138-L12141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12138-L12141)

```diff
- @media(hover:none) {
-   .ProfilePreview:active {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseButtons {
+   display: flex;
+   font-size: 1.8rem;
+   gap: 1rem;
+   justify-content: space-between;
+   margin-top: .4rem
```

#### 661. `bundles/bloxd.io/main.css` (Changed code · before: `L12144-L12151` → after: `L12023-L12029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12023-L12029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12023-L12029) · [Before (L12144-L12151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12144-L12151)

```diff
- .ProfilePreview .ProfilePreviewBackground {
-   border-radius: inherit;
-   font-size: .5em;
-   inset: 0;
-   opacity: .6;
-   pointer-events: none;
-   position: absolute;
-   z-index: 0
+ .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons {
+   background: #2e3a66;
+   bottom: -1.5rem;
+   margin: 0 -1.5rem -1.5rem;
+   padding: 1rem 1.5rem 1.5rem;
+   position: sticky;
+   z-index: 1
```

#### 662. `bundles/bloxd.io/main.css` (Changed code · before: `L12154-L12160` → after: `L12032-L12033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12032-L12033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12032-L12033) · [Before (L12154-L12160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12154-L12160)

```diff
- .ProfilePreview .ProfilePreviewBackground:after {
-   background-color: rgba(0, 0, 0, .5);
-   border-radius: inherit;
-   content: "";
-   inset: 0;
-   pointer-events: none;
-   position: absolute
+ .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons>.GoldButton {
+   flex-grow: 1
```

#### 663. `bundles/bloxd.io/main.css` (Changed code · before: `L12163-L12173` → after: `L12036-L12039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12036-L12039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12036-L12039) · [Before (L12163-L12173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12163-L12173)

```diff
- .ProfilePreview .ProfilePreviewLeft {
-   border-radius: 0;
-   box-sizing: border-box;
-   flex-shrink: 0;
-   height: 2.7em;
-   pointer-events: none;
-   position: relative;
-   transform: translateY(-.5em);
-   width: 2.7em;
-   z-index: 1
- }
+ @media(orientation:portrait)and (max-width:600px) {
+   .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons {
+     flex-wrap: wrap
+   }
```

#### 664. `bundles/bloxd.io/main.css` (Changed code · before: `L12175-L12184` → after: `L12041-L12048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12041-L12048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12041-L12048) · [Before (L12175-L12184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12175-L12184)

```diff
- .ProfilePreview .ProfilePreviewLeft .ProfilePreviewPFPHat {
-   align-items: flex-end;
-   display: flex;
-   height: auto;
-   justify-content: center;
-   left: 0;
-   position: absolute;
-   top: .3em;
-   transform: translateY(calc(-100% + .15em));
-   width: 100%
+   .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons>.GoldButton {
+     flex-basis: 100%;
+     order: -1
+   }
+ 
+   .PremiumCurrencyPurchase.PremiumCurrencyPurchaseGifting .PremiumCurrencyPurchaseButtons>:not(.GoldButton) {
+     flex: 1 1
+   }
```

#### 665. `bundles/bloxd.io/main.css` (Changed code · before: `L12187` → after: `L12051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12051) · [Before (L12187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12187)

```diff
- .ProfilePreview .ProfilePreviewLeft .ProfilePreviewPFP {
+ .PremiumCurrencyPurchase .PremiumCurrencyPurchaseBuy {
```

#### 666. `bundles/bloxd.io/main.css` (Changed code · before: `L12193-L12196` → after: `L12054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12054) · [Before (L12193-L12196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12193-L12196)

```diff
-   font-size: 1.8em;
-   height: 100%;
-   justify-content: center;
-   width: 100%
+   gap: .6rem
```

#### 667. `bundles/bloxd.io/main.css` (Changed code · before: `L12199-L12201` → after: `L12057-L12058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12057-L12058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12057-L12058) · [Before (L12199-L12201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12199-L12201)

```diff
- .ProfilePreview .ProfilePreviewLeft .ProfilePreviewPFP .svg-inline--fa {
-   color: #d2d2d2;
-   font-size: .83em
+ .MiddleScreenPopupBackground .MiddleScreenPopup.BuyOrGiftPopup .PremiumCurrencyPurchase {
+   width: 46rem
```

#### 668. `bundles/bloxd.io/main.css` (Changed code · before: `L12204-L12205` → after: `L12061-L12065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12061-L12065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12061-L12065) · [Before (L12204-L12205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12204-L12205)

```diff
- .ProfilePreview .ProfilePreviewLeft .ProfilePreviewPFP .ProfilePicture {
-   z-index: 1
+ .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip {
+   --chipHeight: calc(var(--stripHeight) - (var(--stripPad) + var(--stripBorder))*2);
+   flex-wrap: wrap;
+   height: auto;
+   row-gap: .6rem
```

#### 669. `bundles/bloxd.io/main.css` (Changed code · before: `L12208-L12215` → after: `L12068-L12069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12068-L12069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12068-L12069) · [Before (L12208-L12215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12208-L12215)

```diff
- .ProfilePreview .ProfilePreviewLeft .ProfilePreviewStatusDot {
-   border: .2em solid #394980;
-   bottom: 0;
-   height: .6em;
-   position: absolute;
-   right: -.3em;
-   width: .6em;
-   z-index: 2
+ .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientLabel {
+   display: none
```

#### 670. `bundles/bloxd.io/main.css` (Changed code · before: `L12218-L12224` → after: `L12072-L12074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12072-L12074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12072-L12074) · [Before (L12218-L12224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12218-L12224)

```diff
- .ProfilePreview .ProfilePreviewTrailing {
-   align-items: center;
-   display: flex;
-   flex-shrink: 0;
-   margin-left: auto;
-   position: relative;
-   z-index: 1
+ .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientRadios {
+   flex: 1 1 100%;
+   height: var(--chipHeight)
```

#### 671. `bundles/bloxd.io/main.css` (Changed code · before: `L12227-L12235` → after: `L12077-L12081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12077-L12081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12077-L12081) · [Before (L12227-L12235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12227-L12235)

```diff
- .ProfilePreview .ProfilePreviewRight {
-   display: flex;
-   flex-direction: column;
-   justify-content: space-around;
-   min-width: 0;
-   padding: 0 .5em;
-   pointer-events: none;
-   position: relative;
-   z-index: 1
+ .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientSearch,
+ .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripNoChips .StoreRecipientSearch {
+   flex: 1 1 100%;
+   height: var(--chipHeight);
+   max-width: none
```

#### 672. `bundles/bloxd.io/main.css` (Changed code · before: `L12238-L12241` → after: `L12084-L12088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12084-L12088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12084-L12088) · [Before (L12238-L12241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12238-L12241)

```diff
- .ProfilePreview .ProfilePreviewRight .ProfilePreviewName {
-   font-size: 1em;
-   font-weight: 700
- }
+ @media(pointer:coarse) {
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip {
+     --chipHeight: max(calc(var(--stripHeight) - (var(--stripPad) + var(--stripBorder))*2), 44px);
+     row-gap: 1rem
+   }
```

#### 673. `bundles/bloxd.io/main.css` (Changed code · before: `L12243-L12248` → after: `L12090-L12103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12090-L12103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12090-L12103) · [Before (L12243-L12248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12243-L12248)

```diff
- .ProfilePreview .ProfilePreviewRight .ProfilePreviewStatus {
-   font-size: .8em;
-   font-weight: 700;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientChip,
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientMe {
+     height: var(--chipHeight)
+   }
+ 
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientClear {
+     position: relative
+   }
+ 
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientClear:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 674. `bundles/bloxd.io/main.css` (Changed code · before: `L12251-L12253` → after: `L12106-L12123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12106-L12123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12106-L12123) · [Before (L12251-L12253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12251-L12253)

```diff
- .ProfilePreview .ProfilePreviewRight .ProfilePreviewRightError {
-   color: #d2d2d2;
-   font-size: 1em
+ @media(orientation:landscape)and (max-height:500px) {
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientRadios {
+     flex: 1 1;
+     min-width: 0
+   }
+ 
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientSearch {
+     flex: 0 1 18rem;
+     min-width: 0
+   }
+ 
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripNoChips .StoreRecipientRadios {
+     flex: 0 0 auto
+   }
+ 
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip.StoreRecipientStripNoChips .StoreRecipientSearch {
+ ... (2 more added lines; see GitHub link above)
```

#### 675. `bundles/bloxd.io/main.css` (Changed code · before: `L12256-L12257` → after: `L12126-L12128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12126-L12128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12126-L12128) · [Before (L12256-L12257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12256-L12257)

```diff
- .ProfilePreview.IsHomeScreen .ProfilePreviewStatus {
-   color: #5899f1
+ .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientPopover {
+   position: static;
+   scroll-margin-bottom: 9rem
```

#### 676. `bundles/bloxd.io/main.css` (Changed code · before: `L12260-L12261` → after: `L12131-L12134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12131-L12134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12131-L12134) · [Before (L12260-L12261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12260-L12261)

```diff
- .ProfilePreview.IsPlaying .ProfilePreviewStatus {
-   color: #1dd06d
+ @media(orientation:portrait)and (max-width:600px) {
+   .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientPopover {
+     scroll-margin-bottom: 12rem
+   }
```

#### 677. `bundles/bloxd.io/main.css` (Changed code · before: `L12264-L12265` → after: `L12137-L12140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12137-L12140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12137-L12140) · [Before (L12264-L12265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12264-L12265)

```diff
- .ProfilePreview.IsInMatch .ProfilePreviewStatus {
-   color: #d2d2d2
+ .PremiumCurrencyPurchase.BuyOrGift .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientPopover {
+   animation: none;
+   flex: 1 1 100%;
+   max-width: none
```

#### 678. `bundles/bloxd.io/main.css` (Changed code · before: `L12268-L12269` → after: `L12143-L12144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12143-L12144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12143-L12144) · [Before (L12268-L12269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12268-L12269)

```diff
- .ProfilePreview.IsHomeScreen .ProfilePreviewLeft .ProfilePreviewStatusDot {
-   background-color: #5899f1
+ .PremiumCurrencyPurchase.BuyOrGift>.PremiumCurrencyPurchaseButtons.BuyOrGiftButtonsWithTierGift {
+   flex-wrap: wrap
```

#### 679. `bundles/bloxd.io/main.css` (Changed code · before: `L12272-L12274` → after: `L12147-L12149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12147-L12149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12147-L12149) · [Before (L12272-L12274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12272-L12274)

```diff
- .ProfilePreview.IsInMatch .ProfilePreviewLeft .ProfilePreviewStatusDot,
- .ProfilePreview.IsPlaying .ProfilePreviewLeft .ProfilePreviewStatusDot {
-   background-color: #1dd06d
+ .PremiumCurrencyPurchase.BuyOrGift>.PremiumCurrencyPurchaseButtons.BuyOrGiftButtonsWithTierGift>.GoldButton {
+   flex-basis: 100%;
+   order: -1
```

#### 680. `bundles/bloxd.io/main.css` (Changed code · before: `L12277-L12278` → after: `L12152-L12153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12152-L12153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12152-L12153) · [Before (L12277-L12278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12277-L12278)

```diff
- .ProfilePreview.IsOffline .ProfilePreviewLeft {
-   filter: brightness(60%)
+ .PremiumCurrencyPurchase.BuyOrGift>.PremiumCurrencyPurchaseButtons.BuyOrGiftButtonsWithTierGift>:not(.GoldButton) {
+   flex: 1 1
```

#### 681. `bundles/bloxd.io/main.css` (Changed code · before: `L12281-L12282` → after: `L12156-L12159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12156-L12159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12156-L12159) · [Before (L12281-L12282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12281-L12282)

```diff
- .ProfilePreview.IsOffline .ProfilePreviewLeft .ProfilePreviewStatusDot {
-   background-color: #838383
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftBlocked,
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftError {
+   font-size: 1.4rem;
+   text-align: center
```

#### 682. `bundles/bloxd.io/main.css` (Changed code · before: `L12285-L12286` → after: `L12162-L12163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12162-L12163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12162-L12163) · [Before (L12285-L12286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12285-L12286)

```diff
- .ProfilePreview.IsOffline .ProfilePreviewLeft .ProfilePreviewStatus {
-   color: #adadad
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftBlocked {
+   color: #d2d2d2
```

#### 683. `bundles/bloxd.io/main.css` (Changed code · before: `L12289-L12290` → after: `L12166-L12167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12166-L12167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12166-L12167) · [Before (L12289-L12290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12289-L12290)

```diff
- .ProfilePreview.IsOffline .ProfilePreviewRight {
-   filter: brightness(60%)
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftError {
+   color: #f39898
```

#### 684. `bundles/bloxd.io/main.css` (Changed code · before: `L12293` → after: `L12170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12170) · [Before (L12293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12293)

```diff
- .StoreTierLabel {
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftUngiftable {
```

#### 685. `bundles/bloxd.io/main.css` (Changed code · before: `L12295-L12301` → after: `L12172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12172) · [Before (L12295-L12301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12295-L12301)

```diff
-   font-size: 1.1rem;
-   font-weight: 900;
-   letter-spacing: .06em;
-   line-height: 1;
-   text-shadow: -1px -1px 0 #1d2540, -1px 0 0 #1d2540, -1px 1px 0 #1d2540, 0 -1px 0 #1d2540, 0 0 0 #1d2540, 0 1px 0 #1d2540, 1px -1px 0 #1d2540, 1px 0 0 #1d2540, 1px 1px 0 #1d2540;
-   text-transform: uppercase;
-   white-space: nowrap
+   font-weight: 600
```

#### 686. `bundles/bloxd.io/main.css` (Changed code · before: `L12304-L12306` → after: `L12175-L12176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12175-L12176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12175-L12176) · [Before (L12304-L12306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12304-L12306)

```diff
- .StoreTierLabel .svg-inline--fa,
- .StoreTierLabel.svg-inline--fa {
-   paint-order: stroke fill
+ .PremiumCurrencyPurchase.BuyOrGift .HyperRankTilePerks {
+   grid-template-columns: repeat(2, minmax(0, 1fr))
```

#### 687. `bundles/bloxd.io/main.css` (Changed code · before: `L12309-L12314` → after: `L12179-L12181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12179-L12181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12179-L12181) · [Before (L12309-L12314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12309-L12314)

```diff
- .StoreTierLabel .svg-inline--fa path:only-of-type,
- .StoreTierLabel.svg-inline--fa path:only-of-type {
-   stroke: #1d2540;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .PremiumCurrencyPurchase.BuyOrGift .HyperRankTilePerks li {
+   text-align: start;
+   white-space: normal
```

#### 688. `bundles/bloxd.io/main.css` (Changed code · before: `L12317-L12318` → after: `L12184-L12186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12184-L12186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12184-L12186) · [Before (L12317-L12318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12317-L12318)

```diff
- .StoreTierLabel.StoreTierLabelUncommon {
-   color: #4ad98a
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftUpgradeText {
+   font-size: 1.5rem;
+   text-align: center
```

#### 689. `bundles/bloxd.io/main.css` (Changed code · before: `L12321-L12322` → after: `L12189-L12194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12189-L12194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12189-L12194) · [Before (L12321-L12322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12321-L12322)

```diff
- .StoreTierLabel.StoreTierLabelRare {
-   color: #82b3f5
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSent {
+   color: #82b3f5;
+   font-size: 2rem;
+   overflow-wrap: anywhere;
+   padding: 2rem 0;
+   text-align: center
```

#### 690. `bundles/bloxd.io/main.css` (Changed code · before: `L12325-L12326` → after: `L12197-L12198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12197-L12198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12197-L12198) · [Before (L12325-L12326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12325-L12326)

```diff
- .StoreTierLabel.StoreTierLabelEpic {
-   color: #cd9cea
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSent+.PremiumCurrencyPurchaseButtons {
+   justify-content: center
```

#### 691. `bundles/bloxd.io/main.css` (Changed code · before: `L12329-L12343` → after: `L12201-L12204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12201-L12204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12201-L12204) · [Before (L12329-L12343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12329-L12343)

```diff
- .StoreTierLabel.StoreTierLabelLegendary {
-   color: #ffce5b
- }
- 
- .StoreTierLabel.StoreTierLabelMythic {
-   color: #f38ab6
- }
- 
- .StoreTierLabel.StoreTierLabelUltra {
-   -webkit-text-fill-color: transparent;
-   background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d);
-   background-clip: text;
-   -webkit-background-clip: text;
-   filter: drop-shadow(0 0 .1rem #1d2540);
-   text-shadow: none
+ @media(pointer:coarse) {
+   .PremiumCurrencyPurchase.BuyOrGift>.PremiumCurrencyPurchaseButtons>* {
+     min-height: 44px
+   }
```

#### 692. `bundles/bloxd.io/main.css` (Changed code · before: `L12346-L12349` → after: `L12207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12207) · [Before (L12346-L12349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12346-L12349)

```diff
- .PackPerkChips {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem;
+ .PremiumCurrencyPurchase.BuyOrGift>.PremiumCurrencyPurchaseButtons.BuyOrGiftCancelOnly {
```

#### 693. `bundles/bloxd.io/main.css` (Changed code · before: `L12353-L12372` → after: `L12211-L12212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12211-L12212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12211-L12212) · [Before (L12353-L12372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12353-L12372)

```diff
- .PackPerkChips .PackPerkChip {
-   align-items: center;
-   background-color: #394980;
-   border: .2rem solid #101010;
-   color: #f6f6f6;
-   display: inline-flex;
-   font-size: 1.3rem;
-   font-weight: 800;
-   gap: .4rem;
-   padding: .3rem .7rem;
-   white-space: nowrap
- }
- 
- .PackPerkChips .PackPerkChipTop {
-   color: #fff
- }
- ... (4 more removed lines; see GitHub link above)
+ .PremiumCurrencyPurchase.BuyOrGift>.PremiumCurrencyPurchaseButtons.BuyOrGiftCancelOnly>.RedButton {
+   flex: 0 1 auto
```

#### 694. `bundles/bloxd.io/main.css` (Changed code · before: `L12375-L12377` → after: `L12215-L12219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12215-L12219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12215-L12219) · [Before (L12375-L12377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12375-L12377)

```diff
- .PackPerkChips.PackPerkChips-rare .PackPerkChipTop {
-   background-color: rgba(130, 179, 245, .15);
-   border-color: #82b3f5
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: .6rem
```

#### 695. `bundles/bloxd.io/main.css` (Changed code · before: `L12380-L12382` → after: `L12222-L12223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12222-L12223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12222-L12223) · [Before (L12380-L12382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12380-L12382)

```diff
- .PackPerkChips.PackPerkChips-epic .PackPerkChipTop {
-   background-color: rgba(205, 156, 234, .15);
-   border-color: #cd9cea
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe>.BuyOrGiftSubscribeButton {
+   width: 100%
```

#### 696. `bundles/bloxd.io/main.css` (Changed code · before: `L12385-L12387` → after: `L12226-L12228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12226-L12228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12226-L12228) · [Before (L12385-L12387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12385-L12387)

```diff
- .PackPerkChips.PackPerkChips-legendary .PackPerkChipTop {
-   background-color: rgba(255, 206, 91, .15);
-   border-color: #ffce5b
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .StoreSubscribeChoices>.BuyOrGiftSubscribeButton {
+   font-size: 1.5rem;
+   font-weight: 800
```

#### 697. `bundles/bloxd.io/main.css` (Changed code · before: `L12390-L12392` → after: `L12231-L12232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12231-L12232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12231-L12232) · [Before (L12390-L12392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12390-L12392)

```diff
- .PackPerkChips.PackPerkChips-mythic .PackPerkChipTop {
-   background-color: rgba(243, 138, 182, .15);
-   border-color: #f38ab6
+ .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .NewButton .ButtonBody {
+   height: auto
```

#### 698. `bundles/bloxd.io/main.css` (Changed code · before: `L12395-L12398` → after: `L12235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12235) · [Before (L12395-L12398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12395-L12398)

```diff
- .PackPerkChips.PackPerkChips-ultra .PackPerkChipTop {
-   background-color: hsla(0, 80%, 73%, .15);
-   border-color: #f18383
- }
+ @media(pointer:coarse) {
```

#### 699. `bundles/bloxd.io/main.css` (Changed code · before: `L12400-L12404` → after: `L12237-L12240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12237-L12240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12237-L12240) · [Before (L12400-L12404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12400-L12404)

```diff
- .PackPerkChips.CosmeticShopDetailPerks {
-   background-color: rgba(57, 73, 128, .4);
-   flex-shrink: 0;
-   padding: .5rem 1rem;
-   position: relative
+   .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .BuyOrGiftSubscribeButton,
+   .PremiumCurrencyPurchase.BuyOrGift .BuyOrGiftSubscribe .BuyOrGiftSubscribeRestore {
+     min-height: 44px
+   }
```

#### 700. `bundles/bloxd.io/main.css` (Changed code · before: `L12408-L12410` → after: `L12244-L12245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12244-L12245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12244-L12245) · [Before (L12408-L12410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12408-L12410)

```diff
-   .PackPerkChips.CosmeticShopDetailPerks {
-     gap: .3rem;
-     padding: .3rem 1rem
+   .PremiumCurrencyPurchase.BuyOrGift:has(.AppStoreSubscribeTerms) {
+     gap: .6rem
```

#### 701. `bundles/bloxd.io/main.css` (Changed code · before: `L12413-L12415` → after: `L12248-L12250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12248-L12250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12248-L12250) · [Before (L12413-L12415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12413-L12415)

```diff
-   .PackPerkChips.CosmeticShopDetailPerks .PackPerkChip {
-     font-size: 1.1rem;
-     padding: .1rem .5rem
+   .PremiumCurrencyPurchase.BuyOrGift:has(.AppStoreSubscribeTerms)>.PremiumCurrencyPurchaseCard:not(.PremiumCurrencyPurchaseTopUp, .PremiumCurrencyPurchaseTopUpLoading) {
+     min-height: 0;
+     padding: .4rem .8rem
```

#### 702. `bundles/bloxd.io/main.css` (Changed code · before: `L12419-L12436` → after: `L12253-L12256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12253-L12256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12253-L12256) · [Before (L12419-L12436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12419-L12436)

```diff
- .PackAnimationBadges {
-   align-items: flex-end;
-   display: flex;
-   flex-direction: column;
-   gap: .3rem;
-   pointer-events: none;
-   position: absolute;
-   right: .4rem;
-   top: .4rem;
-   z-index: 3
- }
- 
- .PackAnimationBadges.PackAnimationBadgesBesideRibbon {
-   right: 4.8rem
- }
- 
- ... (2 more removed lines; see GitHub link above)
+   .PremiumCurrencyPurchase.BuyOrGift:has(.AppStoreSubscribeTerms)>.PremiumCurrencyPurchaseCard>.PremiumCurrencyPurchaseArt {
+     height: 3.2rem;
+     width: 3.2rem
+   }
```

#### 703. `bundles/bloxd.io/main.css` (Changed code · before: `L12439-L12451` → after: `L12259-L12260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12259-L12260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12259-L12260) · [Before (L12439-L12451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12439-L12451)

```diff
- .PackAnimatedBadge {
-   align-items: center;
-   background-color: #b3820e;
-   border: .15rem solid #101010;
-   color: #fff;
-   display: inline-flex;
-   font-size: 1rem;
-   font-weight: 900;
-   gap: .3rem;
-   line-height: 1;
-   padding: .2rem .4rem;
-   text-shadow: -1px -1px 0 #101010, -1px 0 0 #101010, -1px 1px 0 #101010, 0 -1px 0 #101010, 0 0 0 #101010, 0 1px 0 #101010, 1px -1px 0 #101010, 1px 0 0 #101010, 1px 1px 0 #101010;
-   text-transform: uppercase
+ .PremiumCurrencyPurchase.BuyOrGift:has(.BuyOrGiftButtonsWithTierGift) .StoreRecipientStrip.BuyOrGiftStrip .StoreRecipientPopover {
+   scroll-margin-bottom: calc(12rem + 44px)
```

#### 704. `bundles/bloxd.io/main.css` (Changed code · before: `L12454-L12456` → after: `L12263-L12271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12263-L12271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12263-L12271) · [Before (L12454-L12456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12454-L12456)

```diff
- .PackAnimatedBadge .svg-inline--fa,
- .PackAnimatedBadge.svg-inline--fa {
-   paint-order: stroke fill
+ .PremiumCurrencyProductArt {
+   container-type: size;
+   align-items: flex-end;
+   background: #394980;
+   display: flex;
+   flex-shrink: 0;
+   justify-content: center;
+   overflow: hidden;
+   position: relative
```

#### 705. `bundles/bloxd.io/main.css` (Changed code · before: `L12459-L12464` → after: `L12274-L12276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12274-L12276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12274-L12276) · [Before (L12459-L12464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12459-L12464)

```diff
- .PackAnimatedBadge .svg-inline--fa path:only-of-type,
- .PackAnimatedBadge.svg-inline--fa path:only-of-type {
-   stroke: #101010;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .PremiumCurrencyProductArt .PackBackground {
+   inset: 0;
+   position: absolute
```

#### 706. `bundles/bloxd.io/main.css` (Changed code · before: `L12467-L12473` → after: `L12279-L12286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12279-L12286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12279-L12286) · [Before (L12467-L12473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12467-L12473)

```diff
- .PackAnimatedBadge.PackAnimatedBadgeIcon {
-   box-sizing: border-box;
-   font-size: 1.3rem;
-   height: 2.4rem;
-   justify-content: center;
-   padding: 0;
-   width: 2.4rem
+ .PremiumCurrencyProductArt img {
+   -ms-interpolation-mode: nearest-neighbor;
+   height: 92%;
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+   image-rendering: pixelated;
+   image-rendering: optimize-contrast;
+   position: relative
```

#### 707. `bundles/bloxd.io/main.css` (Changed code · before: `L12476-L12479` → after: `L12289-L12293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12289-L12293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12289-L12293) · [Before (L12476-L12479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12476-L12479)

```diff
- @media(hover:hover) {
-   .PackAnimatedBadge.PackAnimatedBadgeIcon {
-     pointer-events: auto
-   }
+ .PremiumCurrencyProductArt>.fa-shirt {
+   align-self: center;
+   color: #ffb914;
+   height: 50%;
+   width: 50%
```

#### 708. `bundles/bloxd.io/main.css` (Changed code · before: `L12482-L12485` → after: `L12296-L12297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12296-L12297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12296-L12297) · [Before (L12482-L12485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12482-L12485)

```diff
- .CharCustomPart {
-   background-position: 50%;
-   background-repeat: no-repeat;
-   background-size: contain
+ .PremiumCurrencyProductArt.PremiumCurrencyProductArtRank {
+   align-items: center
```

#### 709. `bundles/bloxd.io/main.css` (Changed code · before: `L12488-L12491` → after: `L12300-L12301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12300-L12301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12300-L12301) · [Before (L12488-L12491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12488-L12491)

```diff
- .CharCustomPart.CharCustomPartWithPlaceholder {
-   align-items: center;
-   display: flex;
-   justify-content: center
+ .PremiumCurrencyProductArt.PremiumCurrencyProductArtRank img {
+   height: 80%
```

#### 710. `bundles/bloxd.io/main.css` (Changed code · before: `L12494-L12497` → after: `L12304-L12305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12304-L12305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12304-L12305) · [Before (L12494-L12497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12494-L12497)

```diff
- .CharCustomPart.CharCustomPartWithPlaceholder .CharCustomPartPlaceholder {
-   color: #d2d2d2;
-   height: 50%;
-   width: 50%
+ .PremiumCurrencyProductArt.PremiumCurrencyProductArtSuper {
+   background: radial-gradient(circle at 78% 40%, rgba(255, 214, 102, .5), transparent 55%), linear-gradient(135deg, #3d2a00, #6e4800 50%, #715209)
```

#### 711. `bundles/bloxd.io/main.css` (Changed code · before: `L12500` → after: `L12308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12308) · [Before (L12500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12500)

```diff
- @keyframes loginResumeHighlight {
+ @keyframes buyButtonPulse {
```

#### 712. `bundles/bloxd.io/main.css` (Changed code · before: `L12509-L12510` → after: `L12316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12316) · [Before (L12509-L12510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12509-L12510)

```diff
-     filter: drop-shadow(0 0 .8rem rgba(255, 206, 91, .9));
-     transform: scale(1.08)
+     transform: scale(1.05)
```

#### 713. `bundles/bloxd.io/main.css` (Changed code · before: `L12514-L12515` → after: `L12320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12320) · [Before (L12514-L12515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12514-L12515)

```diff
- .PremiumCurrencyBundles {
-   container: bundleGrid/inline-size;
+ .CosmeticShopContainer {
```

#### 714. `bundles/bloxd.io/main.css` (Changed code · before: `L12520` → after: `L12323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12323) · [Before (L12520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12520)

```diff
-   width: 100%
+   justify-content: center
```

#### 715. `bundles/bloxd.io/main.css` (Changed code · before: `L12523-L12528` → after: `L12326-L12327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12326-L12327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12326-L12327) · [Before (L12523-L12528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12523-L12528)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundleGrid {
-   grid-gap: 1rem;
-   display: grid;
-   gap: 1rem;
-   grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
-   width: 100%
+ .CosmeticPackPrice {
+   font-weight: 800
```

#### 716. `bundles/bloxd.io/main.css` (Changed code · before: `L12531-L12532` → after: `L12330-L12334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12330-L12334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12330-L12334) · [Before (L12531-L12532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12531-L12532)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundleGrid.PremiumCurrencyBundleGridTileOnly {
-   grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr))
+ .CosmeticShopBanner {
+   --boxEdgeWidth: 0.3rem;
+   border-image: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 1;
+   border-image-width: var(--boxEdgeWidth);
+   flex-shrink: 0
```

#### 717. `bundles/bloxd.io/main.css` (Changed code · before: `L12535-L12539` → after: `L12337-L12344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12337-L12344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12337-L12344) · [Before (L12535-L12539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12535-L12539)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundleGrid .PremiumCurrencyBundleGridAfterTile {
-   container: dealBannerSlot/inline-size;
-   display: grid;
-   grid-column: 1/-1;
-   min-width: 0
+ .CosmeticShopBanner .CosmeticShopBannerHeader {
+   align-items: center;
+   color: #fff;
+   display: flex;
+   font-size: 1.8rem;
+   gap: .8rem;
+   justify-content: center;
+   padding: .6rem 2rem
```

#### 718. `bundles/bloxd.io/main.css` (Changed code · before: `L12542-L12545` → after: `L12347-L12351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12347-L12351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12347-L12351) · [Before (L12542-L12545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12542-L12545)

```diff
- @container bundleGrid (min-width: 42rem) {
-   .PremiumCurrencyBundles .PremiumCurrencyBundleGrid .PremiumCurrencyBundleGridAfterTile {
-     grid-column: 2/-1
-   }
+ .CosmeticShopBanner .CosmeticShopBannerHeader .CosmeticShopBannerIcon {
+   background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d);
+   background-clip: text;
+   -webkit-background-clip: text;
+   color: transparent
```

#### 719. `bundles/bloxd.io/main.css` (Changed code · before: `L12548-L12549` → after: `L12354-L12357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12354-L12357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12354-L12357) · [Before (L12548-L12549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12548-L12549)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundleGrid .PremiumCurrencyBundleGridBundles {
-   display: contents
+ .CosmeticShopBanner .CosmeticShopBannerHeader .CosmeticShopBannerSubtitle,
+ .CosmeticShopBanner .CosmeticShopBannerHeader .CosmeticShopBannerTitle,
+ .CosmeticShopBanner .CosmeticShopBannerHeader .CountdownTime {
+   font-weight: 800
```

#### 720. `bundles/bloxd.io/main.css` (Changed code · before: `L12552-L12557` → after: `L12360-L12361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12360-L12361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12360-L12361) · [Before (L12552-L12557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12552-L12557)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundleGrid .PremiumCurrencyBundleGridAfterTile~.PremiumCurrencyBundleGridBundles {
-   grid-gap: inherit;
-   display: grid;
-   gap: inherit;
-   grid-column: 1/-1;
-   grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr))
+ .CosmeticShopBanner .CosmeticShopBannerHeader .CountdownTime {
+   color: #ffb914
```

#### 721. `bundles/bloxd.io/main.css` (Changed code · before: `L12560-L12561` → after: `L12364-L12371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12364-L12371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12364-L12371) · [Before (L12560-L12561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12560-L12561)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuyArea {
-   display: contents
+ .CosmeticShopBanner .CosmeticShopBannerContent {
+   align-items: center;
+   color: #fff;
+   display: flex;
+   font-size: 1.4rem;
+   justify-content: center;
+   padding: .4rem 2rem .6rem;
+   text-align: center
```

#### 722. `bundles/bloxd.io/main.css` (Changed code · before: `L12564-L12567` → after: `L12374-L12375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12374-L12375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12374-L12375) · [Before (L12564-L12567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12564-L12567)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuy {
-   align-self: stretch;
-   font-size: 1.1rem;
-   font-weight: 800
+ .CosmeticShopBanner .CosmeticShopBannerContent .CosmeticShopBannerContentText {
+   max-width: 70rem
```

#### 723. `bundles/bloxd.io/main.css` (Changed code · before: `L12570-L12572` → after: `L12378-L12382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12378-L12382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12378-L12382) · [Before (L12570-L12572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12570-L12572)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuy .PremiumCurrencyBundleBuyText {
-   display: block;
-   text-overflow: ellipsis
+ .CosmeticShopBanner .CosmeticShopBannerContent .CosmeticShopBannerContentLink {
+   color: #ffb914;
+   font-weight: 800;
+   text-decoration: underline;
+   white-space: nowrap
```

#### 724. `bundles/bloxd.io/main.css` (Changed code · before: `L12575-L12582` → after: `L12385-L12388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12385-L12388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12385-L12388) · [Before (L12575-L12582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12575-L12582)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuy .PremiumCurrencyBundlePricePending {
-   background-color: rgba(23, 29, 51, .3);
-   display: inline-block;
-   height: .8em;
-   overflow: hidden;
-   position: relative;
-   vertical-align: middle;
-   width: 3.5em
+ @media(hover:hover) {
+   .CosmeticShopBanner .CosmeticShopBannerContent .CosmeticShopBannerContentLink:hover {
+     color: #ffce5b
+   }
```

#### 725. `bundles/bloxd.io/main.css` (Changed code · before: `L12585-L12594` → after: `L12391-L12392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12391-L12392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12391-L12392) · [Before (L12585-L12594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12585-L12594)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuy .PremiumCurrencyBundlePricePending:after {
-   animation: loadingShimmer 1.8s ease-in-out infinite;
-   background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
-   content: "";
-   height: 100%;
-   left: 0;
-   pointer-events: none;
-   position: absolute;
-   top: 0;
-   width: 300%
+ .CosmeticShopBanner .CosmeticShopBannerContent .CosmeticShopBannerContentLink.pad-focused {
+   color: #ffce5b
```

#### 726. `bundles/bloxd.io/main.css` (Changed code · before: `L12597-L12599` → after: `L12395-L12400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12395-L12400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12395-L12400) · [Before (L12597-L12599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12597-L12599)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuy .PremiumCurrencyBundlePricePending[data-off-screen]:after,
- html[data-app-covered] .WholeAppWrapper .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuy .PremiumCurrencyBundlePricePending:after {
-   animation-play-state: paused
+ .CosmeticPackOwned {
+   background-color: #ffb914;
+   color: #fff;
+   font-size: 1.2rem;
+   padding: .1rem .5rem .2rem;
+   text-shadow: -1px -1px 0 #2e3a66, -1px 0 0 #2e3a66, -1px 1px 0 #2e3a66, 0 -1px 0 #2e3a66, 0 0 0 #2e3a66, 0 1px 0 #2e3a66, 1px -1px 0 #2e3a66, 1px 0 0 #2e3a66, 1px 1px 0 #2e3a66
```

#### 727. `bundles/bloxd.io/main.css` (Changed code · before: `L12602-L12607` → after: `L12403-L12406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12403-L12406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12403-L12406) · [Before (L12602-L12607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12602-L12607)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuy .PremiumCurrencyBundlePricePending {
-     background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
-     background-repeat: no-repeat;
-     background-size: 300% 100%
-   }
+ .CosmeticPackOwned .svg-inline--fa,
+ .CosmeticPackOwned.svg-inline--fa {
+   paint-order: stroke fill
+ }
```

#### 728. `bundles/bloxd.io/main.css` (Changed code · before: `L12609-L12611` → after: `L12408-L12413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12408-L12413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12408-L12413) · [Before (L12609-L12611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12609-L12611)

```diff
-   .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuy .PremiumCurrencyBundlePricePending:after {
-     display: none
-   }
+ .CosmeticPackOwned .svg-inline--fa path:only-of-type,
+ .CosmeticPackOwned.svg-inline--fa path:only-of-type {
+   stroke: #2e3a66;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 729. `bundles/bloxd.io/main.css` (Changed code · before: `L12614-L12621` → after: `L12416-L12421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12416-L12421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12416-L12421) · [Before (L12614-L12621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12614-L12621)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuy .PremiumCurrencyBundleLabelPending {
-   background-color: rgba(23, 29, 51, .3);
-   display: inline-block;
-   height: .8em;
-   overflow: hidden;
-   position: relative;
-   vertical-align: middle;
-   width: 2em
+ .CosmeticPackItemCount {
+   border: .2rem solid #ffb914;
+   color: #ffb914;
+   font-size: 1.2rem;
+   font-weight: 800;
+   padding: 0 .3rem .2rem
```

#### 730. `bundles/bloxd.io/main.css` (Changed code · before: `L12624-L12627` → after: `L12424-L12428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12424-L12428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12424-L12428) · [Before (L12624-L12627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12624-L12627)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuy .PremiumCurrencyBundleLabelPending:after {
-   animation: loadingShimmer 1.8s ease-in-out infinite;
-   background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
-   content: "";
+ .CosmeticShopDetail {
+   background-color: #2e3a66;
+   display: flex;
+   flex-direction: column;
+   font-size: 1.4rem;
```

#### 731. `bundles/bloxd.io/main.css` (Changed code · before: `L12629-L12633` → after: `L12430-L12432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12430-L12432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12430-L12432) · [Before (L12629-L12633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12629-L12633)

```diff
-   left: 0;
-   pointer-events: none;
-   position: absolute;
-   top: 0;
-   width: 300%
+   overflow: hidden;
+   position: relative;
+   width: 100%
```

#### 732. `bundles/bloxd.io/main.css` (Changed code · before: `L12636-L12638` → after: `L12435-L12436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12435-L12436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12435-L12436) · [Before (L12636-L12638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12636-L12638)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuy .PremiumCurrencyBundleLabelPending[data-off-screen]:after,
- html[data-app-covered] .WholeAppWrapper .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuy .PremiumCurrencyBundleLabelPending:after {
-   animation-play-state: paused
+ .CosmeticShopDetail>:not(.PackBackground) {
+   position: relative
```

#### 733. `bundles/bloxd.io/main.css` (Changed code · before: `L12641-L12646` → after: `L12439-L12447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12439-L12447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12439-L12447) · [Before (L12641-L12646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12641-L12646)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuy .PremiumCurrencyBundleLabelPending {
-     background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
-     background-repeat: no-repeat;
-     background-size: 300% 100%
-   }
+ .CosmeticShopDetail .CosmeticShopDetailHeader {
+   align-items: center;
+   background-color: #394980;
+   display: flex;
+   flex-shrink: 0;
+   gap: 1rem;
+   padding: .6rem 1rem;
+   z-index: 1
+ }
```

#### 734. `bundles/bloxd.io/main.css` (Changed code · before: `L12648-L12650` → after: `L12449-L12450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12449-L12450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12449-L12450) · [Before (L12648-L12650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12648-L12650)

```diff
-   .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundleBuy .PremiumCurrencyBundleLabelPending:after {
-     display: none
-   }
+ .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailHeaderSide {
+   width: 15rem
```

#### 735. `bundles/bloxd.io/main.css` (Changed code · before: `L12653-L12654` → after: `L12453-L12455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12453-L12455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12453-L12455) · [Before (L12653-L12654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12653-L12654)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundle.PremiumCurrencyBundleHighlight {
-   animation: loginResumeHighlight .8s ease-in-out 3
+ .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailBackButton {
+   font-size: 2rem;
+   position: relative
```

#### 736. `bundles/bloxd.io/main.css` (Changed code · before: `L12657-L12659` → after: `L12458-L12463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12458-L12463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12458-L12463) · [Before (L12657-L12659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12657-L12659)

```diff
- .PremiumCurrencyBundles .PremiumCurrencyBundle.PremiumCurrencyBundleBestValue {
-   --boxEdgeColour: #ffb914;
-   box-shadow: 0 0 1rem rgba(255, 185, 20, .45), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour)
+ @media(pointer:coarse) {
+   .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailBackButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 737. `bundles/bloxd.io/main.css` (Changed code · before: `L12662-L12670` → after: `L12466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12466) · [Before (L12662-L12670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12662-L12670)

```diff
- .PremiumCurrencyBundle {
-   --pileGlow: rgba(243, 138, 182, .18);
-   --spinningRays: url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-71 -71 142 142%27><defs><radialGradient id=%27f1%27 gradientUnits=%27userSpaceOnUse%27 cx=%270%27 cy=%270%27 r=%2770%27><stop offset=%270.2143%27 stop-color=%27rgb%28139,132,232 … [truncated]
-   --rayTurn: 60s;
-   --boxArt: radial-gradient(circle at 50% 52%, #6b62e1, #463bd9 45%, #312998);
-   --boxArtOrigin: padding-box;
-   --boxArtPosition: 0 0;
-   --boxArtSize: auto;
-   --boxArtRepeat: repeat;
+ .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea {
```

#### 738. `bundles/bloxd.io/main.css` (Changed code · before: `L12673-L12678` → after: `L12469-L12471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12469-L12471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12469-L12471) · [Before (L12673-L12678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12673-L12678)

```diff
-   flex-direction: column;
-   gap: .6rem;
-   isolation: isolate;
-   overflow: hidden;
-   padding: .8rem .6rem .6rem;
-   position: relative
+   flex-grow: 1;
+   gap: 1rem;
+   justify-content: center
```

#### 739. `bundles/bloxd.io/main.css` (Changed code · before: `L12681-L12691` → after: `L12474-L12478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12474-L12478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12474-L12478) · [Before (L12681-L12691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12681-L12691)

```diff
- .PremiumCurrencyBundle:before {
-   aspect-ratio: 1;
-   background: var(--spinningRays) center/100% 100%;
-   content: "";
-   left: 50%;
-   pointer-events: none;
-   position: absolute;
-   top: 52%;
-   translate: -50% -50%;
-   width: 142%;
-   z-index: -1
+ .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea .CosmeticShopDetailTitle {
+   color: #ffb914;
+   font-size: 3rem;
+   font-weight: 800;
+   text-align: center
```

#### 740. `bundles/bloxd.io/main.css` (Changed code · before: `L12694-L12700` → after: `L12481-L12483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12481-L12483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12481-L12483) · [Before (L12694-L12700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12694-L12700)

```diff
- @media(prefers-reduced-motion:no-preference)and (pointer:fine) {
-   .PremiumCurrencyBundle:before {
-     animation-duration: var(--rayTurn);
-     animation-iteration-count: infinite;
-     animation-name: spinningRays;
-     animation-timing-function: linear
-   }
+ .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea .CosmeticShopDetailTier {
+   font-size: 1.5rem;
+   margin-top: .3rem
```

#### 741. `bundles/bloxd.io/main.css` (Changed code · before: `L12703-L12705` → after: `L12486-L12487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12486-L12487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12486-L12487) · [Before (L12703-L12705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12703-L12705)

```diff
- .PremiumCurrencyBundle[data-off-screen]:before,
- html[data-app-covered] .WholeAppWrapper .PremiumCurrencyBundle:before {
-   animation-play-state: paused
+ .CosmeticShopDetail .CosmeticShopDetailHeader .CosmeticShopDetailTitleArea .CosmeticPackItemCount {
+   margin-top: .3rem
```

#### 742. `bundles/bloxd.io/main.css` (Changed code · before: `L12708-L12713` → after: `L12490-L12494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12490-L12494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12490-L12494) · [Before (L12708-L12713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12708-L12713)

```diff
- .PremiumCurrencyBundle .PremiumCurrencyBundleAmountRow {
-   align-items: baseline;
-   display: flex;
-   gap: .4rem;
-   justify-content: center;
-   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
+ .CosmeticShopDetail .CosmeticShopBanner {
+   background-color: #ffb914;
+   border-width: 0;
+   box-shadow: none;
+   position: relative
```

#### 743. `bundles/bloxd.io/main.css` (Changed code · before: `L12716-L12717` → after: `L12497-L12504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12497-L12504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12497-L12504) · [Before (L12716-L12717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12716-L12717)

```diff
- .PremiumCurrencyBundle .PremiumCurrencyBundleAmountRow .svg-inline--fa,
- .PremiumCurrencyBundle .PremiumCurrencyBundleAmountRow.svg-inline--fa {
+ .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerHeader {
+   font-size: 1.2rem;
+   padding: .3rem .5rem;
+   text-shadow: -1px -1px 0 #2e3a66, -1px 0 0 #2e3a66, -1px 1px 0 #2e3a66, 0 -1px 0 #2e3a66, 0 0 0 #2e3a66, 0 1px 0 #2e3a66, 1px -1px 0 #2e3a66, 1px 0 0 #2e3a66, 1px 1px 0 #2e3a66
+ }
+ 
+ .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerHeader .svg-inline--fa,
+ .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerHeader.svg-inline--fa {
```

#### 744. `bundles/bloxd.io/main.css` (Changed code · before: `L12721-L12723` → after: `L12508-L12510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12508-L12510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12508-L12510) · [Before (L12721-L12723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12721-L12723)

```diff
- .PremiumCurrencyBundle .PremiumCurrencyBundleAmountRow .svg-inline--fa path:only-of-type,
- .PremiumCurrencyBundle .PremiumCurrencyBundleAmountRow.svg-inline--fa path:only-of-type {
-   stroke: #171d33;
+ .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerHeader .svg-inline--fa path:only-of-type,
+ .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerHeader.svg-inline--fa path:only-of-type {
+   stroke: #2e3a66;
```

#### 745. `bundles/bloxd.io/main.css` (Changed code · before: `L12729-L12732` → after: `L12516-L12518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12516-L12518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12516-L12518) · [Before (L12729-L12732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12729-L12732)

```diff
- .PremiumCurrencyBundle .PremiumCurrencyBundleAmountRow .PremiumCurrencyBundleAmount {
-   color: #fff;
-   font-size: 1.4rem;
-   font-weight: 900
+ .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerHeader .CosmeticShopBannerIcon,
+ .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerHeader .CountdownTime {
+   color: #fff
```

#### 746. `bundles/bloxd.io/main.css` (Changed code · before: `L12735-L12738` → after: `L12521-L12522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12521-L12522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12521-L12522) · [Before (L12735-L12738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12735-L12738)

```diff
- .PremiumCurrencyBundle .PremiumCurrencyBundleAmountRow .PremiumCurrencyBundleUsualAmount {
-   color: #d2d2d2;
-   font-size: 1rem;
-   font-weight: 800
+ .CosmeticShopDetail .CosmeticShopBanner .CosmeticShopBannerContent {
+   display: none
```

#### 747. `bundles/bloxd.io/main.css` (Changed code · before: `L12741-L12743` → after: `L12525-L12527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12525-L12527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12525-L12527) · [Before (L12741-L12743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12741-L12743)

```diff
- .PremiumCurrencyBundle .PremiumCurrencyBundlePile {
-   align-items: center;
-   background: radial-gradient(closest-side, var(--pileGlow), transparent);
+ .CosmeticShopDetail .CosmeticShopDetailBody {
+   align-items: stretch;
+   box-sizing: border-box;
```

#### 748. `bundles/bloxd.io/main.css` (Changed code · before: `L12745-L12747` → after: `L12529-L12531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12529-L12531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12529-L12531) · [Before (L12745-L12747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12745-L12747)

```diff
-   height: 8rem;
-   justify-content: center;
-   position: relative;
+   flex: 1 0 1rem;
+   min-height: 0;
+   padding: 0 2rem;
```

#### 749. `bundles/bloxd.io/main.css` (Changed code · before: `L12751-L12765` → after: `L12535-L12541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12535-L12541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12535-L12541) · [Before (L12751-L12765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12751-L12765)

```diff
- .PremiumCurrencyBundle .PremiumCurrencyBundlePile img {
-   max-height: 100%;
-   max-width: 100%;
-   object-fit: contain
- }
- 
- .PremiumCurrencyBundle .PremiumCurrencyBundlePile .PremiumCurrencyBundleBonus {
-   background-color: #1dd06d;
-   bottom: 0;
-   color: #171d33;
-   font-size: .8rem;
-   font-weight: 800;
-   padding: .1rem .6rem;
-   position: absolute;
-   text-shadow: none
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   overflow-y: auto;
+   padding: 1rem;
+   width: 46rem
```

#### 750. `bundles/bloxd.io/main.css` (Changed code · before: `L12768-L12773` → after: `L12544-L12545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12544-L12545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12544-L12545) · [Before (L12768-L12773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12768-L12773)

```diff
- .PremiumCurrencyBundle .PremiumCurrencyBundlePile .PremiumCurrencyBundleHeldBonus {
-   font-size: .6rem;
-   left: .3rem;
-   max-width: 100%;
-   position: absolute;
-   top: .3rem
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailTypeSection {
+   width: 100%
```

#### 751. `bundles/bloxd.io/main.css` (Changed code · before: `L12776-L12780` → after: `L12548-L12554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12548-L12554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12548-L12554) · [Before (L12776-L12780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12776-L12780)

```diff
- .PremiumCurrencyBundle.PremiumCurrencyBundleTier3,
- .PremiumCurrencyBundle.PremiumCurrencyBundleTier4 {
-   --pileGlow: rgba(243, 138, 182, .28);
-   --spinningRays: url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-71 -71 142 142%27><defs><radialGradient id=%27f1%27 gradientUnits=%27userSpaceOnUse%27 cx=%270%27 cy=%270%27 r=%2770%27><stop offset=%270.2143%27 stop-color=%27rgb%28155,149,235 … [truncated]
-   --rayTurn: 40s
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailCharacters {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .8rem;
+   justify-content: space-between;
+   padding: .5rem 0
```

#### 752. `bundles/bloxd.io/main.css` (Changed code · before: `L12783-L12787` → after: `L12557-L12561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12557-L12561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12557-L12561) · [Before (L12783-L12787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12783-L12787)

```diff
- .PremiumCurrencyBundle.PremiumCurrencyBundleTier5,
- .PremiumCurrencyBundle.PremiumCurrencyBundleTier6 {
-   --pileGlow: rgba(243, 138, 182, .4);
-   --spinningRays: url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-71 -71 142 142%27><defs><radialGradient id=%27f1%27 gradientUnits=%27userSpaceOnUse%27 cx=%270%27 cy=%270%27 r=%2770%27><stop offset=%270.2143%27 stop-color=%27rgb%28255,185,20% … [truncated]
-   --rayTurn: 25s
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailCharacterCard {
+   border: .2rem solid transparent;
+   cursor: pointer;
+   padding: .5rem;
+   transition: transform .15s, border-color .15s, background-color .15s
```

#### 753. `bundles/bloxd.io/main.css` (Changed code · before: `L12790-L12798` → after: `L12564-L12567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12564-L12567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12564-L12567) · [Before (L12790-L12798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12790-L12798)

```diff
- .SeasonPassTicket {
-   display: flex;
-   filter: drop-shadow(.12em 0 0 #101010) drop-shadow(-.12em 0 0 #101010) drop-shadow(0 .12em 0 #101010) drop-shadow(0 -.12em 0 #101010) drop-shadow(.25em .4em 0 rgba(23, 29, 51, .6));
-   font-weight: 900;
-   height: 5em;
-   line-height: 1;
-   position: relative;
-   rotate: var(--ticketTilt);
-   text-transform: uppercase
+ @media(hover:hover) {
+   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailCharacterCard:hover {
+     transform: scale(1.05)
+   }
```

#### 754. `bundles/bloxd.io/main.css` (Changed code · before: `L12801-L12811` → after: `L12570-L12571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12570-L12571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12570-L12571) · [Before (L12801-L12811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12801-L12811)

```diff
- .SeasonPassTicket .SeasonPassTicketStub {
-   align-items: center;
-   background: linear-gradient(to top, rgba(23, 29, 51, .6) .4em, transparent .4em), var(--ticketStub);
-   border-right: .2em dashed #101010;
-   clip-path: polygon(.4em 0, 100% 0, 100% 100%, .4em 100%, .4em calc(100% - .4em), 0 calc(100% - .4em), 0 .4em, .4em .4em);
-   color: #fff;
-   display: flex;
-   flex: none;
-   font-size: 1em;
-   justify-content: center;
-   width: 3.3em
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailCharacterCard.pad-focused {
+   transform: scale(1.05)
```

#### 755. `bundles/bloxd.io/main.css` (Changed code · before: `L12814-L12815` → after: `L12574-L12577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12574-L12577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12574-L12577) · [Before (L12814-L12815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12814-L12815)

```diff
- .SeasonPassTicket .SeasonPassTicketStub .HyperRankLogo {
-   height: 2.5em
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailCharacterCard.CosmeticShopDetailCharacterCardTryingOn {
+   background-color: rgba(255, 185, 20, .15);
+   border-color: #ffb914;
+   border-style: dashed
```

#### 756. `bundles/bloxd.io/main.css` (Changed code · before: `L12818-L12820` → after: `L12580-L12585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12580-L12585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12580-L12585) · [Before (L12818-L12820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12818-L12820)

```diff
- .SeasonPassTicket .SeasonPassTicketStub svg {
-   filter: drop-shadow(0 .06em 0 #101010);
-   font-size: 2em
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailCharacterCard .CosmeticShopDetailCharacterPreview {
+   background-position: 50%;
+   background-repeat: no-repeat;
+   background-size: contain;
+   height: 12rem;
+   width: 8rem
```

#### 757. `bundles/bloxd.io/main.css` (Changed code · before: `L12823` → after: `L12588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12588) · [Before (L12823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12823)

```diff
- .SeasonPassTicket .SeasonPassTicketBody {
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailTypeLabel {
```

#### 758. `bundles/bloxd.io/main.css` (Changed code · before: `L12825-L12828` → after: `L12590-L12591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12590-L12591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12590-L12591) · [Before (L12825-L12828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12825-L12828)

```diff
-   background: var(--ticketFill);
-   box-shadow: inset 0 .3em 0 var(--ticketLight), inset 0 -.4em 0 rgba(23, 29, 51, .6);
-   clip-path: polygon(0 0, calc(100% - .4em) 0, calc(100% - .4em) .4em, 100% .4em, 100% calc(50% - .6em), calc(100% - .4em) calc(50% - .6em), calc(100% - .4em) calc(50% + .6em), 100% calc(50% + .6em), 100% calc(100% - .4em), calc(100% - .4em) calc(100% - .4em), calc(100% - .4em) 1 … [truncated]
-   color: #fff;
+   border-bottom: .1rem solid rgba(255, 185, 20, .2);
+   color: #ffb914;
```

#### 759. `bundles/bloxd.io/main.css` (Changed code · before: `L12830-L12836` → after: `L12593-L12597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12593-L12597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12593-L12597) · [Before (L12830-L12836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12830-L12836)

```diff
-   flex: 1 1 auto;
-   flex-direction: column;
-   gap: .15em;
-   justify-content: center;
-   overflow: hidden;
-   position: relative;
-   text-shadow: -1px -1px 0 #101010, -1px 0 0 #101010, -1px 1px 0 #101010, 0 -1px 0 #101010, 0 0 0 #101010, 0 1px 0 #101010, 1px -1px 0 #101010, 1px 0 0 #101010, 1px 1px 0 #101010
+   font-size: 1.4rem;
+   font-weight: 800;
+   gap: .5rem;
+   margin-bottom: .3rem;
+   padding: .4rem .2rem .2rem
```

#### 760. `bundles/bloxd.io/main.css` (Changed code · before: `L12839-L12841` → after: `L12600-L12602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12600-L12602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12600-L12602) · [Before (L12839-L12841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12839-L12841)

```diff
- .SeasonPassTicket .SeasonPassTicketBody .svg-inline--fa,
- .SeasonPassTicket .SeasonPassTicketBody.svg-inline--fa {
-   paint-order: stroke fill
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailTypeLabel .svg-inline--fa {
+   font-size: 1.2rem;
+   opacity: .7
```

#### 761. `bundles/bloxd.io/main.css` (Changed code · before: `L12844-L12849` → after: `L12605-L12612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12605-L12612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12605-L12612) · [Before (L12844-L12849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12844-L12849)

```diff
- .SeasonPassTicket .SeasonPassTicketBody .svg-inline--fa path:only-of-type,
- .SeasonPassTicket .SeasonPassTicketBody.svg-inline--fa path:only-of-type {
-   stroke: #101010;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup {
+   grid-gap: .5rem;
+   align-items: center;
+   display: grid;
+   gap: .5rem;
+   grid-template-columns: repeat(6, 1fr);
+   padding: .3rem 0;
+   width: 100%
```

#### 762. `bundles/bloxd.io/main.css` (Changed code · before: `L12852-L12856` → after: `L12615-L12620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12615-L12620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12615-L12620) · [Before (L12852-L12856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12852-L12856)

```diff
- .SeasonPassTicket .SeasonPassTicketBody:after {
-   background: linear-gradient(105deg, transparent 38%, var(--ticketShine) 44% 50%, transparent 56%);
-   content: "";
-   inset: 0;
-   position: absolute
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup .CosmeticColorSwatchCell {
+   align-items: flex-start;
+   display: flex;
+   flex-wrap: wrap;
+   justify-content: flex-start;
+   position: relative
```

#### 763. `bundles/bloxd.io/main.css` (Changed code · before: `L12859-L12863` → after: `L12623-L12628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12623-L12628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12623-L12628) · [Before (L12859-L12863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12859-L12863)

```diff
- .SeasonPassTicket .SeasonPassTicketBody .SeasonPassTicketPass {
-   color: var(--ticketPassInk);
-   font-size: .75em;
-   letter-spacing: .3em;
-   padding-left: .3em
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup .CosmeticColorSwatchCell .CosmeticColorOption {
+   aspect-ratio: 1/1;
+   box-sizing: border-box;
+   cursor: pointer;
+   transition: transform .15s;
+   width: 33%
```

#### 764. `bundles/bloxd.io/main.css` (Changed code · before: `L12866-L12867` → after: `L12631-L12634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12631-L12634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12631-L12634) · [Before (L12866-L12867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12866-L12867)

```diff
- .SeasonPassTicket .SeasonPassTicketBody .SeasonPassTicketName {
-   font-size: 1.85em
+ @media(hover:hover) {
+   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup .CosmeticColorSwatchCell .CosmeticColorOption:hover {
+     transform: scale(1.1)
+   }
```

#### 765. `bundles/bloxd.io/main.css` (Changed code · before: `L12870-L12871` → after: `L12637-L12638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12637-L12638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12637-L12638) · [Before (L12870-L12871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12870-L12871)

```diff
- .SeasonPassTicket.SeasonPassTicket-compact {
-   height: 4.5em
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup .CosmeticColorSwatchCell .CosmeticColorOption.pad-focused {
+   transform: scale(1.1)
```

#### 766. `bundles/bloxd.io/main.css` (Changed code · before: `L12874-L12875` → after: `L12641-L12644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12641-L12644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12641-L12644) · [Before (L12874-L12875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12874-L12875)

```diff
- .SeasonPassTicket.SeasonPassTicket-compact .SeasonPassTicketStub {
-   width: 3em
+ @media(hover:none) {
+   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup .CosmeticColorSwatchCell .CosmeticColorOption:active {
+     transform: scale(1.1)
+   }
```

#### 767. `bundles/bloxd.io/main.css` (Changed code · before: `L12878-L12879` → after: `L12647-L12648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12647-L12648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12647-L12648) · [Before (L12878-L12879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12878-L12879)

```diff
- .SeasonPassTicket.SeasonPassTicket-compact .SeasonPassTicketStub .HyperRankLogo {
-   height: 2.2em
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CosmeticShopDetailGroup .CosmeticColorSwatchCell .CosmeticColorOption.CosmeticColorOptionSelected {
+   border: .25rem solid #ffb914
```

#### 768. `bundles/bloxd.io/main.css` (Changed code · before: `L12882-L12883` → after: `L12651-L12661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12651-L12661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12651-L12661) · [Before (L12882-L12883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12882-L12883)

```diff
- .SeasonPassTicket.SeasonPassTicket-compact .SeasonPassTicketStub svg {
-   font-size: 1.8em
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper {
+   align-items: center;
+   border: .2rem solid transparent;
+   cursor: pointer;
+   display: flex;
+   height: 7rem;
+   isolation: isolate;
+   justify-content: center;
+   position: relative;
+   transition: transform .1s, background-color .1s, border-color .1s;
+   width: 7rem
```

#### 769. `bundles/bloxd.io/main.css` (Changed code · before: `L12886-L12887` → after: `L12664-L12667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12664-L12667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12664-L12667) · [Before (L12886-L12887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12886-L12887)

```diff
- .SeasonPassTicket.SeasonPassTicket-compact .SeasonPassTicketBody {
-   padding: 0 .7em
+ @media(hover:hover) {
+   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper:hover {
+     transform: scale(1.05)
+   }
```

#### 770. `bundles/bloxd.io/main.css` (Changed code · before: `L12890-L12894` → after: `L12670-L12671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12670-L12671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12670-L12671) · [Before (L12890-L12894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12890-L12894)

```diff
- .SeasonPassTicket.SeasonPassTicket-compact .SeasonPassTicketBody .SeasonPassTicketPass {
-   font-size: 1.25em;
-   letter-spacing: .08em;
-   padding-left: 0;
-   white-space: nowrap
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper.pad-focused {
+   transform: scale(1.05)
```

#### 771. `bundles/bloxd.io/main.css` (Changed code · before: `L12897-L12898` → after: `L12674-L12677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12674-L12677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12674-L12677) · [Before (L12897-L12898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12897-L12898)

```diff
- .SeasonPassTicket.SeasonPassTicket-compact .SeasonPassTicketBody .SeasonPassTicketName {
-   font-size: 2em
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper.TryingOnCharCustomPartWrapper {
+   background-color: rgba(255, 185, 20, .15);
+   border-color: #ffb914;
+   border-style: dashed
```

#### 772. `bundles/bloxd.io/main.css` (Changed code · before: `L12901-L12907` → after: `L12680-L12684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12680-L12684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12680-L12684) · [Before (L12901-L12907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12901-L12907)

```diff
- .SeasonPassTicket.SeasonPassTicket-hyper {
-   --ticketTilt: -5deg;
-   --ticketStub: linear-gradient(#fff, #cde1fb);
-   --ticketFill: linear-gradient(135deg, #5899f1, #2e80ee 45%, #463bd9);
-   --ticketLight: rgba(130, 179, 245, .6);
-   --ticketShine: rgba(130, 179, 245, .5);
-   --ticketPassInk: #3fd2f2
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper.CharCustomPartWrapperProfileEffect {
+   box-sizing: border-box;
+   height: 4rem;
+   padding: .3rem;
+   width: 16rem
```

#### 773. `bundles/bloxd.io/main.css` (Changed code · before: `L12910-L12916` → after: `L12687-L12694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12687-L12694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12687-L12694) · [Before (L12910-L12916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12910-L12916)

```diff
- .SeasonPassTicket.SeasonPassTicket-free {
-   --ticketTilt: -3deg;
-   --ticketStub: linear-gradient(#1dd06d, #14924c);
-   --ticketFill: linear-gradient(135deg, #4ad98a, #1dd06d);
-   --ticketLight: rgba(119, 227, 167, .6);
-   --ticketShine: rgba(119, 227, 167, .5);
-   --ticketPassInk: #fff
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPart {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .3rem;
+   height: 100%;
+   justify-content: center;
+   width: 100%
```

#### 774. `bundles/bloxd.io/main.css` (Changed code · before: `L12919-L12920` → after: `L12697-L12707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12697-L12707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12697-L12707) · [Before (L12919-L12920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12919-L12920)

```diff
- .CheckoutNotice {
-   color: #f39898;
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPart .EmoteCustomPartIcon {
+   aspect-ratio: 1/1;
+   background-position: 50%;
+   background-repeat: no-repeat;
+   background-size: contain;
+   width: 100%
+ }
+ 
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPart .EmoteCustomPartLabel {
+   color: #ffce5b;
+   font-size: 1rem;
```

#### 775. `bundles/bloxd.io/main.css` (Changed code · before: `L12924-L12925` → after: `L12711-L12713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12711-L12713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12711-L12713) · [Before (L12924-L12925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12924-L12925)

```diff
- .CheckoutNotice.CheckoutNoticeInfo {
-   color: #82b3f5
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper .CharCustomPart {
+   height: 85%;
+   width: 85%
```

#### 776. `bundles/bloxd.io/main.css` (Changed code · before: `L12928` → after: `L12716-L12721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12716-L12721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12716-L12721) · [Before (L12928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12928)

```diff
- .LoadFailedRetry {
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailCosmeticsArea .CharCustomPartWrapper .CharCustomPart.CharCustomProfileEffect {
+   height: 100%;
+   width: 100%
+ }
+ 
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea {
```

#### 777. `bundles/bloxd.io/main.css` (Changed code · before: `L12932-L12936` → after: `L12725-L12728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12725-L12728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12725-L12728) · [Before (L12932-L12936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12932-L12936)

```diff
-   gap: 1rem
- }
- 
- .LoadFailedRetry.LoadFailedRetryUnwrapped {
-   display: contents
+   flex-grow: 1;
+   height: 100%;
+   min-width: 12rem;
+   position: relative
```

#### 778. `bundles/bloxd.io/main.css` (Changed code · before: `L12939-L12943` → after: `L12731-L12732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12731-L12732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12731-L12732) · [Before (L12939-L12943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12939-L12943)

```diff
- .GiftChoices {
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   text-align: left
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea:focus {
+   outline: none
```

#### 779. `bundles/bloxd.io/main.css` (Changed code · before: `L12946` → after: `L12735-L12736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12735-L12736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12735-L12736) · [Before (L12946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12946)

```diff
- .GiftChoices .GiftChoicesSection {
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CharCustomisationPreview {
+   align-items: center;
```

#### 780. `bundles/bloxd.io/main.css` (Changed code · before: `L12948-L12950` → after: `L12738-L12741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12738-L12741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12738-L12741) · [Before (L12948-L12950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12948-L12950)

```diff
-   flex-direction: column;
-   gap: .5rem;
-   min-width: 0
+   flex-grow: 1;
+   height: 100%;
+   justify-content: center;
+   width: 100%
```

#### 781. `bundles/bloxd.io/main.css` (Changed code · before: `L12953-L12956` → after: `L12744-L12745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12744-L12745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12744-L12745) · [Before (L12953-L12956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12953-L12956)

```diff
- .GiftChoices .GiftChoicesLabel {
-   color: #fff;
-   font-size: 1.5rem;
-   font-weight: 800
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea.CosmeticShopDetailPreviewAreaStill .CharCustomisationPreview {
+   visibility: hidden
```

#### 782. `bundles/bloxd.io/main.css` (Changed code · before: `L12959-L12961` → after: `L12748-L12755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12748-L12755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12748-L12755) · [Before (L12959-L12961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12959-L12961)

```diff
- .GiftWrapRow {
-   display: flex;
-   gap: .6rem
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreviewStill {
+   background-position: center 87.2%;
+   background-repeat: no-repeat;
+   background-size: auto 76.5%;
+   inset: 0;
+   pointer-events: none;
+   position: absolute;
+   transition: opacity ease-out
```

#### 783. `bundles/bloxd.io/main.css` (Changed code · before: `L12964-L12967` → after: `L12758-L12759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12758-L12759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12758-L12759) · [Before (L12964-L12967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12964-L12967)

```diff
- @media(pointer:coarse)and (orientation:landscape)and (max-width:667px) {
-   .GiftWrapRow {
-     gap: .3rem
-   }
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreviewStill.CosmeticShopDetailPreviewStillCamera {
+   background-size: auto 100%
```

#### 784. `bundles/bloxd.io/main.css` (Changed code · before: `L12970-L12973` → after: `L12762-L12763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12762-L12763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12762-L12763) · [Before (L12970-L12973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12970-L12973)

```diff
- .GiftWrapRow {
-   overflow-x: auto;
-   padding: .3rem .2rem;
-   scrollbar-width: none
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreviewStill.CosmeticShopDetailPreviewStillFading {
+   opacity: 0
```

#### 785. `bundles/bloxd.io/main.css` (Changed code · before: `L12976-L12977` → after: `L12766-L12769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12766-L12769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12766-L12769) · [Before (L12976-L12977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12976-L12977)

```diff
- .GiftWrapRow::-webkit-scrollbar {
-   display: none
+ @media(prefers-reduced-motion:reduce) {
+   .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreviewStill {
+     transition: none
+   }
```

#### 786. `bundles/bloxd.io/main.css` (Changed code · before: `L12980` → after: `L12772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12772) · [Before (L12980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12980)

```diff
- .GiftWrapTile {
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreview3dCue {
```

#### 787. `bundles/bloxd.io/main.css` (Changed code · before: `L12982` → after: `L12774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12774) · [Before (L12982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12982)

```diff
-   background: none;
+   background-color: rgba(23, 29, 51, .6);
```

#### 788. `bundles/bloxd.io/main.css` (Changed code · before: `L12984` → after: `L12776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12776) · [Before (L12984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12984)

```diff
-   color: #d2d2d2;
+   color: #fff;
```

#### 789. `bundles/bloxd.io/main.css` (Changed code · before: `L12987-L12991` → after: `L12779-L12787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12779-L12787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12779-L12787) · [Before (L12987-L12991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12987-L12991)

```diff
-   flex-direction: column;
-   flex-shrink: 0;
-   gap: .3rem;
-   padding: 0;
-   width: 5.8rem
+   font: inherit;
+   font-size: 1.4rem;
+   gap: .5rem;
+   inset-block-end: 1rem;
+   inset-inline-end: 1rem;
+   min-height: 44px;
+   padding: .5rem 1.2rem;
+   position: absolute;
+   white-space: nowrap
```

#### 790. `bundles/bloxd.io/main.css` (Changed code · before: `L12994-L12999` → after: `L12790-L12792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12790-L12792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12790-L12792) · [Before (L12994-L12999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L12994-L12999)

```diff
- @media(pointer:coarse) {
-   .GiftWrapTile {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreview3dCue:focus-visible {
+   outline: .2rem solid #fff;
+   outline-offset: .2rem
```

#### 791. `bundles/bloxd.io/main.css` (Changed code · before: `L13002-L13010` → after: `L12795-L12796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12795-L12796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12795-L12796) · [Before (L13002-L13010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13002-L13010)

```diff
- .GiftWrapTile .GiftWrapTileArt {
-   border: .25rem solid transparent;
-   box-sizing: border-box;
-   display: block;
-   font-size: 5.4rem;
-   height: 5.8rem;
-   position: relative;
-   transition: transform .12s ease-out;
-   width: 5.8rem
+ .CosmeticShopDetail .CosmeticShopDetailBody .CosmeticShopDetailPreviewArea .CosmeticShopDetailPreview3dCue.CosmeticShopDetailPreview3dCueLoading {
+   cursor: default
```

#### 792. `bundles/bloxd.io/main.css` (Changed code · before: `L13013-L13016` → after: `L12799-L12808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12799-L12808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12799-L12808) · [Before (L13013-L13016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13013-L13016)

```diff
- @media(hover:hover) {
-   .GiftWrapTile:hover .GiftWrapTileArt {
-     transform: translateY(-.15rem)
-   }
+ .CosmeticShopDetail .CosmeticShopDetailFooter {
+   align-items: center;
+   -webkit-backdrop-filter: blur(.3rem);
+   backdrop-filter: blur(.3rem);
+   background-color: rgba(46, 58, 102, .2);
+   display: flex;
+   flex-direction: column;
+   flex-shrink: 0;
+   justify-content: center;
+   min-height: 9rem
```

#### 793. `bundles/bloxd.io/main.css` (Changed code · before: `L13019-L13020` → after: `L12811-L12812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12811-L12812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12811-L12812) · [Before (L13019-L13020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13019-L13020)

```diff
- .GiftWrapTile.pad-focused .GiftWrapTileArt {
-   transform: translateY(-.15rem)
+ .CosmeticShopDetail .CosmeticShopDetailFooter:has(.FriendGiftPickerMenu) {
+   z-index: 2
```

#### 794. `bundles/bloxd.io/main.css` (Changed code · before: `L13023-L13026` → after: `L12815-L12820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12815-L12820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12815-L12820) · [Before (L13023-L13026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13023-L13026)

```diff
- @media(hover:none) {
-   .GiftWrapTile:active .GiftWrapTileArt {
-     transform: translateY(-.15rem)
-   }
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftReady {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   font-size: 1.4rem;
+   gap: .4rem
```

#### 795. `bundles/bloxd.io/main.css` (Changed code · before: `L13029-L13034` → after: `L12823-L12824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12823-L12824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12823-L12824) · [Before (L13029-L13034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13029-L13034)

```diff
- .GiftWrapTile .GiftWrapTileName {
-   font-size: 1.2rem;
-   max-width: 100%;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftReady .StoreCta .NewButton {
+   font-size: 1.8rem
```

#### 796. `bundles/bloxd.io/main.css` (Changed code · before: `L13037-L13038` → after: `L12827-L12832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12827-L12832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12827-L12832) · [Before (L13037-L13038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13037-L13038)

```diff
- .GiftWrapTile.GiftWrapTilePicked {
-   color: #fff
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow {
+   align-items: center;
+   box-sizing: border-box;
+   display: flex;
+   max-width: 100%;
+   padding: 0 1rem
```

#### 797. `bundles/bloxd.io/main.css` (Changed code · before: `L13041-L13043` → after: `L12835-L12840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12835-L12840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12835-L12840) · [Before (L13041-L13043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13041-L13043)

```diff
- .GiftWrapTile.GiftWrapTilePicked .GiftWrapTileArt {
-   animation: GiftWrapPicked .35s cubic-bezier(.34, 1.56, .64, 1);
-   border-color: #ffb914
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow .CosmeticShopGiftRecipientInput {
+   box-sizing: border-box;
+   flex-grow: 1;
+   font-size: inherit;
+   min-width: 0;
+   padding: .4rem 0
```

#### 798. `bundles/bloxd.io/main.css` (Changed code · before: `L13046-L13059` → after: `L12843-L12846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12843-L12846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12843-L12846) · [Before (L13046-L13059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13046-L13059)

```diff
- .GiftWrapTile .GiftWrapTileUntil {
-   text-wrap: balance;
-   background: rgba(23, 29, 51, .85);
-   bottom: 0;
-   color: #ffd572;
-   font-size: 1.2rem;
-   font-weight: 800;
-   left: 0;
-   line-height: 1.15;
-   overflow-wrap: anywhere;
-   padding: .2rem;
-   position: absolute;
-   right: 0;
-   text-align: center
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow .CosmeticShopGiftNameColumn,
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow .CosmeticShopGiftPicker {
+   flex-grow: 1;
+   min-width: 0
```

#### 799. `bundles/bloxd.io/main.css` (Changed code · before: `L13062-L13075` → after: `L12849-L12853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12849-L12853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12849-L12853) · [Before (L13062-L13075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13062-L13075)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .GiftWrapTile {
-     width: 5.6rem
-   }
- 
-   .GiftWrapTile .GiftWrapTileArt {
-     font-size: 5.2rem;
-     height: 5.6rem;
-     width: 5.6rem
-   }
- 
-   .GiftWrapTile .GiftWrapTileName {
-     display: none
-   }
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow:has(.CosmeticShopGiftPicker, .CosmeticShopGiftNameColumn) {
+   align-items: flex-start;
+   flex-wrap: wrap;
+   gap: .6rem 1.5rem;
+   justify-content: center
```

#### 800. `bundles/bloxd.io/main.css` (Changed code · before: `L13078-L13081` → after: `L12856-L12859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12856-L12859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12856-L12859) · [Before (L13078-L13081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13078-L13081)

```diff
- @keyframes GiftWrapPicked {
-   0% {
-     transform: scale(.85)
-   }
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow:has(.CosmeticShopGiftPicker, .CosmeticShopGiftNameColumn) .CosmeticShopGiftNameColumn,
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow:has(.CosmeticShopGiftPicker, .CosmeticShopGiftNameColumn) .CosmeticShopGiftPicker {
+   min-width: min(22rem, 100vw - 4rem)
+ }
```

#### 801. `bundles/bloxd.io/main.css` (Changed code · before: `L13083-L13085` → after: `L12861-L12862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12861-L12862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12861-L12862) · [Before (L13083-L13085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13083-L13085)

```diff
-   to {
-     transform: scale(1)
-   }
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow:has(.CosmeticShopGiftPicker, .CosmeticShopGiftNameColumn) .StoreCta {
+   margin-left: 0
```

#### 802. `bundles/bloxd.io/main.css` (Changed code · before: `L13088` → after: `L12865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12865) · [Before (L13088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13088)

```diff
- .GiftMessageChips {
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow .CosmeticShopGiftNameColumn {
```

#### 803. `bundles/bloxd.io/main.css` (Changed code · before: `L13090` → after: `L12867-L12868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12867-L12868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12867-L12868) · [Before (L13090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13090)

```diff
-   gap: .6rem
+   flex-direction: column;
+   gap: .3rem
```

#### 804. `bundles/bloxd.io/main.css` (Changed code · before: `L13093-L13102` → after: `L12871-L12873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12871-L12873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12871-L12873) · [Before (L13093-L13102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13093-L13102)

```diff
- .GiftMessageQuickChips {
-   display: flex;
-   flex: 0 1 auto;
-   flex-wrap: wrap;
-   height: 3.6rem;
-   margin-left: -.6rem;
-   min-width: 0;
-   overflow: hidden;
-   overflow: clip;
-   row-gap: 10rem
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow .StoreCta {
+   flex-shrink: 0;
+   margin-left: 1.5rem
```

#### 805. `bundles/bloxd.io/main.css` (Changed code · before: `L13105-L13108` → after: `L12876-L12877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12876-L12877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12876-L12877) · [Before (L13105-L13108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13105-L13108)

```diff
- @media(pointer:coarse) {
-   .GiftMessageQuickChips {
-     height: max(3.6rem, 44px)
-   }
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftRow .StoreCta .NewButton {
+   font-size: 1.6rem
```

#### 806. `bundles/bloxd.io/main.css` (Changed code · before: `L13111-L13113` → after: `L12880-L12883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12880-L12883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12880-L12883) · [Before (L13111-L13113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13111-L13113)

```diff
- .GiftMessageQuickChips:before {
-   content: "";
-   width: 0
+ .CosmeticShopDetail .CosmeticShopDetailFooter>.RainbowButton {
+   animation: buyButtonPulse 2s ease-in-out infinite;
+   font-size: 2rem;
+   font-weight: 800
```

#### 807. `bundles/bloxd.io/main.css` (Changed code · before: `L13116-L13119` → after: `L12886-L12887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12886-L12887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12886-L12887) · [Before (L13116-L13119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13116-L13119)

```diff
- .GiftMessageQuickChips .GiftMessageChip {
-   flex-shrink: 0;
-   margin-left: .6rem;
-   max-width: none
+ .CosmeticShopDetail .CosmeticShopDetailFooter>.RainbowButton .ButtonClip:before {
+   animation: none
```

#### 808. `bundles/bloxd.io/main.css` (Changed code · before: `L13122-L13123` → after: `L12890-L12891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12890-L12891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12890-L12891) · [Before (L13122-L13123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13122-L13123)

```diff
- .GiftMessageQuickChips .GiftMessageChip:focus-visible {
-   outline-offset: -.4rem
+ .CosmeticShopDetail .CosmeticShopDetailFooter>.RainbowButton .ButtonBody {
+   padding: .7rem 4rem
```

#### 809. `bundles/bloxd.io/main.css` (Changed code · before: `L13126-L13129` → after: `L12894-L12897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12894-L12897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12894-L12897) · [Before (L13126-L13129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13126-L13129)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .GiftMessageQuickChips {
-     display: none
-   }
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopPurchaseError {
+   color: #f39898;
+   font-size: 1.3rem;
+   margin-top: .5rem
```

#### 810. `bundles/bloxd.io/main.css` (Changed code · before: `L13132-L13137` → after: `L12900-L12901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12900-L12901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12900-L12901) · [Before (L13132-L13137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13132-L13137)

```diff
- .GiftMessageChip {
-   align-items: center;
-   background: #3c4b68;
-   border: .2rem solid #101010;
-   box-sizing: border-box;
-   color: #fff;
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftToggle {
+   color: #ffb914;
```

#### 811. `bundles/bloxd.io/main.css` (Changed code · before: `L13139-L13147` → after: `L12903-L12905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12903-L12905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12903-L12905) · [Before (L13139-L13147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13139-L13147)

```diff
-   display: flex;
-   flex: 0 1 auto;
-   font-size: 1.5rem;
-   max-width: 100%;
-   min-height: 3.6rem;
-   min-width: 0;
-   padding: .3rem 1.2rem;
-   position: relative;
-   text-align: left
+   font-size: 1.3rem;
+   margin-top: .5rem;
+   transition: opacity .15s
```

#### 812. `bundles/bloxd.io/main.css` (Changed code · before: `L13150-L13154` → after: `L12908-L12910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12908-L12910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12908-L12910) · [Before (L13150-L13154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13150-L13154)

```diff
- @media(pointer:coarse) {
-   .GiftMessageChip {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
+ @media(hover:hover) {
+   .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftToggle:hover {
+     opacity: .8
```

#### 813. `bundles/bloxd.io/main.css` (Changed code · before: `L13158-L13162` → after: `L12914-L12915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12914-L12915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12914-L12915) · [Before (L13158-L13162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13158-L13162)

```diff
- .GiftMessageChip .GiftMessageChipText {
-   min-width: 0;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftToggle.pad-focused {
+   opacity: .8
```

#### 814. `bundles/bloxd.io/main.css` (Changed code · before: `L13165-L13169` → after: `L12918-L12921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R12918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L12918-L12921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L12918-L12921) · [Before (L13165-L13169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L13165-L13169)

```diff
- .GiftMessageChip.GiftMessageChipPicked {
-   background: #394980;
-   border-color: #ffb914;
-   flex-shrink: 0;
-   max-width: calc(100% - 10rem)
+ @media(hover:none) {
+   .CosmeticShopDetail .CosmeticShopDetailFooter .CosmeticShopGiftToggle:active {
+     opacity: .8
+   }
```
