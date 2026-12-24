# Changed — Bundle Modifications Report (Part 001 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `1 / 87` (**334** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [Part 002 →](part-002.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/css/127.css` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/css/127.css` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67)

#### 1. `bundles/bloxd.io/chunks/css/127.css` (Changed code · before: `L1-L13` → after: `L1-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67) · [After (L1-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/127.css#L1-L121) · [Before (L1-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/127.css#L1-L13)

```diff
- .ProfileMatchList {
-   display: flex;
-   flex-direction: column;
-   gap: .75rem;
-   max-width: 50rem
- }
- 
- .ProfileMatchList .ProfileMatchListTitle {
-   font-size: 1.25rem
- }
- 
- .ProfileMatchList .ProfileMatchListSeeMore {
-   align-self: flex-start;
+ .PromptGenericPopup.CreatorAgreementPopup {
+   display: flex;
+   flex-direction: column;
+   height: min(100vh - 5rem, 48rem);
+   height: min(100dvh - 5rem, 48rem);
+   width: min(40rem, 80vw)
+ }
+ 
+ .PromptGenericPopup.CreatorAgreementPopup>* {
+   flex-shrink: 0
+ }
+ 
+ .PromptGenericPopup.CreatorAgreementPopup .CreatorAgreementText {
+   background-color: #3c4b68;
+   display: flex;
+   flex: 1 1;
+ ... (105 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/127.css` (Changed code · before: `L89-L91` → after: `L138-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67) · [After (L138-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/127.css#L138-L194) · [Before (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/127.css#L89-L91)

```diff
- .MatchHistoryRow .PostMatchTag {
-   background-color: #d2d2d2;
-   color: #171d33;
+ .StudioMonetiseLink.StudioMonetiseArrowLink {
+   align-items: center;
+   align-self: flex-start;
+   display: inline-flex;
+   font-size: max(1.05rem, 12px);
+   gap: .4rem
+ }
+ 
+ .StudioMonetise .StudioMonetiseSection .CreatorProductRows {
+   display: flex;
+   flex-direction: column;
+   gap: .6rem;
+   list-style: none;
+   margin: 0;
+   padding: 0
+ }
+ ... (41 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/127.css` (Changed code · before: `L93-L187` → after: `L196-L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67) · [After (L196-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/127.css#L196-L222) · [Before (L93-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/127.css#L93-L187)

```diff
-   font-size: .9rem;
-   font-weight: 900;
-   padding: .05em .4em;
-   text-shadow: none
- }
- 
- .MatchHistoryRow .PostMatchTag.Tag-mvp {
-   background-color: #ffb914
- }
- 
- .MatchHistoryRow .PostMatchTag.Tag-you {
-   background-color: #394980;
-   color: #fff
- }
- 
- .MatchHistoryRow .PostMatchTag.Tag-left {
- ... (79 more removed lines; see GitHub link above)
+   height: max(3.6rem, 40px);
+   image-rendering: pixelated;
+   justify-content: center;
+   width: max(3.6rem, 40px)
+ }
+ 
+ .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductIcon>.TintedImage,
+ .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductIcon>img {
+   height: 80%;
+   width: 80%
+ }
+ 
+ .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductIcon>img {
+   object-fit: contain
+ }
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/127.css` (Changed code · before: `L191-L588` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67) · [After (L226-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/127.css#L226-L231) · [Before (L191-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/127.css#L191-L588)

```diff
-   gap: .3rem .5rem
- }
- 
- .MatchHistoryRow .MatchHistoryRowResult {
-   color: var(--resultColour);
-   font-size: 1.1rem;
-   font-weight: 900;
-   letter-spacing: .04em;
-   text-transform: uppercase
- }
- 
- .MatchHistoryRow .MatchHistoryRowPlace {
-   font-weight: 900;
-   white-space: nowrap
- }
- 
- ... (382 more removed lines; see GitHub link above)
+   gap: .6rem .8rem
+ }
+ 
+ .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductSaleActions .NewButton,
+ .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductSaleActions .SecondaryButton {
+   font-size: max(1.05rem, 12px)
```

#### 5. `bundles/bloxd.io/chunks/css/127.css` (Changed code · before: `L592-L739` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67) · [After (L235-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/127.css#L235-L237) · [Before (L592-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/127.css#L592-L739)

```diff
-   .MatchReportScreen .PostMatchAdvancedTable .PostMatchAdvancedSectionToggle:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
- }
- 
- .MatchReportScreen .PostMatchAdvancedTable .PostMatchAdvancedSectionToggle .PostMatchAdvancedChevron {
-   transition: transform .15s
- }
- 
- .MatchReportScreen .PostMatchAdvancedTable .PostMatchAdvancedSectionToggle .PostMatchAdvancedChevron.Folded {
-   transform: rotate(-90deg)
- }
- 
- .MatchReportScreen .PostMatchTag {
- ... (132 more removed lines; see GitHub link above)
+ 
+   .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductSaleActions .NewButton,
+   .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductSaleActions .SecondaryButton {
```

#### 6. `bundles/bloxd.io/chunks/css/127.css` (Changed code · before: `L746-L755` → after: `L244-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67) · [After (L244-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/127.css#L244-L266) · [Before (L746-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/127.css#L746-L755)

```diff
- .MatchReportScreen .MatchReportActions .MatchReportAction .ButtonBody {
-   padding: .4rem 1rem
- }
- 
- .MatchReportScreen .MatchReportActions .MatchReportAction.Expired {
-   filter: grayscale(1);
-   opacity: .55
- }
- 
- .MatchReportScreen .MatchReportExpiredNote {
+ .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductRowMain {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .6rem 1rem
+ }
+ 
+ .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductRowText {
+   flex: 1 1 14rem;
+   min-width: 0
+ }
+ 
+ .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductRowText .CreatorProductRowName {
+   font-size: max(1.25rem, 14px);
+   font-weight: 800;
+   overflow-x: hidden;
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/css/127.css` (Changed code · before: `L757-L832` → after: `L268-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67) · [After (L268-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/127.css#L268-L322) · [Before (L757-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/127.css#L757-L832)

```diff
-   flex: 0 0 100%;
-   text-align: right
- }
- 
- .MatchReportScreen .PostMatchBody {
-   min-width: 0
- }
- 
- .MatchReportScreen .PostMatchAdvancedTable,
- .MatchReportScreen .PostMatchTable {
-   font-size: 1.1rem
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MatchReportScreen .MatchReportHeader {
-     padding-right: 0
- ... (60 more removed lines; see GitHub link above)
+   display: -webkit-box;
+   font-size: max(1.05rem, 12px);
+   margin-top: .2rem;
+   overflow-wrap: anywhere;
+   overflow-x: hidden;
+   overflow-y: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   white-space: normal
+ }
+ 
+ .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductRowText .CreatorProductRowSku {
+   color: #adadad;
+   font-family: monospace;
+   font-size: max(1rem, 11px);
+   margin-top: .2rem;
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/css/127.css` (Changed code · before: `L836` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/127.css#L326) · [Before (L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/127.css#L836)

```diff
-   .SavedMatchRow .SavedMatchRowRemove {
+   .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductRowOwner .SecondaryButton {
```

#### 9. `bundles/bloxd.io/chunks/css/127.css` (Changed code · before: `L843-L853` → after: `L333-L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67) · [After (L333-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/127.css#L333-L436) · [Before (L843-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/127.css#L843-L853)

```diff
- .PotgTerm {
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   color: #ffce5b;
-   cursor: help;
-   font: inherit;
-   font-weight: 900;
-   letter-spacing: inherit;
-   line-height: inherit;
+ @container (max-width: 480px) or (max-width: 46rem) {
+   .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductRowMain {
+     display: grid;
+     grid-template: "icon text text" auto "side side owner" auto/auto minmax(0, 1fr) auto
+   }
+ 
+   .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductRowMain>.CreatorProductIcon {
+     grid-area: icon
+   }
+ 
+   .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductRowMain .CreatorProductRowText {
+     grid-area: text
+   }
+ 
+   .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductRowMain .CreatorProductRowOwner {
+     align-self: center;
+ ... (88 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/css/127.css` (Changed code · before: `L855-L862` → after: `L438-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67R438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67) · [After (L438-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/127.css#L438-L446) · [Before (L855-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/127.css#L855-L862)

```diff
-   padding: 0;
-   position: relative;
-   text-align: inherit;
-   -webkit-text-decoration: underline dotted;
-   text-decoration: underline dotted;
-   text-shadow: inherit;
-   text-transform: inherit;
-   text-underline-offset: .2em
+   overflow-wrap: anywhere
+ }
+ 
+ .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductDev .CreatorProductDevButtons {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: max(1.05rem, 12px);
+   gap: .6rem .8rem
```

#### 11. `bundles/bloxd.io/chunks/css/127.css` (Changed code · before: `L866-L875` → after: `L450-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67) · [After (L450-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/127.css#L450-L550) · [Before (L866-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/127.css#L866-L875)

```diff
-   .PotgTerm:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
- }
- 
- .PotgTerm:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: 2px
+ 
+   .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductDev .CreatorProductDevButtons>.GoldButton,
+   .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductDev .CreatorProductDevButtons>.RedButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
+ }
+ 
+ .PromptGenericPopup.CreatorMembersPopup {
+   display: flex;
+   flex-direction: column;
+   height: min(100vh - 5rem, 40rem);
+   height: min(100dvh - 5rem, 40rem);
+   width: min(36rem, 80vw)
+ }
+ ... (85 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/css/127.css` (Changed code · before: `L977-L992` → after: `L652-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67R652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67) · [After (L652-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/127.css#L652-L738) · [Before (L977-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/127.css#L977-L992)

```diff
- .MatchListPage {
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
- }
- 
- .MatchListPage .MatchListPageBackground {
-   background-color: #1d2540;
-   inset: 0;
+ .PromptGenericPopup.CreatorSkuSalesPopup {
+   display: flex;
+   flex-direction: column;
+   height: min(100vh - 5rem, 40rem);
+   height: min(100dvh - 5rem, 40rem);
+   width: min(36rem, 80vw)
+ }
+ 
+ .PromptGenericPopup.CreatorSkuSalesPopup>* {
+   flex-shrink: 0
+ }
+ 
+ .PromptGenericPopup.CreatorSkuSalesPopup .CreatorSkuSalesList {
+   flex: 1 1 auto;
+   min-height: 0;
+   overflow-y: auto;
+ ... (71 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/css/127.css` (Changed code · before: `L994-L1040` → after: `L740-L745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67R740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67) · [After (L740-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/127.css#L740-L745) · [Before (L994-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/127.css#L994-L1040)

```diff
-   pointer-events: none;
-   position: absolute;
-   z-index: -1
- }
- 
- .MatchListPage .MatchListPageBackground .MatchListPageBackgroundTexture {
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
- ... (31 more removed lines; see GitHub link above)
+   text-overflow: ellipsis;
+   white-space: nowrap
+ }
+ 
+ .PromptGenericPopup.CreatorSkuSalesPopup .CreatorSkuSalesList .CreatorPayoutLine .CreatorPayoutLineText .CreatorPayoutLineWhere .CreatorPayoutLineWho .CreatorPayoutLineGame+.CreatorPayoutLineBuyer:before {
+   content: "· "
```

#### 14. `bundles/bloxd.io/chunks/css/127.css` (Changed code · before: `L1044-L1067` → after: `L749-L818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67R749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4e9307789e151a1e2d1a552a8409c725be9447639e719aaefaa145cbd8421b67) · [After (L749-L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/127.css#L749-L818) · [Before (L1044-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/127.css#L1044-L1067)

```diff
-   .MatchListPage .MatchListPageBody {
-     padding: 0 .75rem 1.5rem
-   }
- }
- 
- .MatchListPage .MatchListPageBody .MatchListPageTitle {
-   display: flex;
-   flex-direction: column;
-   font-size: 2rem;
-   font-weight: inherit;
-   gap: .25rem;
-   margin: 0
- }
- 
- .MatchListPage .MatchListPageBody .MatchListPageOwner {
-   font-size: 1rem
- ... (8 more removed lines; see GitHub link above)
+   .PromptGenericPopup.CreatorSkuSalesPopup .CreatorSkuSalesList .CreatorPayoutLine .CreatorPayoutLineText .CreatorPayoutLineWhere .CreatorPayoutLineWho .CreatorPayoutLineGame+.CreatorPayoutLineBuyer:before {
+     content: none
+   }
+ }
+ 
+ .PromptGenericPopup.CreatorSkuSalesPopup .CreatorSkuSalesList .CreatorPayoutLine .CreatorPayoutLineText .CreatorPayoutLineWhere .CreatorPayoutLineWhen {
+   flex-shrink: 0;
+   white-space: nowrap
+ }
+ 
+ .PromptGenericPopup.CreatorSkuSalesPopup .CreatorSkuSalesList .CreatorPayoutLine .CreatorPayoutLineText .CreatorPayoutLineWhere .CreatorPayoutLineWho+.CreatorPayoutLineWhen:before {
+   content: "· "
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .PromptGenericPopup.CreatorSkuSalesPopup .CreatorSkuSalesList .CreatorPayoutLine .CreatorPayoutLineText .CreatorPayoutLineWhere .CreatorPayoutLineWho+.CreatorPayoutLineWhen:before {
+ ... (54 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/142.css` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/css/142.css` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868f)

#### 1. `bundles/bloxd.io/chunks/css/142.css` (Changed code · before: `L1-L2` → after: `L1-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868fR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868f) · [After (L1-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/142.css#L1-L15) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/142.css#L1-L2)

```diff
- .StudioPage {
-   display: flex;
+ .ShaderPackCategory .ShaderPackIntro {
+   color: #d2d2d2;
+   font-size: 1.1rem;
+   margin-bottom: .5rem
+ }
+ 
+ .ShaderPackCategory .ShaderPackChoices {
+   margin-bottom: .75rem;
+   width: 100%
+ }
+ 
+ .ShaderPackCategory .ShaderPackChoices .SegmentedToggleOption {
+   align-items: center;
+   display: flex;
+   flex: 1 1;
```

#### 2. `bundles/bloxd.io/chunks/css/142.css` (Changed code · before: `L4-L10` → after: `L17-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868fR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868f) · [After (L17-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/142.css#L17-L89) · [Before (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/142.css#L4-L10)

```diff
-   gap: 1.5rem;
-   margin: 0 auto;
-   max-width: 100rem;
-   padding-bottom: 4rem
- }
- 
- .StudioPage .StudioPageHeader {
+   gap: .25em;
+   min-width: 0;
+   padding: .8em .4em
+ }
+ 
+ .ShaderPackCategory .ShaderPackChoices .ShaderPackChoiceTitle {
+   font-size: 1.5rem;
+   font-weight: 700
+ }
+ 
+ .ShaderPackCategory .ShaderPackChoices .ShaderPackChoiceSubtitle {
+   -webkit-box-orient: vertical;
+   -webkit-line-clamp: 2;
+   display: -webkit-box;
+   font-size: .95rem;
+   max-width: 100%;
+ ... (57 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/142.css` (Changed code · before: `L18-L51` → after: `L96-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868fR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868f) · [After (L96-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/142.css#L96-L122) · [Before (L18-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/142.css#L18-L51)

```diff
- .StudioPage .StudioPageHeader .StudioPageTitle {
-   font-size: 2rem;
-   margin: 0
- }
- 
- .StudioPageLoader {
-   display: flex;
-   justify-content: center;
-   padding: 4rem 0
- }
- 
- .StudioPageMessage {
-   color: #d2d2d2;
-   font-size: max(1.2rem, 13px);
-   padding: 4rem 0;
-   text-align: center
- ... (18 more removed lines; see GitHub link above)
+ .ShaderPackCategory .ShaderPackSummary .ShaderPackName {
+   font-size: 1.4rem;
+   font-weight: 700;
+   overflow-wrap: anywhere
+ }
+ 
+ .ShaderPackCategory .ShaderPackSummary .ShaderPackAuthor {
+   color: #adadad;
+   font-size: 1rem;
+   overflow-wrap: anywhere
+ }
+ 
+ .ShaderPackCategory .ShaderPackSummary .ShaderPackDescription {
+   font-size: 1rem;
+   margin-top: .3rem;
+   overflow-wrap: anywhere;
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/142.css` (Changed code · before: `L55-L56` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868fR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868f) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/142.css#L126) · [Before (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/142.css#L55-L56)

```diff
- .StudioGameList .StudioGameListStatusChip.StudioGameListStatusChipTakenDown {
-   background-color: hsla(0, 79%, 68%, .15);
+ .ShaderPackCategory .ShaderPackSummary .ShaderPackStatus.Failed {
```

#### 5. `bundles/bloxd.io/chunks/css/142.css` (Changed code · before: `L60-L138` → after: `L130-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868fR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868f) · [After (L130-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/142.css#L130-L137) · [Before (L60-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/142.css#L60-L138)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup {
-   display: flex;
-   gap: .5rem;
-   max-height: 75vh;
-   max-width: 55rem;
-   min-width: 40rem;
-   text-align: left
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupBody {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   overflow-y: auto
- }
- 
- ... (63 more removed lines; see GitHub link above)
+ .ShaderPackCategory .ShaderPackSummary .ShaderPackStatus.NotEveryBrowser,
+ .ShaderPackCategory .ShaderPackSummary .ShaderPackStatus.OffInStrict {
+   color: #ffd572
+ }
+ 
+ .ShaderPackHelpLink {
+   color: #ffb914;
+   text-decoration: underline
```

#### 6. `bundles/bloxd.io/chunks/css/142.css` (Changed code · before: `L240-L242` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868fR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868f) · [After (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/142.css#L239-L240) · [Before (L240-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/142.css#L240-L242)

```diff
- .StudioTable {
-   background-color: #3c4b68;
-   border: 1px solid #101010;
+ .ShaderPackDropZone {
+   border: 1px solid #ffb914;
```

#### 7. `bundles/bloxd.io/chunks/css/142.css` (Changed code · before: `L244-L251` → after: `L242-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868fR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868f) · [After (L242-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/142.css#L242-L308) · [Before (L244-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/142.css#L244-L251)

```diff
-   text-align: left
- }
- 
- .StudioTable thead {
-   background-color: #394980
- }
- 
- .StudioTable thead th {
+   justify-content: center;
+   min-height: 12rem;
+   padding: 2rem 1rem
+ }
+ 
+ .ShaderPackDropZone,
+ .ShaderPackDropZone .ShaderPackDropZoneBody {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: 1rem
+ }
+ 
+ .ShaderPackDropZone .ShaderPackDropZoneIcon {
+   font-size: 3rem;
+   opacity: .4;
+ ... (51 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/css/142.css` (Changed code · before: `L253-L325` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868fR310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5400ed9e928ca5166b0ff9ef0a50d636ea68c80436c090b7f202f23aab55868f) · [After (L310-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/142.css#L310-L311) · [Before (L253-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/142.css#L253-L325)

```diff
-   font-size: .85em;
-   font-weight: 800;
-   padding: .75rem 1rem;
-   text-transform: uppercase
- }
- 
- .StudioTable tbody tr {
-   border-top: 1px solid hsla(0, 0%, 96%, .1);
-   cursor: pointer
- }
- 
- @media(hover:hover) {
-   .StudioTable tbody tr:hover {
-     background-color: #394980
-   }
- }
- ... (57 more removed lines; see GitHub link above)
+   margin-left: .5rem
+ }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/145.css` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/css/145.css` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627)

#### 1. `bundles/bloxd.io/chunks/css/145.css` (Changed code · before: `L1-L131` → after: `L1-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627) · [After (L1-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/145.css#L1-L100) · [Before (L1-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/145.css#L1-L131)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
-   display: flex;
-   flex-direction: column;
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
- ... (115 more removed lines; see GitHub link above)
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
+ ... (84 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/145.css` (Changed code · before: `L349-L366` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/145.css#L106) · [Before (L349-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/145.css#L349-L366)

```diff
-   isolation: isolate
- }
- 
- .SchematicImageContainer .SchematicImageError {
-   color: #d2d2d2;
-   opacity: .4
- }
- 
- .TexturePackList {
-   grid-gap: 10px;
-   display: grid;
-   gap: 10px;
-   grid-template-columns: repeat(3, 1fr)
- }
- 
- .TexturePackList .TexturePack {
- ... (2 more removed lines; see GitHub link above)
+   background: #1d2540;
```

#### 3. `bundles/bloxd.io/chunks/css/145.css` (Changed code · before: `L368-L432` → after: `L108-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627) · [After (L108-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/145.css#L108-L128) · [Before (L368-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/145.css#L368-L432)

```diff
-   cursor: pointer;
-   overflow: hidden;
-   position: relative
- }
- 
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
- ... (49 more removed lines; see GitHub link above)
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
+   flex: 1 0;
+   flex-direction: column;
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/145.css` (Changed code · before: `L476-L668` → after: `L162-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627) · [After (L162-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/145.css#L162-L167) · [Before (L476-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/145.css#L476-L668)

```diff
-   min-height: 8rem;
-   padding: 2rem 1rem
- }
- 
- .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon {
-   font-size: 3rem;
-   opacity: .4;
-   text-shadow: 0 0 0 #000;
-   transition: opacity .3s
- }
- 
- .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon.Active {
-   color: #5899f1;
-   opacity: 1
- }
- 
- ... (177 more removed lines; see GitHub link above)
+   margin: 0 auto;
+   min-width: 0
+ }
+ 
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .SecondaryButton {
+   white-space: nowrap
```

#### 5. `bundles/bloxd.io/chunks/css/145.css` (Changed code · before: `L672-L676` → after: `L171-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627) · [After (L171-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/145.css#L171-L198) · [Before (L672-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/145.css#L672-L676)

```diff
- 
-   .BloxdForm.GamemodeForm .SectionBody .MapType:before,
-   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode:before,
-   .BloxdForm.MapTypeForm .SectionBody .MapType:before,
-   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode:before {
+   .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .SecondaryButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
+ }
+ 
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .StudioMonetiseTab.ActiveSecondaryButton .StudioMonetiseTabLabel {
+   -webkit-text-fill-color: #ffb914
+ }
+ 
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .StudioMonetiseTab .StudioMonetiseTabLabelShimmer {
+   -webkit-text-fill-color: transparent
+ }
+ 
+ @supports(-webkit-mask-clip:text) {
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/css/145.css` (Changed code · before: `L678-L686` → after: `L200-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627) · [After (L200-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/145.css#L200-L249) · [Before (L678-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/145.css#L678-L686)

```diff
-     inset: min(0px, (100% - 44px)/2) max(.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
- }
- 
- .BloxdForm.GamemodeForm .SectionBody .MapType,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
- .BloxdForm.MapTypeForm .SectionBody .MapType,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
+     left: -800%;
+     pointer-events: none;
+     position: absolute;
+     top: 0;
+     width: 900%
+   }
+ }
+ 
+ @supports not (-webkit-mask-clip:text) {
+   .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .StudioMonetiseTab .StudioMonetiseTabLabelShimmer {
+     animation: rainbowShimmerPosition 1.5s linear infinite;
+     background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 0 0/200% 100%;
+     background-clip: text;
+     -webkit-background-clip: text
+   }
+ }
+ ... (34 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/css/145.css` (Changed code · before: `L688-L693` → after: `L251-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627) · [After (L251-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/145.css#L251-L254) · [Before (L688-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/145.css#L688-L693)

```diff
-   background-image: linear-gradient(rgba(0, 0, 0, .5), rgba(0, 0, 0, .5)), var(--background-image);
-   background-position: 50%;
-   background-size: cover;
-   border-radius: 0;
-   display: flex;
-   height: 3rem;
+   display: flex;
+   flex-direction: column;
+   font-size: 1.5rem;
+   gap: 1rem;
```

#### 8. `bundles/bloxd.io/chunks/css/145.css` (Changed code · before: `L695-L738` → after: `L256-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-01cc2d76488f9362676e6db6252d18dfde9474cb18e7b9f14c82d30367e5e627) · [After (L256-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/145.css#L256-L262) · [Before (L695-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/145.css#L695-L738)

```diff
-   padding: 1rem;
-   position: relative;
-   transition: border-color .2s
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
- 
-   .BloxdForm.GamemodeForm .SectionBody .MapType,
-   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
-   .BloxdForm.MapTypeForm .SectionBody .MapType,
-   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
-     font-size: 1.25rem;
-     padding: .5rem
-   }
- }
- 
- ... (28 more removed lines; see GitHub link above)
+   text-align: center;
+   width: 100%
+ }
+ 
+ .StudioLayout:has(.StudioLayoutLeft) .StudioLayoutRight {
+   padding-left: 0
+ }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/146.css` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/css/146.css` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf)

#### 1. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/146.css#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/146.css#L1)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicListWindow {
+ .StudioPage {
```

#### 2. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L4-L9` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/146.css#L4-L11) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/146.css#L4-L9)

```diff
-   gap: .5rem;
-   min-height: 0
- }
- 
- .SchematicList {
-   box-sizing: border-box;
+   gap: 1.5rem;
+   margin: 0 auto;
+   max-width: 100rem;
+   padding-bottom: 4rem
+ }
+ 
+ .StudioPage .StudioPageHeader {
+   align-items: center;
```

#### 3. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L12-L20` → after: `L14-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L14-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/146.css#L14-L57) · [Before (L12-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/146.css#L12-L20)

```diff
-   justify-content: flex-start;
-   row-gap: .5rem;
-   width: 100%
- }
- 
- .SchematicList .NoSchematicsText {
-   color: #d2d2d2;
-   font-size: 1rem;
-   margin: 2rem
+   gap: 1rem;
+   justify-content: space-between
+ }
+ 
+ .StudioPage .StudioPageHeader .StudioPageTitle {
+   font-size: 2rem;
+   margin: 0
+ }
+ 
+ .StudioPageLoader {
+   display: flex;
+   justify-content: center;
+   padding: 4rem 0
+ }
+ 
+ .StudioPageMessage {
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L99-L145` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L136-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/146.css#L136-L137) · [Before (L99-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/146.css#L99-L145)

```diff
- .TexturePackList {
-   grid-gap: 10px;
-   display: grid;
-   gap: 10px;
-   grid-template-columns: repeat(3, 1fr)
- }
- 
- .TexturePackList .TexturePack {
-   --boxEdgeWidth: 2px;
-   aspect-ratio: 3/2;
-   box-sizing: border-box;
-   cursor: pointer;
-   overflow: hidden;
-   position: relative
- }
- 
- ... (31 more removed lines; see GitHub link above)
+ .Table {
+   border-collapse: collapse;
```

#### 5. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L363-L369` → after: `L240-L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L240-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/146.css#L240-L284) · [Before (L363-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/146.css#L363-L369)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload {
+ .StudioTable {
+   background-color: #3c4b68;
+   border: 1px solid #101010;
+   box-sizing: border-box;
+   text-align: left
+ }
+ 
+ .StudioTable thead {
+   background-color: #394980
+ }
+ 
+ .StudioTable thead th {
+   color: #adadad;
+   font-size: .85em;
+   font-weight: 800;
+   padding: .75rem 1rem;
+ ... (29 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L371-L378` → after: `L286-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L286-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/146.css#L286-L313) · [Before (L371-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/146.css#L371-L378)

```diff
-   border: 3px solid #2e3a66;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   height: 10rem;
+   display: flex;
+   gap: .75rem
+ }
+ 
+ .StudioTable .StudioTableGameCell .StudioTableThumbnail {
+   aspect-ratio: 3/2;
+   flex-shrink: 0;
+   height: 3rem;
+   overflow: hidden;
+   position: relative
+ }
+ 
+ .StudioTable .StudioTableGameCell .StudioTableThumbnail .StudioTableThumbnailImage {
+   height: 100%;
+   object-fit: cover;
+   width: 100%
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L380-L558` → after: `L315-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L315-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/146.css#L315-L325) · [Before (L380-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/146.css#L380-L558)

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
+   min-width: 2rem;
+   min-width: 0;
+   padding: .05rem .25rem;
+   position: absolute;
+   right: 0;
+   top: 0
+ }
+ 
+ .StudioTable .StudioTableGameCell .StudioTableGameName {
+   font-weight: 800
+ }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/147.css` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/css/147.css` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66)

#### 1. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L1-L6` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/147.css#L1) · [Before (L1-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/147.css#L1-L6)

```diff
- .MemberCoresPage {
-   animation-duration: .3s;
-   animation-duration: .2s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: fadeIn;
+ .StudioPage {
```

#### 2. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L9-L23` → after: `L4-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L4-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/147.css#L4-L97) · [Before (L9-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/147.css#L9-L23)

```diff
-   gap: .5rem;
-   isolation: isolate;
-   min-height: 100%
- }
- 
- .MemberCoresPage .MemberCoresPageBackground {
-   background-color: #1d2540;
-   inset: 0;
-   overflow: hidden;
-   pointer-events: none;
-   position: absolute;
-   z-index: -1
- }
- 
- .MemberCoresPage .MemberCoresPageBackground .MemberCoresPageBackgroundTexture {
+   gap: 1.5rem;
+   margin: 0 auto;
+   max-width: 100rem;
+   padding-bottom: 4rem
+ }
+ 
+ .StudioPage .StudioPageHeader {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: 1rem;
+   justify-content: space-between
+ }
+ 
+ .StudioPage .StudioPageHeader .StudioPageTitle {
+   font-size: 2rem;
+ ... (78 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L25-L27` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/147.css#L99) · [Before (L25-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/147.css#L25-L27)

```diff
-   background-position: 50%;
-   background-size: 8rem;
-   filter: brightness(.6);
+   height: 1.5rem;
```

#### 4. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L32-L470` → after: `L104-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L104-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/147.css#L104-L122) · [Before (L32-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/147.css#L32-L470)

```diff
-   inset: 0;
-   position: absolute
- }
- 
- .MemberCoresPage .MemberCoresPageHeader {
-   align-items: center;
-   display: flex;
-   padding: .6rem .75rem
- }
- 
- .MemberCoresPage .MemberCoresPageHeader .BackButton {
-   font-size: 1.5rem;
-   padding-left: .3rem;
-   position: relative
- }
- 
- ... (423 more removed lines; see GitHub link above)
+   margin-right: .4rem;
+   vertical-align: -.35rem;
+   width: 1.5rem
+ }
+ 
+ .StudioLeaderboard .StudioLeaderboardPosition.StudioLeaderboardTopPosition {
+   color: var(--studioTopRankColour)
+ }
+ 
+ .StudioLeaderboard .StudioLeaderboardPosition.StudioLeaderboardTopPosition.StudioLeaderboardTopPosition1 {
+   --studioTopRankColour: #5ce1d8
+ }
+ 
+ .StudioLeaderboard .StudioLeaderboardPosition.StudioLeaderboardTopPosition.StudioLeaderboardTopPosition2 {
+   --studioTopRankColour: #ffb914
+ }
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L648` → after: `L326-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L326-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/147.css#L326-L370) · [Before (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/147.css#L648)

```diff
- .MemberCoreDelegation {
+ .StudioTable {
+   background-color: #3c4b68;
+   border: 1px solid #101010;
+   box-sizing: border-box;
+   text-align: left
+ }
+ 
+ .StudioTable thead {
+   background-color: #394980
+ }
+ 
+ .StudioTable thead th {
+   color: #adadad;
+   font-size: .85em;
+   font-weight: 800;
+   padding: .75rem 1rem;
+ ... (29 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L650-L673` → after: `L372-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L372-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/147.css#L372-L377) · [Before (L650-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/147.css#L650-L673)

```diff
-   background-color: #394980;
-   border: 2px solid #101010;
-   display: flex;
-   gap: 1.2rem;
-   padding: 1rem
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MemberCoreDelegation {
-     flex-wrap: wrap
-   }
- }
- 
- .MemberCoreDelegation.MemberCoreDelegationCompact {
-   flex-wrap: nowrap
- }
- ... (8 more removed lines; see GitHub link above)
+   display: flex;
+   gap: .75rem
+ }
+ 
+ .StudioTable .StudioTableGameCell .StudioTableThumbnail {
+   aspect-ratio: 3/2;
```

#### 7. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L676-L696` → after: `L381-L401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L381-L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/147.css#L381-L401) · [Before (L676-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/147.css#L676-L696)

```diff
-   position: relative;
-   width: 8rem
- }
- 
- @media(pointer:coarse)and (orientation:landscape)and (max-height:500px) {
-   .MemberCoreDelegation .MemberCoreDelegationImage {
-     width: max(8rem, 78.2222222222px)
-   }
- }
- 
- @media(pointer:coarse)and (orientation:portrait)and (max-width:600px) {
-   .MemberCoreDelegation .MemberCoreDelegationImage {
-     width: max(8rem, 78.2222222222px)
-   }
- }
- 
- ... (5 more removed lines; see GitHub link above)
+   position: relative
+ }
+ 
+ .StudioTable .StudioTableGameCell .StudioTableThumbnail .StudioTableThumbnailImage {
+   height: 100%;
+   object-fit: cover;
+   width: 100%
+ }
+ 
+ .StudioTable .StudioTableGameCell .StudioTableThumbnail .StudioTableThumbnailCcu {
+   align-items: center;
+   background-color: rgba(29, 37, 64, .4);
+   color: #d2d2d2;
+   display: flex;
+   font-size: 1rem;
+   font-size: max(.7rem, 9px);
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L698-L752` → after: `L403-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L403-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/147.css#L403-L411) · [Before (L698-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/147.css#L698-L752)

```diff
-   overflow-wrap: anywhere
- }
- 
- .MemberCoreDelegation .MemberCoreDelegationText .MemberCoreDelegationName {
-   font-size: 1.4rem
- }
- 
- .MemberCoreDelegation .MemberCoreDelegationText .MemberCoreDelegationGameName,
- .MemberCoreDelegation .MemberCoreDelegationText .MemberCoreDelegationStatus {
-   color: #d2d2d2;
-   font-size: 1.1rem
- }
- 
- .MemberCoreDelegation .MemberCoreDelegationText .MemberCoreDelegationError {
-   color: #f39898;
-   font-size: 1.1rem
- ... (39 more removed lines; see GitHub link above)
+   padding: .05rem .25rem;
+   position: absolute;
+   right: 0;
+   top: 0
+ }
+ 
+ .StudioTable .StudioTableGameCell .StudioTableGameName {
+   font-weight: 800
+ }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/148.css` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/css/148.css` (251 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5)

#### 1. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1-L4` → after: `L1-L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1-L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1-L3) · [Before (L1-L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1-L4)

```diff
- .BottomScreenMessage {
-   font-size: 2rem;
-   font-weight: 600;
-   position: relative
+ .Table {
+   border-collapse: collapse;
+   width: 100%
```

#### 2. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L7-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L6-L8) · [Before (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L7-L8)

```diff
- .BottomScreenMessage.Error {
-   color: #ff9d87
+ .MatchStat {
+   flex-direction: column;
+   padding: .35rem .5rem
```

#### 3. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L11-L12` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L11-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L11-L14) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L11-L12)

```diff
- .BottomScreenMessage.Success {
-   color: #87ff9d
+ .MatchStat,
+ .MatchStat b {
+   align-items: center;
+   display: flex
```

#### 4. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L15-L16` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L17-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L17-L18) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L15-L16)

```diff
- .BottomScreenMessage.Warning {
-   color: #ffff87
+ .MatchStat b {
+   gap: .3rem
```

#### 5. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L19-L24` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L21-L22) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L19-L24)

```diff
- .BottomScreenMessage {
-   margin-bottom: 10px;
-   text-align: center;
-   text-shadow: 1px 1px 0 #000;
-   visibility: visible;
-   z-index: 1
+ .MatchStat b.Gold {
+   color: #ffb914
```

#### 6. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L27-L35` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L25-L28) · [Before (L27-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L27-L35)

```diff
- .BottomScreenMessage.Raised {
-   font-size: min(2rem, 4.2vw);
-   left: 0;
-   margin: 0;
-   padding: 0 8px;
-   pointer-events: none;
-   position: fixed;
-   right: 0;
-   top: 34%
+ .MatchStat span {
+   color: #d2d2d2;
+   font-size: .75rem;
+   text-transform: uppercase
```

#### 7. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L38-L50` → after: `L31-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L31-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L31-L37) · [Before (L38-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L38-L50)

```diff
- .ControlsTutorialDiv {
-   background-color: rgba(46, 58, 102, .5);
-   bottom: 5rem;
-   color: #fff;
-   display: flex;
-   flex-direction: row;
-   font-size: 3rem;
-   gap: 2rem;
-   left: 50%;
-   padding: 1rem;
-   position: absolute;
-   transform: translateX(-50%);
-   z-index: 7
+ .MatchResultsTitle {
+   animation: MatchResultsTitlePop .5s cubic-bezier(.2, .8, .2, 1.2) both;
+   color: var(--result);
+   font-size: min(5.5rem, 12vw, 14vh);
+   letter-spacing: .06em;
+   line-height: 1;
+   text-transform: uppercase
```

#### 8. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L53-L54` → after: `L40-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L40-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L40-L43) · [Before (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L53-L54)

```diff
- .ControlsTutorialDiv.Covered {
-   visibility: hidden
+ @media(orientation:landscape)and (max-height:500px) {
+   .MatchResultsTitle {
+     font-size: min(3.6rem, 16vh)
+   }
```

#### 9. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L57-L59` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L46-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L46-L50) · [Before (L57-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L57-L59)

```diff
- .ControlsTutorialDiv .KeyHeader {
-   margin-bottom: 1rem;
-   text-align: center
+ @keyframes MatchResultsTitlePop {
+   0% {
+     opacity: 0;
+     transform: scale(1.4)
+   }
```

#### 10. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L62-L63` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L53-L54) · [Before (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L62-L63)

```diff
- .ControlsTutorialDiv .WasdKeysTopRow {
-   margin: auto
+ .GameBackgroundScreen.MatchBoardOverlay {
+   z-index: 9
```

#### 11. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L66-L69` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L57-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L57-L60) · [Before (L66-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L66-L69)

```diff
- .ControlsTutorialDiv .WasdKeysBottomRow {
-   display: flex;
-   flex-direction: row;
-   gap: .5rem
+ .MatchBoardOverlay {
+   background: rgba(23, 29, 51, .6);
+   box-sizing: border-box;
+   padding: max(var(--notchTop), .75rem) max(var(--notchRight), .75rem) max(var(--notchBottom), .75rem) max(var(--notchLeft), .75rem)
```

#### 12. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L72` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L63-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L63-L64) · [Before (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L72)

```diff
- .ControlsTutorialDiv .KeyControlDiv {
+ .MatchBoardOverlay .MatchBoard {
+   color: #fff;
```

#### 13. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L75-L98` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L67-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L67-L70) · [Before (L75-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L75-L98)

```diff
-   gap: .5rem
- }
- 
- .ControlsTutorialDiv .KeyControlDiv .ControllerButtonRepresentation {
-   --pad-glyph-size: 1em
- }
- 
- @media(min-height:800px) {
-   .BottomCentre:has(>.MiddleTextBottom .MiddleText)>.ControlsTutorialDiv {
-     align-self: center;
-     margin-bottom: 1rem;
-     position: static;
-     transform: none
-   }
- }
- 
- ... (8 more removed lines; see GitHub link above)
+   font-size: 1.1rem;
+   max-height: 100%;
+   text-align: left;
+   width: min(58rem, 100%)
```

#### 14. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L101-L103` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L73-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L73-L75) · [Before (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L101-L103)

```diff
- .TouchControlsCard {
-   background-color: rgba(40, 51, 90, .85);
-   color: #fff;
+ .MatchBoardOverlay .MatchBoard .MatchBoardHeader {
+   align-items: center;
+   background: #2e3a66;
```

#### 15. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L109-L119` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L78) · [Before (L109-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L109-L119)

```diff
-   justify-content: center;
-   left: 50%;
-   max-width: calc(100vw - 12rem);
-   padding: 1rem 1.2rem;
-   pointer-events: none;
-   position: fixed;
-   text-align: center;
-   top: 22%;
-   transform: translateX(-50%);
-   width: max-content;
-   z-index: 7
+   padding: .4rem .4rem .4rem .9rem
```

#### 16. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L122-L123` → after: `L81-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L81-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L81-L87) · [Before (L122-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L122-L123)

```diff
- .TouchControlsCard.Covered {
-   visibility: hidden
+ .MatchBoardOverlay .MatchBoard .MatchBoardHeader h2 {
+   align-items: center;
+   display: flex;
+   font-size: 1.3rem;
+   gap: .5em;
+   margin: 0;
+   white-space: nowrap
```

#### 17. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L126-L127` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L90-L91) · [Before (L126-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L126-L127)

```diff
- .TouchControlsCard .TouchCardTile {
-   align-items: center;
+ .MatchBoardOverlay .MatchBoard .MatchBoardHeader .MatchBoardMeta {
+   color: #d2d2d2;
```

#### 18. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L129-L131` → after: `L93-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L93-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L93-L96) · [Before (L129-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L129-L131)

```diff
-   flex-direction: column;
-   gap: .5rem;
-   width: 6.5rem
+   font-size: 1rem;
+   gap: 1rem;
+   margin-left: auto;
+   white-space: nowrap
```

#### 19. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L134-L138` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L99-L100) · [Before (L134-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L134-L138)

```diff
- .TouchControlsCard .TouchCardPicture {
-   background-color: rgba(57, 73, 128, .4);
-   height: 5.5rem;
-   position: relative;
-   width: 5.5rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardHeader .MatchBoardClose {
+   flex: none
```

#### 20. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L141-L148` → after: `L103-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L103-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L103-L109) · [Before (L141-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L141-L148)

```diff
- .TouchControlsCard .TouchCardPicture .TouchCardMark {
-   border: 3px solid #d2d2d2;
-   height: 2.4rem;
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   width: 2.4rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumns {
+   display: grid;
+   grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
+   min-height: 0;
+   overflow-y: auto;
+   scrollbar-color: #3c4b68 #1d2540;
+   scrollbar-width: thin
```

#### 21. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L151-L154` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L112-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L112-L114) · [Before (L151-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L151-L154)

```diff
- .TouchControlsCard .TouchCardPicture .TouchHand {
-   left: 45%;
-   top: 45%;
-   width: 2.8rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 22. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L157-L160` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L117-L118) · [Before (L157-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L157-L160)

```diff
- .TouchControlsCard .TouchCardPicture.Stick .TouchCardMark {
-   border-radius: 50%;
-   height: 4rem;
-   width: 4rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar-track {
+   background-color: #1d2540
```

#### 23. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L163-L167` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L121-L123) · [Before (L163-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L163-L167)

```diff
- .TouchControlsCard .TouchCardPicture.Swipe .TouchCardMark {
-   border-style: dashed;
-   border-width: 2px;
-   height: 0;
-   width: 4.4rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 24. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L170-L171` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L126-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L126-L127) · [Before (L170-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L170-L171)

```diff
- .TouchControlsCard .TouchCardPicture.Hold .TouchCardMark {
-   border-color: #ffd572
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumn+.MatchBoardColumn {
+   border-left: 1px solid #101010
```

#### 25. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L174-L175` → after: `L130-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L130-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L130-L133) · [Before (L174-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L174-L175)

```diff
- .TouchControlsCard .TouchCardPicture.Jump .TouchCardMark {
-   background-color: #1d2540
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable {
+   border-collapse: collapse;
+   table-layout: fixed;
+   width: 100%
```

#### 26. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L178-L183` → after: `L136-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L136-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L136-L140) · [Before (L178-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L178-L183)

```diff
- .TouchControlsCard .TouchCardPicture.Jump .TouchCardMark:after {
-   content: "⇧";
-   font-size: 1.6rem;
-   inset: 0;
-   line-height: 2.1rem;
-   position: absolute
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable td,
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable th {
+   padding: .3em .6em;
+   text-align: right;
+   white-space: nowrap
```

#### 27. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L186-L190` → after: `L143-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L143-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L143-L146) · [Before (L186-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L186-L190)

```diff
- .TouchControlsCoach {
-   inset: 0;
-   pointer-events: none;
-   position: fixed;
-   z-index: 7
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable td:first-child,
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable th:first-child {
+   text-align: left;
+   width: auto
```

#### 28. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L193-L194` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L149-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L149-L151) · [Before (L193-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L193-L194)

```diff
- .TouchControlsCoach.Covered {
-   visibility: hidden
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable td:not(:first-child),
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable th:not(:first-child) {
+   width: 2.6em
```

#### 29. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L197-L201` → after: `L154-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L154-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L154-L156) · [Before (L197-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L197-L201)

```diff
- .TouchControlsCoach .TouchCoachTarget {
-   height: 7rem;
-   position: absolute;
-   transform: translate(-50%, -50%);
-   width: 7rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable td:last-child,
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable th:last-child {
+   width: 3.6em
```

#### 30. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L204-L208` → after: `L159-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L159-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L159-L162) · [Before (L204-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L204-L208)

```diff
- .TouchControlsCoach .TouchCoachRipple {
-   animation: TouchCoachRipple 1.4s ease-out infinite;
-   border: 4px solid #ffce5b;
-   inset: 0;
-   position: absolute
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable thead th {
+   background: #222c4d;
+   color: #d2d2d2;
+   font-size: .8em
```

#### 31. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L211-L214` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L165-L166) · [Before (L211-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L211-L214)

```diff
- .TouchControlsCoach .TouchHand {
-   left: 40%;
-   top: 40%;
-   width: 4.5rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable thead th abbr {
+   text-decoration: none
```

#### 32. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L217-L218` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L169-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L169-L170) · [Before (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L217-L218)

```diff
- .TouchControlsCoach .TouchCoachLabel {
-   background-color: rgba(40, 51, 90, .85);
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable thead th .MatchBoardTeam {
+   align-items: center;
```

#### 33. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L220-L229` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L172-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L172-L175) · [Before (L220-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L220-L229)

```diff
-   font-size: 1.6rem;
-   font-weight: 700;
-   left: 50%;
-   max-width: calc(100vw - 12rem);
-   padding: .6rem 1.2rem;
-   position: absolute;
-   text-align: center;
-   top: 18%;
-   transform: translateX(-50%);
-   width: max-content
+   display: flex;
+   font-size: 1.25em;
+   gap: .5em;
+   justify-content: space-between
```

#### 34. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L232-L234` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L178-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L178-L179) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L232-L234)

```diff
- .TouchControlsCoach .TouchCoachLabel .TouchCoachCount {
-   color: #ffd572;
-   margin-right: .7rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable thead th .MatchBoardTeam b {
+   font-size: 1.3em
```

#### 35. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L237-L239` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L182-L183) · [Before (L237-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L237-L239)

```diff
- .TouchControlsCoach.Step-move .TouchCoachTarget {
-   height: 4.5rem;
-   width: 4.5rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable thead th .MatchBoardTeam .MatchBoardYou {
+   color: #d2d2d2
```

#### 36. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L242-L245` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L186-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L186-L187) · [Before (L242-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L242-L245)

```diff
- .TouchControlsCoach.Step-move .TouchCoachTarget .TouchHand {
-   animation: TouchCoachPointLeft 1.2s ease-in-out infinite;
-   left: 0;
-   top: 0
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable.Team thead th {
+   background: color-mix(in srgb, var(--team) 55%, #171d33)
```

#### 37. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L248-L250` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L190-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L190-L191) · [Before (L248-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L248-L250)

```diff
- .TouchControlsCoach.Step-look .TouchCoachTarget {
-   left: 68%;
-   top: 45%
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable tbody tr:nth-of-type(2n) {
+   background: rgba(57, 73, 128, .4)
```

#### 38. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L253-L255` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L194-L195) · [Before (L253-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L253-L255)

```diff
- .TouchControlsCoach.Step-look .TouchCoachTarget .TouchCoachRipple {
-   left: -3.5rem;
-   width: 14rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable tbody tr.Dead .MatchBoardName {
+   color: #949494
```

#### 39. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L258-L259` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L198-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L198-L199) · [Before (L258-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L258-L259)

```diff
- .TouchControlsCoach.Step-look .TouchCoachTarget .TouchHand {
-   animation: TouchCoachSwipe 1.8s ease-in-out infinite
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable tbody tr.Dead .MatchBoardName .ProfilePicture {
+   filter: grayscale(1) brightness(.6)
```

#### 40. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L262-L264` → after: `L202-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L202-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L202-L204) · [Before (L262-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L262-L264)

```diff
- .TouchControlsCoach.Step-break .TouchCoachTarget {
-   left: 58%;
-   top: 46%
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable tbody tr.Mine {
+   background: rgba(255, 185, 20, .15);
+   box-shadow: inset .3rem 0 0 #ffb914
```

#### 41. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L267-L268` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L207-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L207-L208) · [Before (L267-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L267-L268)

```diff
- .TouchControlsCoach.Step-break .TouchCoachTarget .TouchHand {
-   animation: TouchCoachHold 1.6s ease-in-out infinite
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable tbody tr.Mine .MatchBoardNameText {
+   color: #ffce5b
```

#### 42. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L271-L272` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L211-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L211-L212) · [Before (L271-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L271-L272)

```diff
- .TouchControlsCoach.Step-done .TouchCoachLabel .TouchCoachCount {
-   color: #1dd06d
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable td {
+   font-weight: 700
```

#### 43. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L275-L284` → after: `L215-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L215-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L215-L219) · [Before (L275-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L275-L284)

```diff
- @keyframes TouchCoachRipple {
-   0% {
-     opacity: 1;
-     transform: scale(.6)
-   }
- 
-   to {
-     opacity: 0;
-     transform: scale(1.3)
-   }
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable .MatchBoardName {
+   align-items: center;
+   display: flex;
+   gap: .5em;
+   min-width: 0
```

#### 44. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L287-L296` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L222-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L222-L223) · [Before (L287-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L287-L296)

```diff
- @keyframes TouchCoachPointLeft {
- 
-   0%,
-   to {
-     transform: rotate(-90deg) translateY(0)
-   }
- 
-   50% {
-     transform: rotate(-90deg) translateY(-.8rem)
-   }
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable .MatchBoardName .ProfilePicture {
+   flex: none
```

#### 45. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L299-L308` → after: `L226-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L226-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L226-L229) · [Before (L299-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L299-L308)

```diff
- @keyframes TouchCoachSwipe {
- 
-   0%,
-   to {
-     transform: translateX(-4rem)
-   }
- 
-   50% {
-     transform: translateX(4rem)
-   }
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable .MatchBoardName .MatchBoardNameText {
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 46. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L311-L316` → after: `L232-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L232-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L232-L236) · [Before (L311-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L311-L316)

```diff
- @keyframes TouchCoachHold {
- 
-   0%,
-   to {
-     transform: scale(1)
-   }
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable .MatchBoardName .MatchBoardNote {
+   color: #d2d2d2;
+   flex: none;
+   font-size: .75em
+ }
```

#### 47. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L318-L321` → after: `L238-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L238-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L238-L245) · [Before (L318-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L318-L321)

```diff
-   30%,
-   80% {
-     transform: scale(.85)
-   }
+ .MatchBoardOverlay .MatchBoard .MatchBoardFooter {
+   border-top: 1px solid #101010;
+   color: #adadad;
+   display: flex;
+   font-size: .85rem;
+   gap: 1rem;
+   justify-content: space-between;
+   padding: .4rem .9rem
```

#### 48. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L324-L331` → after: `L248-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L248-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L248-L251) · [Before (L324-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L324-L331)

```diff
- .StarterGoalsCard {
-   background-color: rgba(40, 51, 90, .85);
-   color: #fff;
-   font-size: 1rem;
-   max-height: 100%;
-   max-width: calc(100vw - 2rem);
-   overflow: hidden;
-   padding: .5rem .7rem;
+ .LobbyStatusContainer {
+   display: flex;
+   justify-content: center;
+   left: 0;
```

#### 49. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L333` → after: `L253-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L253-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L253-L256) · [Before (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L333)

```diff
-   width: 16rem
+   position: absolute;
+   right: 0;
+   top: .6rem;
+   z-index: 6
```

#### 50. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L336-L337` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L259-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L259-L261) · [Before (L336-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L336-L337)

```diff
- .StarterGoalsCard .StarterGoalsHeader {
-   color: #ffd572;
+ .LobbyStatusContainer .LobbyStatus {
+   align-items: center;
+   color: #fff;
```

#### 51. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L339-L342` → after: `L263-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L263-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L263-L266) · [Before (L339-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L339-L342)

```diff
-   font-size: .9rem;
-   font-weight: 700;
-   justify-content: space-between;
-   text-transform: uppercase
+   flex-direction: column;
+   font-weight: 800;
+   gap: .35rem;
+   max-width: 60vw
```

#### 52. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L345` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L269-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L269-L270) · [Before (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L345)

```diff
- .StarterGoalsCard .StarterGoalsStep {
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown,
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow {
```

#### 53. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L347-L349` → after: `L272-L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L272-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L272-L275) · [Before (L347-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L347-L349)

```diff
-   animation: StarterGoalsNew .8s ease-out 1;
-   display: flex;
-   font-weight: 700;
+   display: flex
+ }
+ 
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown {
```

#### 54. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L351` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L277) · [Before (L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L351)

```diff
-   margin-top: .35rem
+   padding: .2rem 1rem
```

#### 55. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L354-L357` → after: `L280-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L280-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L280-L285) · [Before (L354-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L354-L357)

```diff
- .StarterGoalsCard .StarterGoalsIcon {
-   flex: none;
-   height: 2.2rem;
-   width: 2.2rem
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownLead {
+   align-items: center;
+   display: flex;
+   font-size: max(1.1rem, 12px);
+   gap: .4rem;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
```

#### 56. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L360-L364` → after: `L288-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L288-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L288-L290) · [Before (L360-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L360-L364)

```diff
- .StarterGoalsCard .StarterGoalsHint {
-   color: #f6f6f6;
-   font-size: .85rem;
-   font-weight: 400;
-   margin-top: .1rem
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownLead .svg-inline--fa,
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownLead.svg-inline--fa {
+   paint-order: stroke fill
```

#### 57. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L367-L368` → after: `L293-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L293-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L293-L298) · [Before (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L367-L368)

```diff
- .StarterGoalsCard.AllDone .StarterGoalsHeader {
-   color: #1dd06d
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownLead .svg-inline--fa path:only-of-type,
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownLead.svg-inline--fa path:only-of-type {
+   stroke: #171d33;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 58. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L371-L374` → after: `L301-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L301-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L301-L303) · [Before (L371-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L371-L374)

```diff
- @keyframes StarterGoalsNew {
-   30% {
-     transform: scale(1.06)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownLead:after {
+   color: #d2d2d2;
+   content: "·"
```

#### 59. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L377-L380` → after: `L306-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L306-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L306-L311) · [Before (L377-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L377-L380)

```diff
- @keyframes HelperSlideKeyFrame {
-   0% {
-     transform: translateY(calc(-100% - 30px))
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownLabel {
+   color: #d2d2d2;
+   font-size: max(.85rem, 10px);
+   letter-spacing: .08em;
+   text-transform: uppercase
+ }
```

#### 60. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L382-L384` → after: `L313-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L313-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L313-L318) · [Before (L382-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L382-L384)

```diff
-   33% {
-     transform: translateY(0)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownTime {
+   font-feature-settings: "tnum";
+   font-size: max(1.8rem, 18px);
+   font-variant-numeric: tabular-nums;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
+ }
```

#### 61. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L386-L388` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L320-L322) · [Before (L386-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L386-L388)

```diff
-   to {
-     transform: translateY(0)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownTime .svg-inline--fa,
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownTime.svg-inline--fa {
+   paint-order: stroke fill
```

#### 62. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L391-L394` → after: `L325-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L325-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L325-L331) · [Before (L391-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L391-L394)

```diff
- @keyframes HelperSlideKeyFrameReverse {
-   0% {
-     transform: translateY(0)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownTime .svg-inline--fa path:only-of-type,
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownTime.svg-inline--fa path:only-of-type {
+   stroke: #171d33;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
+ }
```

#### 63. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L396-L398` → after: `L333-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L333-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L333-L335) · [Before (L396-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L396-L398)

```diff
-   66% {
-     transform: translateY(0)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownTime.Soon {
+   color: #1dd06d
+ }
```

#### 64. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L400-L402` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L337-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L337-L340) · [Before (L400-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L400-L402)

```diff
-   to {
-     transform: translateY(calc(-100% - 30px))
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow {
+   font-size: max(1rem, 11px);
+   gap: .8rem;
+   padding: .3rem .5rem
```

#### 65. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L405-L408` → after: `L343-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L343-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L343-L348) · [Before (L405-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L405-L408)

```diff
- @keyframes ExpandNotification {
-   0% {
-     transform: scaleX(.05)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyTeamHint {
+   color: #d2d2d2;
+   font-weight: 700;
+   min-width: 0;
+   text-align: center
+ }
```

#### 66. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L410-L412` → after: `L350-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L350-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L350-L359) · [Before (L410-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L410-L412)

```diff
-   33% {
-     transform: scaleX(.05)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad {
+   align-items: center;
+   border: 2px solid transparent;
+   color: var(--team);
+   display: flex;
+   flex-shrink: 0;
+   gap: .4rem;
+   padding: .15rem .5rem;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
+ }
```

#### 67. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L414-L416` → after: `L361-L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L361-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L361-L363) · [Before (L414-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L414-L416)

```diff
-   66% {
-     transform: scaleX(1)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad .svg-inline--fa,
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad.svg-inline--fa {
+   paint-order: stroke fill
```

#### 68. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L419-L422` → after: `L366-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L366-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L366-L372) · [Before (L419-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L419-L422)

```diff
- @keyframes CloseNotification {
-   0% {
-     transform: scaleX(1)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad .svg-inline--fa path:only-of-type,
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad.svg-inline--fa path:only-of-type {
+   stroke: #171d33;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
+ }
```

#### 69. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L424-L426` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L374-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L374-L377) · [Before (L424-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L424-L426)

```diff
-   33% {
-     transform: scaleX(1)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad.Mine {
+   background: #394980;
+   border-color: var(--team)
+ }
```

#### 70. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L428-L430` → after: `L379-L382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L379-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L379-L382) · [Before (L428-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L428-L430)

```diff
-   66% {
-     transform: scaleX(1)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad .LobbyPadCount {
+   font-feature-settings: "tnum";
+   color: #fff;
+   font-variant-numeric: tabular-nums
```

#### 71. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L433-L464` → after: `L385-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L385-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L385-L386) · [Before (L433-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L433-L464)

```diff
- @keyframes textAppear {
-   0% {
-     opacity: 0
-   }
- 
-   66% {
-     opacity: 0
-   }
- 
-   to {
-     opacity: 1
-   }
- }
- 
- @keyframes textDisappear {
-   0% {
- ... (16 more removed lines; see GitHub link above)
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad.Full .LobbyPadCount {
+   color: #f39898
```

#### 72. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L467` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L389-L390) · [Before (L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L467)

```diff
- .TopRightHelperBox {
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPlayers {
+   font-feature-settings: "tnum";
```

#### 73. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L470-L481` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L393-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L393-L395) · [Before (L470-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L470-L481)

```diff
-   flex-direction: row;
-   font-weight: 600;
-   justify-content: flex-end;
-   overflow: hidden;
-   z-index: 2
- }
- 
- .LeftSide {
-   height: 100%;
-   position: relative;
-   text-align: center;
-   width: 27%
+   font-variant-numeric: tabular-nums;
+   gap: .5rem;
+   padding: 0 .4rem
```

#### 74. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L484` → after: `L398-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L398-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L398-L402) · [Before (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L484)

```diff
- .HelperIcon {
+ .ShopHyperOffer {
+   align-items: center;
+   background-image: linear-gradient(100deg, #312998, #463bd9 45%, #2e80ee);
+   border-width: 2px;
+   box-sizing: border-box;
```

#### 75. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L486-L499` → after: `L404-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L404-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L404-L411) · [Before (L486-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L486-L499)

```diff
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translateY(-50%) translateX(-50%)
- }
- 
- .RightSide {
-   background-color: rgba(40, 51, 90, .85);
-   height: 100%;
-   overflow: hidden;
-   position: relative;
-   text-overflow: clip;
-   transform-origin: left center;
-   width: 73%
+   cursor: pointer;
+   display: flex;
+   font-size: 1rem;
+   gap: 1em;
+   grid-column: 1/-1;
+   min-height: 44px;
+   padding: .9em 1em;
+   transition: transform .1s
```

#### 76. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L502-L509` → after: `L414-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L414-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L414-L417) · [Before (L502-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L502-L509)

```diff
- .HelperText {
-   color: #fff;
-   padding: 10px;
-   position: absolute;
-   text-align: center;
-   top: 50%;
-   transform: translateY(-50%);
-   width: calc(100% - 20px)
+ @media(hover:hover) {
+   .ShopHyperOffer:hover {
+     transform: scale(1.01)
+   }
```

#### 77. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L512-L513` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L420-L421) · [Before (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L512-L513)

```diff
- html {
-   --touch-hotbar-right-reserve: calc(var(--hud-inset-right) + var(--root-font-size)*1.5*12.75 + var(--root-font-size)*1.5*0.25 + 4px)
+ .ShopHyperOffer.pad-focused {
+   transform: scale(1.01)
```

#### 78. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L516-L518` → after: `L424-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L424-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L424-L426) · [Before (L516-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L516-L518)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   html {
-     --touch-hotbar-right-reserve: calc(var(--hud-inset-right) + var(--root-font-size)*1.5*12.75 + var(--root-font-size)*1.5*1.5)
+ @media(hover:none) {
+   .ShopHyperOffer:active {
+     transform: scale(1.01)
```

#### 79. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L522-L525` → after: `L430-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L430-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L430-L434) · [Before (L522-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L522-L525)

```diff
- @property --touch-hotbar-ends-spare {
-   syntax: "<length>";
-   inherits: false;
-   initial-value: 0
+ .ShopHyperOffer .ShopHyperOfferLogo {
+   filter: brightness(0) invert(1);
+   flex-shrink: 0;
+   height: 2.6em;
+   width: 2.6em
```

#### 80. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L528-L531` → after: `L437-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L437-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L437-L442) · [Before (L528-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L528-L531)

```diff
- @property --touch-hotbar-row-reach {
-   syntax: "<length>";
-   inherits: false;
-   initial-value: 0
+ .ShopHyperOffer .ShopHyperOfferTitle {
+   flex-grow: 1;
+   font-size: 1.4em;
+   font-weight: 800;
+   min-width: 0;
+   text-align: start
```

#### 81. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L534-L535` → after: `L445-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L445-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L445-L452) · [Before (L534-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L534-L535)

```diff
- html.TouchHotbar {
-   --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (var(--held-view-width, 100vw) - calc(var(--hu … [truncated]
+ .ShopHyperOffer .ShopHyperOfferButton {
+   background-color: #f6f6f6;
+   color: #312998;
+   flex-shrink: 0;
+   font-size: 1.1em;
+   font-weight: 800;
+   padding: .5em 1em;
+   white-space: nowrap
```

#### 82. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L538-L541` → after: `L455-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L455-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L455-L460) · [Before (L538-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L538-L541)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(calc(var(--held-view-width, 100vw) … [truncated]
-   }
+ .ShopHyperOffer.Compact {
+   border-width: 1px;
+   font-size: .85em;
+   gap: .4em;
+   min-height: 0;
+   padding: .2em .6em .2em .4em
```

#### 83. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L544-L545` → after: `L463-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L463-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L463-L465) · [Before (L544-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L544-L545)

```diff
- html.TouchHotbarKeysAbove {
-   --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (var(--held-view-width, 100vw) - calc(var(--hud-inset-left) + var(--hud-inset … [truncated]
+ .ShopHyperOffer.Compact .ShopHyperOfferLogo {
+   height: 1.3em;
+   width: 1.3em
```

#### 84. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L548-L559` → after: `L468-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L468-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L468-L472) · [Before (L548-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L548-L559)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbarKeysAbove {
-     --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var( … [truncated]
-   }
- 
-   html.TouchHotbar {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var(--hud-inset-right)) - 1.5rem) - calc(1.8 … [truncated]
-   }
- 
-   html.TouchHotbarKeysAbove {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var(--hud-inset-right)) - 1.5rem) - calc(1.8 * var(--root-font-size)) - (0p … [truncated]
-   }
+ .ShopHyperOffer.Compact .ShopHyperOfferTitle {
+   font-size: 1em;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 85. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L562-L564` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L475-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L475-L481) · [Before (L562-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L562-L564)

```diff
- html.TouchHotbar {
-   --hotbar-ends-width: calc(clamp(40px, 5.5rem, 52px)*2 + 20px);
-   --touch-hotbar-default-width: calc(10 * min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (var(--held-view-width, 100vw) - calc(calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) + var(--touch-hotbar-right-reserve)) - calc(1.8 * var(--roo … [truncated]
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup {
+   display: flex;
+   gap: .5rem;
+   max-height: 75vh;
+   max-width: 55rem;
+   min-width: 40rem;
+   text-align: left
```

#### 86. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L567-L570` → after: `L484-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L484-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L484-L488) · [Before (L567-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L567-L570)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-hotbar-default-width: calc(10*min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var(--hud-inset-right)) - 1.5rem) - calc(1.8 * var(--root-font-size)) - (var(--hotbar-ends-width))) / 10)), mi … [truncated]
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupBody {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   overflow-y: auto
```

#### 87. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L573-L574` → after: `L491-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L491-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L491-L495) · [Before (L573-L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L573-L574)

```diff
- html.TouchHotbar.TouchHotbarKeysAbove {
-   --hotbar-ends-width: 0px
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle {
+   color: #d2d2d2;
+   font-size: 1rem;
+   font-weight: 700;
+   margin: 1rem 0 0
```

#### 88. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L577-L578` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L498-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L498-L499) · [Before (L577-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L577-L578)

```diff
- html.TouchHotbar body {
-   --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (var(--held-view-width, 100vw) - calc(var(--hud-inset-left) + var(--hud-inset-rig … [truncated]
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle.Hidden {
+   display: none
```

#### 89. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L581-L584` → after: `L502-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L502-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L502-L508) · [Before (L581-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L581-L584)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar body {
-     --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var(--hu … [truncated]
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSchematicListContainer {
+   --boxEdgeColour: #2e3a66;
+   border-width: 2px;
+   box-sizing: border-box;
+   overflow-y: auto;
+   padding: .5rem;
+   width: 100%
```

#### 90. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L587-L590` → after: `L511-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L511-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L511-L520) · [Before (L587-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L587-L590)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar body {
-     --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var(--hu … [truncated]
-   }
+ .SchematicImageContainer {
+   align-items: center;
+   display: flex;
+   font-size: 2rem;
+   height: 100%;
+   justify-content: center;
+   left: 0;
+   top: 0;
+   width: 100%;
+   z-index: 1
```

#### 91. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L593-L595` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L523-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L523-L524) · [Before (L593-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L593-L595)

```diff
- html.TouchHotbar body {
-   --touch-hotbar-drawn-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (var(--held-view-width, 100vw) - calc(var(--hud-inset-left) + var(--hud-ins … [truncated]
-   --touch-hotbar-bars-reach: calc(var(--touch-hotbar-slots-top) + 4.9rem + 2px)
+ .SchematicImageContainer .LogoLoaderOuter {
+   border-color: #a4a4a4 #f6f6f6 #f6f6f6
```

#### 92. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L598-L601` → after: `L527-L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L527-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L527-L535) · [Before (L598-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L598-L601)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbarKeysAbove body {
-     --touch-hotbar-keys-above-reach: calc(var(--touch-hotbar-slots-top) + 166px + clamp(40px, 5.5rem, 52px)*2)
-   }
+ .SchematicImageContainer .SchematicImage {
+   background-position: 50%;
+   background-repeat: no-repeat;
+   background-size: cover;
+   height: 100%;
+   left: 0;
+   position: absolute;
+   top: 0;
+   width: 100%
```

#### 93. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L604-L606` → after: `L538-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L538-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L538-L543) · [Before (L604-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L604-L606)

```diff
- html.TouchHotbarKeysAbove.TouchHotbarHasBag body,
- html.TouchHotbarKeysAbove.TouchHotbarHasShop body {
-   --touch-hotbar-open-keys-reach: min(calc(var(--touch-hotbar-slots-top) + 10px + 1.9rem + clamp(40px, 5.5rem, 52px)*2), max(var(--touch-hotbar-bars-reach, 0px), var(--touch-hotbar-moved-keys-reach, 100vh)))
+ .SchematicImageContainer .SchematicImage.SchematicImageFadeIn {
+   animation-duration: .3s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   isolation: isolate
```

#### 94. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L609-L614` → after: `L546-L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L546-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L546-L548) · [Before (L609-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L609-L614)

```diff
- @media(orientation:portrait)and (max-width:600px) {
- 
-   html.TouchHotbarKeysAbove.TouchHotbarHasBag body,
-   html.TouchHotbarKeysAbove.TouchHotbarHasShop body {
-     --touch-hotbar-open-keys-reach: calc(var(--touch-hotbar-slots-top) + 4.9rem + 12px + clamp(40px, 5.5rem, 52px)*2)
-   }
+ .SchematicImageContainer .SchematicImageError {
+   color: #d2d2d2;
+   opacity: .4
```

#### 95. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L617-L618` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L551-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L551-L552) · [Before (L617-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L617-L618)

```diff
- :root {
-   --touch-hotbar-ends-spare: calc(min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (var(--held-view-width, 100vw) - calc(calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) + var(--touch-hotbar-right-reserve)) - calc(1.8 * var(--root-font-s … [truncated]
+ .MapVoteStrip .MapVoteCards[hidden] {
+   display: none
```

#### 96. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L621-L624` → after: `L555-L562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L555-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L555-L562) · [Before (L621-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L621-L624)

```diff
- @media(orientation:portrait) {
-   :root {
-     --touch-hotbar-ends-spare: calc(min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var(--hud-inset-right)) - 1.5rem) - calc(1.8 * var(--root-font-size)) - (calc(2 * calc(clamp(40px, 5.5rem, 52px) + 1 … [truncated]
-   }
+ .MapVoteStrip .MapAddPrice {
+   font-feature-settings: "tnum";
+   align-items: center;
+   display: inline-flex;
+   flex-shrink: 0;
+   font-variant-numeric: tabular-nums;
+   font-weight: 800;
+   gap: .25em
```

#### 97. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L627-L630` → after: `L565-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L565-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L565-L567) · [Before (L627-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L627-L630)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   :root {
-     --touch-hotbar-ends-spare: -1px
-   }
+ .MapVoteStrip .MapAddPrice .PremiumCurrencyIcon {
+   height: 1.1em;
+   width: 1.1em
```

#### 98. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L633-L637` → after: `L570-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L570-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L570-L588) · [Before (L633-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L633-L637)

```diff
- html.TouchHotbar .BottomMiddleElements {
-   --hotbar-slot: min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (var(--held-view-width, 100vw) - calc(var(--hud-inset-left) + var(--hud-inset-right) + 2 * max(calc(calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--hud-inset-left … [truncated]
-   --hotbar-slots-width: calc(var(--hotbar-slot)*10 + 1.8rem);
-   --hotbar-row-shift: calc(clamp(min(calc((var(--hotbar-slots-width) + var(--hotbar-ends-width)) / 2), calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var(--hud-inset-right)) / 2), min(max(calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var(--hud-inset-r … [truncated]
-   left: calc(-.75rem + var(--hotbar-row-shift) + var(--hotbar-ends-offset, 0px) + var(--hud-hotbar-dx, 0)*var(--hud-viewport-width));
+ .MapVoteStrip .MapVoteHeader .MapAddHeaderButton {
+   align-items: center;
+   background: none;
+   background: rgba(57, 73, 128, .4);
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   color: #fff;
+   cursor: pointer;
+   display: flex;
+   flex-shrink: 0;
+   font: inherit;
+   font-size: .9em;
+   font-weight: 700;
+   gap: .35em;
+   letter-spacing: inherit;
+ ... (3 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L639-L646` → after: `L590-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L590-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L590-L593) · [Before (L639-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L639-L646)

```diff
-   top: calc(var(--hud-hotbar-dy, 0)*var(--hud-viewport-height))
- }
- 
- @media(orientation:portrait) {
-   html.TouchHotbar .BottomMiddleElements {
-     --hotbar-slot: min(max(min(24px, min(calc(var(--root-font-size)*5.5), calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem - var(--root-font-size)*1.8 - var(--hotbar-ends-width))/10)), min(calc(var(--root-font-size)*5.5), calc(var(--hel … [truncated]
-     --hotbar-row-shift: 0px
-   }
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit;
+   white-space: nowrap
```

#### 100. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L649-L651` → after: `L596-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L596-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L596-L600) · [Before (L649-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L649-L651)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar .BottomMiddleElements {
-     --hotbar-slot: min(max(min(24px, min(calc(var(--root-font-size)*5.5), calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem - var(--root-font-size)*1.8 - var(--hotbar-ends-width, 0px))/10)), min(calc(var(--root-font-size)*5.5), calc(var( … [truncated]
+ @media(pointer:coarse) {
+   .MapVoteStrip .MapVoteHeader .MapAddHeaderButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
```

#### 101. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L655-L656` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L604-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L604-L606) · [Before (L655-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L655-L656)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove) .BottomMiddleElements {
-   min-height: calc(clamp(40px, 5.5rem, 52px) + max(0px, 12px - var(--hud-inset-bottom)))
+ .MapVoteStrip .MapVoteHeader .MapAddHeaderButton:disabled {
+   cursor: default;
+   opacity: .7
```

#### 102. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L659-L662` → after: `L609-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L609-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L609-L611) · [Before (L659-L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L659-L662)

```diff
- @media(min-width:601px), (orientation:landscape) {
-   html.TouchHotbar.TouchHotbarKeysAbove .BottomMiddleElements {
-     --hotbar-keys-reach: calc(clamp(40px, 5.5rem, 52px) + 8px);
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*2 + 10px)
+ @media(hover:hover) {
+   .MapVoteStrip .MapVoteHeader .MapAddHeaderButton:hover {
+     background: #171d33
```

#### 103. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L665-L667` → after: `L615-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L615-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L615-L617) · [Before (L665-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L665-L667)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove .BottomMiddleElements>.BottomScreenMessage {
-     margin-bottom: calc(clamp(40px, 5.5rem, 52px)*2 + 6px)
-   }
+ .MapVoteStrip .MapVoteHeader .MapAddHeaderButton.pad-focused {
+   background: #171d33
+ }
```

#### 104. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L669-L671` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L619-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L619-L621) · [Before (L669-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L669-L671)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen),
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop):not(.HudMove-bag) .BottomMiddleElements.TouchInventoryOpen:not(.KeysAboveUp):not(:has(.ShieldBar)) {
-     --hotbar-keys-reach: calc(var(--touch-keys-above-shift, 0px) + clamp(40px, 5.5rem, 52px) + 8px)
+ @media(hover:none) {
+   .MapVoteStrip .MapVoteHeader .MapAddHeaderButton:active {
+     background: #171d33
```

#### 105. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L674-L676` → after: `L625-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L625-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L625-L627) · [Before (L674-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L674-L676)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys,
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop):not(.HudMove-bag) .BottomMiddleElements.TouchInventoryOpen:not(.KeysAboveUp):not(:has(.ShieldBar)) .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys {
-     left: var(--touch-keys-above-shift, 0)
+ @container mapVoteStrip (max-width: 33em) {
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer):has(.MapAddHeaderButton) .ShopHyperOffer {
+     grid-area: 2/1
```

#### 106. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L679-L680` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L630-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L630-L631) · [Before (L679-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L679-L680)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 10px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) + .5rem)
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer):has(.MapAddHeaderButton) .MapVoteHide {
+     justify-self: end
```

#### 107. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L683-L684` → after: `L634-L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L634-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L634-L635) · [Before (L683-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L683-L684)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen)>.BottomScreenMessage {
-     margin-bottom: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 14px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)))
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer):has(.MapAddHeaderButton) .MapVoteHide:before {
+     bottom: 0
```

#### 108. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L687-L689` → after: `L638-L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L638-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L638-L641) · [Before (L687-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L687-L689)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen) .HotBarContainer.Touch .TouchInventoryKeys,
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen) .HotBarContainer.Touch .TouchInventoryKeys.NoAuraBar {
-     bottom: calc(100% + var(--touch-keys-above-rise, 0px))
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer):has(.MapAddHeaderButton) .MapAddHeaderButton {
+     grid-area: 2/2;
+     justify-self: end;
+     margin: 0 0 .4em .4em
```

#### 109. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L693-L694` → after: `L645-L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L645-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L645-L660) · [Before (L693-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L693-L694)

```diff
- .BottomMiddleElements.TouchInventoryOpen {
-   z-index: 16
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardAdded {
+   align-items: center;
+   background: #3fd2f2;
+   bottom: .4em;
+   color: #171d33;
+   display: flex;
+   font-size: .75em;
+   font-weight: 900;
+   gap: .25em;
+   max-width: calc(100% - .8em);
+   overflow: hidden;
+   padding: .05em .4em;
+   position: absolute;
+   right: .4em;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 110. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L697-L700` → after: `L663-L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L663-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L663-L666) · [Before (L697-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L697-L700)

```diff
- .BottomMiddleElements.TouchInventoryOpen .HotBarRow>:not(.HotBarContainer),
- .BottomMiddleElements.TouchInventoryOpen .SelectedItemName,
- .BottomMiddleElements.TouchInventoryOpen>:not(.HotBarRow, .BottomScreenStatBarList, .AuraBarWrapper) {
-   visibility: hidden
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardAdded .MapVoteCardAddedText {
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis
```

#### 111. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L703-L706` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L669-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L669-L670) · [Before (L703-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L703-L706)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .BottomMiddleElements.TouchInventoryOpen>.BottomScreenStatBarList {
-     visibility: hidden
-   }
+ .MapVoteStrip .MapAddPicker .MapAddPickerHeader {
+   background: transparent
```

#### 112. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L709-L710` → after: `L673-L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L673-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L673-L681) · [Before (L709-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L709-L710)

```diff
- .HotBarContainer.Touch.PopupOpen .TouchInventoryKeys {
-   visibility: hidden
+ .MapVoteStrip .MapAddPicker .MapAddPickerMaps {
+   grid-gap: .4em;
+   display: grid;
+   gap: .4em;
+   grid-template-columns: repeat(auto-fill, minmax(8.5em, 1fr));
+   max-height: min(18em, 60cqh);
+   overflow-y: auto;
+   overscroll-behavior: contain;
+   padding: 0 .5em .5em
```

#### 113. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L713-L714` → after: `L684-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L684-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L684-L691) · [Before (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L713-L714)

```diff
- .HotBarContainer.Touch {
-   margin-bottom: max(0px, 12px - var(--hud-inset-bottom))
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap {
+   box-sizing: content-box;
+   cursor: pointer;
+   display: flex;
+   flex-direction: column;
+   min-width: 0;
+   overflow: hidden;
+   text-align: left
```

#### 114. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L717-L720` → after: `L694-L698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L694-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L694-L698) · [Before (L717-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L717-L720)

```diff
- .HotBarContainer.Touch .HotBar {
-   align-items: center;
-   height: auto;
-   width: auto
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap .MapAddPickerMapImage {
+   aspect-ratio: 2/1;
+   background: #171d33;
+   display: block;
+   overflow: hidden
```

#### 115. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L723-L728` → after: `L701-L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L701-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L701-L705) · [Before (L723-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L723-L728)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem {
-   --item-amount-room: calc(var(--hotbar-slot, 5.5rem) - 0.5rem);
-   height: calc(var(--hotbar-slot, 5.5rem) - .5rem);
-   transform-origin: 50% 100%;
-   transition: transform .12s;
-   width: calc(var(--hotbar-slot, 5.5rem) - .5rem)
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap .MapAddPickerMapImage img {
+   display: block;
+   height: 100%;
+   object-fit: cover;
+   width: 100%
```

#### 116. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L731-L734` → after: `L708-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L708-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L708-L714) · [Before (L731-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L731-L734)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected {
-   contain: size layout style;
-   transform: scale(1.1);
-   z-index: 1
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap .MapAddPickerMapName {
+   font-size: .9em;
+   font-weight: 800;
+   overflow: hidden;
+   padding: .25em .45em;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 117. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L737-L742` → after: `L717-L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L717-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L717-L721) · [Before (L737-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L737-L742)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:before {
-   background: linear-gradient(#f5c542, #f5c542) 0 0/9px 3px no-repeat, linear-gradient(#f5c542, #f5c542) 0 0/3px 9px no-repeat, linear-gradient(#f5c542, #f5c542) 100% 0/9px 3px no-repeat, linear-gradient(#f5c542, #f5c542) 100% 0/3px 9px no-repeat, linear-gradient(#f5c542, #f5c542 … [truncated]
-   content: "";
-   inset: calc(-.25rem - 4px);
-   pointer-events: none;
-   position: absolute
+ @media(hover:hover) {
+   .MapVoteStrip .MapAddPicker .MapAddPickerMap:hover {
+     --boxBackground: #394980;
+     --boxEdgeColour: #d2d2d2
+   }
```

#### 118. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L745-L750` → after: `L724-L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L724-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L724-L727) · [Before (L745-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L745-L750)

```diff
- @media(forced-colors:active) {
-   .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:before {
-     background: linear-gradient(Highlight, Highlight) 0 0/9px 3px no-repeat, linear-gradient(Highlight, Highlight) 0 0/3px 9px no-repeat, linear-gradient(Highlight, Highlight) 100% 0/9px 3px no-repeat, linear-gradient(Highlight, Highlight) 100% 0/3px 9px no-repeat, linear-gradien … [truncated]
-     color: CanvasText;
-     forced-color-adjust: none
-   }
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap.pad-focused {
+   --boxBackground: #394980;
+   --boxEdgeColour: #d2d2d2
+ }
```

#### 119. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L752-L753` → after: `L729-L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L729-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L729-L732) · [Before (L752-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L752-L753)

```diff
-   .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:before>* {
-     forced-color-adjust: auto
+ @media(hover:none) {
+   .MapVoteStrip .MapAddPicker .MapAddPickerMap:active {
+     --boxBackground: #394980;
+     --boxEdgeColour: #d2d2d2
```

#### 120. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L757-L758` → after: `L736-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L736-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L736-L738) · [Before (L757-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L757-L758)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:first-child:before {
-   left: -.25rem
+ .MapVoteStrip.Touch .MapVoteHeader .MapAddHeaderButton {
+   align-self: stretch;
+   min-height: 32px
```

#### 121. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L761-L762` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L741-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L741-L742) · [Before (L761-L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L761-L762)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:last-child:before {
-   right: -.25rem
+ .MapVoteStrip.Touch .MapVoteHeader:has(.MapAddHeaderButton) .ShopHyperOffer {
+   align-self: stretch
```

#### 122. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L765-L772` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L745-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L745-L746) · [Before (L765-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L765-L772)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys {
-   --key-gap-reach: 5px;
-   align-items: flex-end;
-   display: flex;
-   inset: auto calc(var(--locked-ends-shift, 0px) - clamp(40px, 5.5rem, 52px) - 10px + var(--locked-row-unshift, 0px)) 0 calc(var(--locked-ends-shift, 0px) - clamp(40px, 5.5rem, 52px) - 10px - var(--locked-row-unshift, 0px));
-   pointer-events: none;
-   position: absolute;
-   z-index: 1
+ .MapVoteStrip.Touch .MapAddPicker .MapAddPickerMaps {
+   grid-template-columns: repeat(auto-fill, minmax(7em, 1fr))
```

#### 123. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L775-L780` → after: `L749-L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L749-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L749-L755) · [Before (L775-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L775-L780)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey {
-   --own-gap-reach: calc(var(--key-gap-reach)/var(--key-scale, 1));
-   font-size: calc(clamp(40px, 5.5rem, 52px)*.5);
-   height: clamp(40px, 5.5rem, 52px);
-   width: clamp(40px, 5.5rem, 52px)
- }
+ @media(orientation:landscape)and (max-height:500px) {
+   .MapVoteStrip.Touch .MapAddPicker {
+     display: flex;
+     flex: 1 1;
+     flex-direction: column;
+     min-height: min-content
+   }
```

#### 124. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L782-L788` → after: `L757-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L757-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L757-L767) · [Before (L782-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L782-L788)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey>.UiItemIcon {
-   align-items: center;
-   align-self: stretch;
-   display: flex;
-   flex: 1 1;
-   justify-content: center;
-   margin: -2px
+   .MapVoteStrip.Touch .MapAddPicker .MapAddPickerMaps {
+     align-items: start;
+     flex: 1 1;
+     grid-auto-columns: 7em;
+     grid-auto-flow: column;
+     grid-template-columns: none;
+     max-height: none;
+     min-height: min-content;
+     overflow-x: auto;
+     overflow-y: hidden
+   }
```

#### 125. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L791` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L770) · [Before (L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L791)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey {
+ .MapAddConfirmCard {
```

#### 126. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L800-L807` → after: `L774-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L774-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L774-L775) · [Before (L800-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L800-L807)

```diff
-   justify-content: center;
-   pointer-events: auto;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey .svg-inline--fa,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.svg-inline--fa {
-   paint-order: stroke fill
+   gap: .4rem;
+   text-align: center
```

#### 127. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L810-L815` → after: `L778-L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L778-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L778-L781) · [Before (L810-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L810-L815)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey .svg-inline--fa path:only-of-type,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.svg-inline--fa path:only-of-type {
-   stroke: #000;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .MapAddConfirmCard img {
+   aspect-ratio: 2/1;
+   object-fit: cover;
+   width: min(16rem, 70vw)
```

#### 128. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L818-L821` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L784-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L784-L785) · [Before (L818-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L818-L821)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey[data-pressing] {
-   background-color: #ffc53d;
-   box-shadow: inset 0 1.5px 0 #ffd060, 0 1px 0 #171d33;
-   transform: translateY(2px)
+ .MapAddConfirmCard .MapAddConfirmName {
+   font-weight: 800
```

#### 129. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L824-L826` → after: `L788-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L788-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L788-L790) · [Before (L824-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L824-L826)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey>.UiItemIcon {
-   margin-right: calc(var(--own-gap-reach)*-1 - 2px);
-   padding-right: var(--own-gap-reach)
+ .MapAddConfirmCard .MapAddConfirmText {
+   color: #d2d2d2;
+   font-size: .9em
```

#### 130. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L829-L841` → after: `L793-L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L793-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L793-L794) · [Before (L829-L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L829-L841)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey[data-pressing] {
-   transition: none
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey[data-pressing] .ScaleOnHover {
-   color: #fff
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.ShopKeyGlow {
-   animation: shopKeyGlow 1.4s ease-in-out 3
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey {
+ .MapVoteOverlay {
+   container-type: size;
```

#### 131. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L843-L847` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L796) · [Before (L843-L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L843-L847)

```diff
-   background-color: #2e80ee;
-   border: 2px solid #101010;
-   box-shadow: inset 0 1.5px 0 #75abf4, 0 3px 0 #171d33;
-   box-sizing: border-box;
-   color: #fff;
+   align-items: safe center;
```

#### 132. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L849` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L798) · [Before (L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L849)

```diff
-   flex-direction: column;
+   height: 100%;
```

#### 133. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L851-L926` → after: `L800-L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L800-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L800-L805) · [Before (L851-L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L851-L926)

```diff
-   pointer-events: auto;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey .svg-inline--fa,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey.svg-inline--fa {
-   paint-order: stroke fill
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey .svg-inline--fa path:only-of-type,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey.svg-inline--fa path:only-of-type {
-   stroke: #000;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
- }
- ... (60 more removed lines; see GitHub link above)
+   left: 0;
+   pointer-events: none;
+   position: fixed;
+   right: 0;
+   top: 0;
+   z-index: 3
```

#### 134. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L929-L931` → after: `L808-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L808-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L808-L809) · [Before (L929-L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L929-L931)

```diff
- .HotBarContainer.Touch .SelectedItemName.NoAuraBar {
-   bottom: calc(100% + 3rem + 4px);
-   margin-bottom: 0
+ .MapVoteOverlay.Touch {
+   z-index: 6
```

#### 135. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L935-L937` → after: `L813-L816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L813-L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L813-L816) · [Before (L935-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L935-L937)

```diff
-   .HotBarContainer.Touch .SelectedItemName {
-     left: 0;
-     width: calc(var(--hotbar-slots-width, 42rem) - min(10px, 2.9vw)*13.25 + .75rem - 4px)
+   .MapVoteOverlay.Touch {
+     align-items: flex-start;
+     padding-inline: 4px;
+     z-index: 7
```

#### 136. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L941-L951` → after: `L820-L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L820-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L820-L823) · [Before (L941-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L941-L951)

```diff
- .BottomMiddleElements.NameOverSlots .HotBarContainer.Touch .SelectedItemName.NoAuraBar {
-   bottom: calc(100% + var(--hotbar-slot, 5.5rem)*.1 + .25rem + 4px);
-   margin-left: 0;
-   margin-right: calc(var(--hotbar-slots-width, 42rem) - var(--selected-name-room));
-   overflow-wrap: anywhere;
-   width: var(--selected-name-room)
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .BottomMiddleElements.NameOverSlots .HotBarContainer.Touch .SelectedItemName.NoAuraBar {
-     width: min(var(--hotbar-slots-width, 42rem) - 13.25*min(10px, 2.9vw) + .75rem - 4px, var(--selected-name-room))
+ @media(orientation:landscape)and (max-height:500px) {
+   .MapVoteOverlay.Touch {
+     padding-inline: max(4px, var(--hud-inset-left)) max(4px, var(--hud-inset-right));
+     z-index: 7
```

#### 137. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L955-L996` → after: `L827-L834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L827-L834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L827-L834) · [Before (L955-L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L955-L996)

```diff
- .HudHide-bag .HotBarContainer.Touch .TouchInventoryKey.BagKey,
- .HudHide-inventory .HotBarContainer.Touch .TouchInventoryKeys,
- .HudHide-shop .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   visibility: hidden
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys {
-   --shop-key-scale: calc(var(--hud-inventory-scale, 1)*var(--hud-shop-scale, 1) + var(--hud-inventory-scale, var(--hud-shop-scale))*0);
-   --bag-key-scale: calc(var(--hud-inventory-scale, 1)*var(--hud-bag-scale, 1) + var(--hud-inventory-scale, var(--hud-bag-scale))*0)
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys.InventoryOpen {
-   --shop-ring-clear-x: 0px;
-   --shop-ring-clear-y: 0px;
-   --shop-ring-clear-on: initial
- }
- ... (26 more removed lines; see GitHub link above)
+ .MapVoteStrip {
+   --vote-width: min(72vw, max(280cqh, 40rem));
+   container: mapVoteStrip/inline-size;
+   box-sizing: border-box;
+   color: #fff;
+   font-size: max(1rem, 10px, var(--vote-width)/70);
+   pointer-events: auto;
+   width: var(--vote-width)
```

#### 138. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L999-L1000` → after: `L837-L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L837-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L837-L842) · [Before (L999-L1000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L999-L1000)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.ShopKey>.UiItemIcon:after {
-   inset: var(--key-tap-growth) 0 0 var(--key-tap-growth)
+ .MapVoteStrip .MapVoteHeader {
+   align-items: center;
+   background: #394980;
+   display: flex;
+   gap: .7em;
+   padding: .3em .4em .3em .7em
```

#### 139. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1003-L1004` → after: `L845-L851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L845-L851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L845-L851) · [Before (L1003-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1003-L1004)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.BagKey>.UiItemIcon:after {
-   inset: var(--key-tap-growth) var(--key-tap-growth) 0 0
+ .MapVoteStrip .MapVoteHeader .MapVoteTitle {
+   font-weight: 800;
+   margin-right: auto;
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 140. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1007-L1009` → after: `L854-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L854-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L854-L861) · [Before (L1007-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1007-L1009)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   transform-origin: 100% 100%;
-   translate: var(--touch-shop-onscreen-x) var(--touch-shop-onscreen-y)
+ .MapVoteStrip .MapVoteHeader .MapVoteHint {
+   color: #d2d2d2;
+   flex: 1 1;
+   font-size: .85em;
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 141. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1012-L1014` → after: `L864-L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L864-L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L864-L884) · [Before (L1012-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1012-L1014)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.BagKey {
-   transform-origin: 0 100%;
-   translate: var(--touch-bag-onscreen-x) var(--touch-bag-onscreen-y)
+ .MapVoteStrip .MapVoteHeader .MapVoteHide {
+   align-items: center;
+   background: none;
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   color: #d2d2d2;
+   cursor: pointer;
+   display: flex;
+   flex-shrink: 0;
+   font: inherit;
+   font-weight: 700;
+   gap: .4em;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1017-L1018` → after: `L887-L892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L887-L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L887-L892) · [Before (L1017-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1017-L1018)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKey {
-   transform-origin: 0 100%
+ @media(pointer:coarse) {
+   .MapVoteStrip .MapVoteHeader .MapVoteHide:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 143. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1021-L1022` → after: `L895-L898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L895-L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L895-L898) · [Before (L1021-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1021-L1022)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey {
-   translate: calc(var(--shop-ring-clear-x, 0px) + var(--touch-shop-onscreen-x, 0px)) calc(calc(clamp(40px, 5.5rem, 52px) + 6px - max(var(--bag-key-scale, var(--shop-ring-clear-on, var(--touch-shop-onscreen-on))) * clamp(40px, 5.5rem, 52px) + 6px, 36px)) + var(--shop-ring-clear-y, … [truncated]
+ @media(hover:hover) {
+   .MapVoteStrip .MapVoteHeader .MapVoteHide:hover {
+     color: #fff
+   }
```

#### 144. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1025-L1028` → after: `L901-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L901-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L901-L902) · [Before (L1025-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1025-L1028)

```diff
- .HudLocked-inventory .HotBarContainer.Touch:not(.KeysAbove) .TouchInventoryKeys {
-   --locked-ends-shift: calc((var(--hotbar-slots-width) - var(--locked-ends-width))/2);
-   --locked-row-unshift: calc(var(--hotbar-row-shift, 0px) - calc(clamp(min(calc((var(--locked-ends-width) + var(--hotbar-ends-width)) / 2), calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var(--hud-inset-right)) / 2), min(max(calc(var(--held-view-width, 100vw) - var( … [truncated]
-   --locked-ends-width: calc(10 * min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (var(--held-view-width, 100vw) - calc(var(--hud-inset-left) + var(--hud-inset-right) + 2 * max(calc(calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var( … [truncated]
+ .MapVoteStrip .MapVoteHeader .MapVoteHide.pad-focused {
+   color: #fff
```

#### 145. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1031-L1034` → after: `L905-L907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L905-L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L905-L907) · [Before (L1031-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1031-L1034)

```diff
- @media(orientation:portrait) {
-   .HudLocked-inventory .HotBarContainer.Touch:not(.KeysAbove) .TouchInventoryKeys {
-     --locked-ends-width: calc(10*min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var(--hud-inset-right)) - 1.5rem) - calc(1.8 * var(--root-font-size)) - (var(--hotbar-ends-width))) / 10)), min(calc(5. … [truncated]
-     --locked-row-unshift: 0px
+ @media(hover:none) {
+   .MapVoteStrip .MapVoteHeader .MapVoteHide:active {
+     color: #fff
```

#### 146. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1038-L1043` → after: `L911-L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L911-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L911-L914) · [Before (L1038-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1038-L1043)

```diff
- .HudMove-inventory .HotBarContainer.Touch .TouchInventoryKeys {
-   translate: calc(var(--hud-inventory-dx, 0)*var(--hud-viewport-width)) calc(var(--hud-inventory-dy, 0)*var(--hud-viewport-height))
- }
- 
- .HudMove-shop .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   translate: calc(var(--touch-shop-onscreen-x, 0px) + var(--hud-shop-dx, 0)*var(--hud-viewport-width)) calc(var(--touch-shop-onscreen-y, 0px) + var(--hud-shop-dy, 0)*var(--hud-viewport-height))
+ .MapVoteStrip .MapVoteHeader .ShopHyperOffer {
+   flex: 0 1 auto;
+   min-width: 0;
+   position: relative
```

#### 147. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1046-L1047` → after: `L917-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L917-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L917-L922) · [Before (L1046-L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1046-L1047)

```diff
- .HudMove-bag .HotBarContainer.Touch .TouchInventoryKey.BagKey {
-   translate: calc(var(--touch-bag-onscreen-x, 0px) + var(--hud-bag-dx, 0)*var(--hud-viewport-width)) calc(var(--touch-bag-onscreen-y, 0px) + var(--hud-bag-dy, 0)*var(--hud-viewport-height))
+ @media(pointer:coarse) {
+   .MapVoteStrip .MapVoteHeader .ShopHyperOffer:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) max(.7em/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 148. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1050-L1052` → after: `L925-L931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L925-L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L925-L931) · [Before (L1050-L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1050-L1052)

```diff
- .HudMove-shop .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey {
-   translate: calc(var(--touch-shop-onscreen-x, 0px) + var(--hud-shop-dx, 0)*var(--hud-viewport-width)) calc(clamp(40px, 5.5rem, 52px) + 6px - max(var(--bag-key-scale, 1) * clamp(40px, 5.5rem, 52px) + 6px, 36px) + var(--touch-shop-onscreen-y, 0px) + var(--hud-shop-dy, 0)*var(--hud … [truncated]
- }
+ @container mapVoteStrip (max-width: 33em) {
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer) {
+     grid-row-gap: 0;
+     display: grid;
+     grid-template-columns: minmax(0, 1fr) auto;
+     row-gap: 0
+   }
```

#### 149. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1054-L1056` → after: `L933-L935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L933-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L933-L935) · [Before (L1054-L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1054-L1056)

```diff
- .HotBarContainer.Touch .TouchInventoryKey {
-   opacity: var(--hud-key-opacity, 1)
- }
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer) .MapVoteHint {
+     display: none
+   }
```

#### 150. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1058-L1061` → after: `L937-L940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L937-L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L937-L940) · [Before (L1058-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1058-L1061)

```diff
- .HotBarContainer.Touch .TouchInventoryKey[data-pressing] {
-   opacity: 1;
-   transition: none
- }
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer) .MapVoteTitle {
+     grid-area: 1/1;
+     margin-right: 0
+   }
```

#### 151. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1063-L1065` → after: `L942-L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L942-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L942-L943) · [Before (L1063-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1063-L1065)

```diff
- @media(min-width:601px), (orientation:landscape) {
-   html.TouchHotbar.TouchHotbarKeysAbove.HudMove-shop:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey {
-     translate: calc(var(--touch-shop-onscreen-x, 0px) - var(--touch-keys-above-shift, 0px) + var(--hud-shop-dx, 0)*var(--hud-viewport-width)) calc(clamp(40px, 5.5rem, 52px) + 6px - max(var(--bag-key-scale, 1) * clamp(40px, 5.5rem, 52px) + 6px, 36px) + var(--touch-keys-above-moved … [truncated]
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer) .MapVoteHide {
+     grid-area: 1/2
```

#### 152. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1068-L1069` → after: `L946-L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L946-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L946-L950) · [Before (L1068-L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1068-L1069)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove.HudMove-bag:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.BagKey {
-     translate: calc(var(--touch-bag-onscreen-x, 0px) - var(--touch-keys-above-shift, 0px) + var(--hud-bag-dx, 0)*var(--hud-viewport-width)) calc(var(--touch-keys-above-moved-drop, 0px) + var(--touch-bag-onscreen-y, 0px) + var(--hud-bag-dy, 0)*var(--hud-viewport-height))
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer) .ShopHyperOffer {
+     grid-area: 2/1/3/3;
+     justify-self: start;
+     margin: 0 0 .4em;
+     max-width: 100%
```

#### 153. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1073-L1074` → after: `L954-L960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L954-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L954-L960) · [Before (L1073-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1073-L1074)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen) {
-   padding-top: calc(clamp(40px, 5.5rem, 52px) + 4px)
+ .MapVoteStrip .MapVoteHyperLine {
+   color: #3fd2f2;
+   font-weight: 800;
+   overflow: hidden;
+   padding: .4em .7em 0;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 154. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1077-L1078` → after: `L963-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L963-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L963-L968) · [Before (L1077-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1077-L1078)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen)>.BottomScreenMessage {
-   margin-bottom: clamp(40px, 5.5rem, 52px)
+ .MapVoteStrip .MapVoteCards {
+   grid-gap: .5em;
+   display: grid;
+   gap: .5em;
+   grid-template-columns: repeat(var(--map-cards), minmax(0, 1fr));
+   padding: .5em
```

#### 155. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1081-L1082` → after: `L971-L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L971-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L971-L973) · [Before (L1081-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1081-L1082)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen) {
-   padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px)
+ .MapVoteStrip.Touch {
+   --vote-width: min(48rem, 46vw);
+   font-size: max(1rem, 11px)
```

#### 156. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1085-L1086` → after: `L976-L979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L976-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L976-L979) · [Before (L1085-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1085-L1086)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen).ShopOverSlots {
-   --hotbar-keys-reach: calc(var(--touch-shop-above-shift, 0px) + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 8px)
+ @media(orientation:portrait) {
+   .MapVoteStrip.Touch {
+     --vote-width: 94vw
+   }
```

#### 157. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1089-L1090` → after: `L982-L983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L982-L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L982-L983) · [Before (L1089-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1089-L1090)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen).ShopAboveUp {
-   padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + .5rem)
+ .MapVoteStrip.Touch .MapVoteHeader .MapVoteHint {
+   display: none
```

#### 158. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1093-L1094` → after: `L986-L987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L986-L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L986-L987) · [Before (L1093-L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1093-L1094)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen):not(.ShopOverSlots):not(.ShopAboveUp) {
-   padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) - clamp(40px, 5.5rem, 52px))
+ .MapVoteStrip.Touch .MapVoteHeader {
+   padding-block: 0
```

#### 159. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1097-L1098` → after: `L990-L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L990-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L990-L992) · [Before (L1097-L1098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1097-L1098)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) {
-   top: 0
+ .MapVoteStrip.Touch .MapVoteHeader .MapVoteHide {
+   align-self: stretch;
+   min-height: 32px
```

#### 160. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1101-L1106` → after: `L995-L997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L995-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L995-L997) · [Before (L1101-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1101-L1106)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey {
-   --touch-shop-above: 1;
-   --key-gap-reach: 0px;
-   bottom: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) + 6px + var(--shop-ring-clear-y, 0px)*-1);
-   position: absolute;
-   right: 0
+ .MapVoteStrip.Touch .MapVoteCards {
+   gap: .4em;
+   padding: .4em
```

#### 161. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1109-L1113` → after: `L1000-L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1000-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1000-L1001) · [Before (L1109-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1109-L1113)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey {
-   bottom: calc(100% + 4px + 1.9rem);
-   left: calc(clamp(40px, 5.5rem, 52px) + 10px + var(--touch-shop-above-shift, 0px));
-   right: auto;
-   transform-origin: 0 100%
+ .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage .MapVoteCardVoteLabel {
+   display: none
```

#### 162. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1116-L1117` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1004-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1004-L1005) · [Before (L1116-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1116-L1117)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey>.UiItemIcon:after {
-   inset: var(--key-tap-growth) var(--key-tap-growth) 0 0
+ .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo {
+   padding: .2em .4em
```

#### 163. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1120-L1122` → after: `L1008-L1009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1008-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1008-L1009) · [Before (L1120-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1120-L1122)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey,
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen).NoAuraBar .TouchInventoryKey.ShopKey {
-   bottom: calc(100% + var(--touch-shop-above-rise, 0px) + var(--shop-ring-clear-y, 0px)*-1)
+ .MapVoteStrip.Touch .MapVoteCard .MapVoteCardBar {
+   margin: 0 .4em
```

#### 164. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1125-L1135` → after: `L1012-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1012-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1012-L1015) · [Before (L1125-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1125-L1135)

```diff
- @media(orientation:landscape)and (max-height:500px) {
- 
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen),
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px) + 4px)
-   }
- 
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen)>.BottomScreenMessage,
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen)>.BottomScreenMessage {
-     margin-bottom: clamp(40px, 5.5rem, 52px)
-   }
+ .MapVoteStrip.Touch .MapVoteCard .MapVoteCardFooter {
+   min-height: 0;
+   padding: .15em .4em .25em
+ }
```

#### 165. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1137-L1139` → after: `L1017-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1017-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1017-L1020) · [Before (L1137-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1137-L1139)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen),
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px)
+ @media(orientation:portrait)and (max-width:600px) {
+   .MapVoteStrip.Touch {
+     --vote-width: 100cqw;
+     font-size: clamp(12px, var(--vote-width)/26, 16px)
```

#### 166. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1142-L1144` → after: `L1023-L1026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1023-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1023-L1026) · [Before (L1142-L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1142-L1144)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen).ShopOverSlots,
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen).ShopOverSlots {
-     --hotbar-keys-reach: calc(var(--touch-shop-above-shift, 0px) + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 8px)
+   .MapVoteStrip.Touch .MapVoteCard {
+     display: grid;
+     grid-template-columns: minmax(0, 1fr) auto;
+     grid-template-rows: minmax(0, 1fr) auto auto
```

#### 167. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1147-L1149` → after: `L1029-L1031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1029-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1029-L1031) · [Before (L1147-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1147-L1149)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen).ShopAboveUp,
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen).ShopAboveUp {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + .5rem)
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage {
+     align-self: stretch;
+     grid-column: 1/-1
```

#### 168. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1152-L1154` → after: `L1034-L1035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1034-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1034-L1035) · [Before (L1152-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1152-L1154)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen):not(.ShopOverSlots):not(.ShopAboveUp),
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen):not(.ShopOverSlots):not(.ShopAboveUp) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) - clamp(40px, 5.5rem, 52px))
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo {
+     display: contents
```

#### 169. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1157-L1159` → after: `L1038-L1045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1038-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1038-L1045) · [Before (L1157-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1157-L1159)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-inventory, .HudLocked-inventory) .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen),
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) {
-     top: 0
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo .MapVoteCardName {
+     -webkit-box-orient: vertical;
+     -webkit-line-clamp: 2;
+     display: -webkit-box;
+     grid-column: 1/-1;
+     line-height: 1.2;
+     padding: .2em .4em 0;
+     white-space: normal
```

#### 170. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1162-L1168` → after: `L1048-L1050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1048-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1048-L1050) · [Before (L1162-L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1162-L1168)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-inventory, .HudLocked-inventory) .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey,
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey {
-     --touch-shop-above: 1;
-     --key-gap-reach: 0px;
-     bottom: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) + 6px + var(--shop-ring-clear-y, 0px)*-1);
-     position: absolute;
-     right: 0
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo .MapVoteCardVotes {
+     grid-area: 3/2;
+     padding: 0 .4em .2em
```

#### 171. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1171-L1176` → after: `L1053-L1056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1053-L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1053-L1056) · [Before (L1171-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1171-L1176)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey,
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey {
-     bottom: calc(100% + 4px + 1.9rem);
-     left: calc(clamp(40px, 5.5rem, 52px) + 10px + var(--touch-shop-above-shift, 0px));
-     right: auto;
-     transform-origin: 0 100%
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardBar {
+     align-self: center;
+     grid-area: 3/1;
+     margin: 0 0 .2em .4em
```

#### 172. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1179-L1181` → after: `L1059-L1060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1059-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1059-L1060) · [Before (L1179-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1179-L1181)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey>.UiItemIcon:after,
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey>.UiItemIcon:after {
-     inset: var(--key-tap-growth) var(--key-tap-growth) 0 0
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardFooter {
+     display: none
```

#### 173. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1184-L1188` → after: `L1063-L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1063-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1063-L1064) · [Before (L1184-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1184-L1188)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey,
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen).NoAuraBar .TouchInventoryKey.ShopKey,
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey,
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen).NoAuraBar .TouchInventoryKey.ShopKey {
-     bottom: calc(100% + var(--touch-shop-above-rise, 0px) + var(--shop-ring-clear-y, 0px)*-1)
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage {
+     aspect-ratio: 1
```

#### 174. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1192-L1194` → after: `L1068-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1068-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1068-L1075) · [Before (L1192-L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1192-L1194)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px) + 4px)
+ @media(orientation:landscape)and (max-height:500px) {
+   .MapVoteStrip.Touch {
+     --vote-width: 100cqw;
+     display: flex;
+     flex-direction: column;
+     font-size: clamp(11px, var(--vote-width)/40, 16px);
+     height: 100cqh;
+     min-height: min-content
```

#### 175. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1197-L1198` → after: `L1078-L1081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1078-L1081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1078-L1081) · [Before (L1197-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1197-L1198)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen)>.BottomScreenMessage {
-     margin-bottom: clamp(40px, 5.5rem, 52px)
+   .MapVoteStrip.Touch .MapVoteCard {
+     display: grid;
+     grid-template-columns: minmax(0, 1fr) auto;
+     grid-template-rows: minmax(0, 1fr) auto auto
```

#### 176. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1201-L1202` → after: `L1084-L1086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1084-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1084-L1086) · [Before (L1201-L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1201-L1202)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px)
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage {
+     align-self: stretch;
+     grid-column: 1/-1
```

#### 177. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1205-L1206` → after: `L1089-L1090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1089-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1089-L1090) · [Before (L1205-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1205-L1206)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen).ShopOverSlots {
-     --hotbar-keys-reach: calc(var(--touch-shop-above-shift, 0px) + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 8px)
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo {
+     display: contents
```

#### 178. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1209-L1210` → after: `L1093-L1100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1093-L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1093-L1100) · [Before (L1209-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1209-L1210)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen).ShopAboveUp {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + .5rem)
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo .MapVoteCardName {
+     -webkit-box-orient: vertical;
+     -webkit-line-clamp: 2;
+     display: -webkit-box;
+     grid-column: 1/-1;
+     line-height: 1.2;
+     padding: .2em .4em 0;
+     white-space: normal
```

#### 179. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1213-L1214` → after: `L1103-L1105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1103-L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1103-L1105) · [Before (L1213-L1214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1213-L1214)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen):not(.ShopOverSlots):not(.ShopAboveUp) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) - clamp(40px, 5.5rem, 52px))
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo .MapVoteCardVotes {
+     grid-area: 3/2;
+     padding: 0 .4em .2em
```

#### 180. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1217-L1218` → after: `L1108-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1108-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1108-L1111) · [Before (L1217-L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1217-L1218)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory) .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) {
-     top: 0
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardBar {
+     align-self: center;
+     grid-area: 3/1;
+     margin: 0 0 .2em .4em
```

#### 181. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1221-L1226` → after: `L1114-L1115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1114-L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1114-L1115) · [Before (L1221-L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1221-L1226)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory) .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey {
-     --touch-shop-above: 1;
-     --key-gap-reach: 0px;
-     bottom: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) + 6px + var(--shop-ring-clear-y, 0px)*-1);
-     position: absolute;
-     right: 0
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardFooter {
+     display: none
```

#### 182. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1229-L1233` → after: `L1118-L1120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1118-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1118-L1120) · [Before (L1229-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1229-L1233)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey {
-     bottom: calc(100% + 4px + 1.9rem);
-     left: calc(clamp(40px, 5.5rem, 52px) + 10px + var(--touch-shop-above-shift, 0px));
-     right: auto;
-     transform-origin: 0 100%
+   .MapVoteStrip.Touch .MapVoteCards {
+     flex: 1 1;
+     grid-template-rows: minmax(min-content, 1fr)
```

#### 183. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1236-L1237` → after: `L1123-L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1123-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1123-L1125) · [Before (L1236-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1236-L1237)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey>.UiItemIcon:after {
-     inset: var(--key-tap-growth) var(--key-tap-growth) 0 0
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage {
+     aspect-ratio: auto;
+     contain: size
```

#### 184. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1240-L1243` → after: `L1129-L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1129-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1129-L1137) · [Before (L1240-L1243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1240-L1243)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey,
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory) .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen).NoAuraBar .TouchInventoryKey.ShopKey {
-     bottom: calc(100% + var(--touch-shop-above-rise, 0px) + var(--shop-ring-clear-y, 0px)*-1)
-   }
+ .MapVoteStrip .MapVoteCard {
+   cursor: pointer;
+   display: flex;
+   flex-direction: column;
+   min-width: 0;
+   overflow: hidden;
+   position: relative;
+   text-align: left;
+   transition: background-color .12s, border-color .12s
```

#### 185. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1246-L1248` → after: `L1140-L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1140-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1140-L1143) · [Before (L1246-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1246-L1248)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) {
-     --touch-cluster-bottom: max(var(--touch-cluster-row-reach) - max(0px, var(--hud-safe-bottom, 0px) - 12px), max(0px, 12px - var(--hud-inset-bottom)) + calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1))) + 6px + calc(clamp(40px, 5.5re … [truncated]
+ @media(hover:hover) {
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover {
+     --boxBackground: #394980;
+     --boxEdgeColour: #d2d2d2
```

#### 186. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1251-L1252` → after: `L1146-L1149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1146-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1146-L1149) · [Before (L1251-L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1251-L1252)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory) {
-     --touch-cluster-bottom: max(var(--touch-cluster-row-reach) - max(0px, var(--hud-safe-bottom, 0px) - 12px), max(0px, 12px - var(--hud-inset-bottom)) + calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1))) + 6px + calc(clamp(40px, 5.5re … [truncated]
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover .MapVoteCardImage .SchematicImageContainer,
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover .MapVoteCardImage img {
+     filter: brightness(1.12);
+     transform: scale(1.06)
```

#### 187. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1256-L1258` → after: `L1152-L1153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1152-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1152-L1153) · [Before (L1256-L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1256-L1258)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   html.TouchHotbar.TouchHotbarBagOnly .TouchComponentsButtons {
-     --touch-cluster-bottom: max(0px, max(0px, 12px - var(--hud-inset-bottom)) + calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1))) + 6px + calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1))) … [truncated]
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover .MapVoteCardImage .MapVoteCardVoteLabel {
+     opacity: 1
```

#### 188. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1262` → after: `L1157-L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1157-L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1157-L1160) · [Before (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1262)

```diff
- @media(orientation:portrait)and (max-width:600px) {
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused {
+   --boxBackground: #394980;
+   --boxEdgeColour: #d2d2d2
+ }
```

#### 189. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1264-L1270` → after: `L1162-L1166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1162-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1162-L1166) · [Before (L1264-L1270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1264-L1270)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory) .HotBarContainer.Touch .TouchInventoryKeys.InventoryOpen .TouchInventoryKey.ShopKey,
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .HotBarContainer.Touch .TouchInventoryKeys.InventoryOpen .TouchInventoryKey.ShopKey {
-     --key-gap-reach: 0px;
-     bottom: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) + 6px);
-     position: absolute;
-     right: 0
-   }
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused .MapVoteCardImage .SchematicImageContainer,
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused .MapVoteCardImage img {
+   filter: brightness(1.12);
+   transform: scale(1.06)
+ }
```

#### 190. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1272-L1277` → after: `L1168-L1169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1168-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1168-L1169) · [Before (L1272-L1277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1272-L1277)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory).TouchHotbarHasBag body,
-   html.TouchHotbar.TouchHotbarBagOnly:is(.HudMove-shop, .HudMove-inventory, .HudLocked-inventory).TouchHotbarHasShop body,
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop).TouchHotbarHasBag body,
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop).TouchHotbarHasShop body {
-     --touch-hotbar-open-keys-reach: calc(max(12px, var(--hud-inset-bottom)) + var(--hud-hotbar-dy, 0)*-1*var(--hud-viewport-height) + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) + 6px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inven … [truncated]
-   }
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused .MapVoteCardImage .MapVoteCardVoteLabel {
+   opacity: 1
```

#### 191. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1280-L1285` → after: `L1172-L1175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1172-L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1172-L1175) · [Before (L1280-L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1280-L1285)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).TouchHotbarBagOnly:not(.HudMove-shop) .HotBarContainer.Touch .TouchInventoryKeys.InventoryOpen .TouchInventoryKey.ShopKey {
-     --key-gap-reach: 0px;
-     bottom: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) + 6px);
-     position: absolute;
-     right: 0
+ @media(hover:none) {
+   .MapVoteStrip .MapVoteCard:not(.Mine):active {
+     --boxBackground: #394980;
+     --boxEdgeColour: #d2d2d2
```

#### 192. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1288-L1290` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1178-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1178-L1181) · [Before (L1288-L1290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1288-L1290)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).TouchHotbarBagOnly:not(.HudMove-shop).TouchHotbarHasBag body,
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).TouchHotbarBagOnly:not(.HudMove-shop).TouchHotbarHasShop body {
-     --touch-hotbar-open-keys-reach: calc(max(12px, var(--hud-inset-bottom)) + var(--hud-hotbar-dy, 0)*-1*var(--hud-viewport-height) + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) + 6px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inven … [truncated]
+   .MapVoteStrip .MapVoteCard:not(.Mine):active .MapVoteCardImage .SchematicImageContainer,
+   .MapVoteStrip .MapVoteCard:not(.Mine):active .MapVoteCardImage img {
+     filter: brightness(1.12);
+     transform: scale(1.06)
```

#### 193. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1293-L1297` → after: `L1184-L1185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1184-L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1184-L1185) · [Before (L1293-L1297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1293-L1297)

```diff
-   html.TouchHotbar.TouchHotbarBagOnly {
-     --hotbar-ends-width: calc(clamp(40px, 5.5rem, 52px) + 10px);
-     --hotbar-ends-offset: calc(clamp(40px, 5.5rem, 52px)*-0.5 + -5px);
-     --hotbar-slot-ends-width: 0px;
-     --touch-hotbar-default-width: calc(10 * min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (var(--held-view-width, 100vw) - calc(calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) + var(--touch-hotbar-right-reserve)) - calc(1.8 * var(--r … [truncated]
+   .MapVoteStrip .MapVoteCard:not(.Mine):active .MapVoteCardImage .MapVoteCardVoteLabel {
+     opacity: 1
```

#### 194. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1301-L1304` → after: `L1189-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1189-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1189-L1191) · [Before (L1301-L1304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1301-L1304)

```diff
- @property --touch-hotbar-bag-only-spare {
-   syntax: "<length>";
-   inherits: false;
-   initial-value: 0
+ .MapVoteStrip .MapVoteCard.Mine {
+   --boxEdgeColour: #ffb914;
+   cursor: default
```

#### 195. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1307-L1312` → after: `L1194-L1195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1194-L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1194-L1195) · [Before (L1307-L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1307-L1312)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar.TouchHotbarBagOnly {
-     --hotbar-ends-width: calc(clamp(40px, 5.5rem, 52px) + 10px);
-     --hotbar-ends-offset: calc(clamp(40px, 5.5rem, 52px)*-0.5 + -5px);
-     --touch-hotbar-default-width: calc(10 * min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var(--hud-inset-right)) - 1.5rem) - calc(1.8 * var(--root-font-size)) - (0px)) / 10)), min(calc(5.5 * var(-- … [truncated]
-   }
+ .MapVoteStrip .MapVoteCard.Mine .MapVoteCardBar i {
+   background: #ffb914
```

#### 196. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1315-L1316` → after: `L1198-L1202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1198-L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1198-L1202) · [Before (L1315-L1316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1315-L1316)

```diff
- :root {
-   --touch-hotbar-bag-only-spare: 0px
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage {
+   aspect-ratio: 2/1;
+   background: #171d33;
+   overflow: hidden;
+   position: relative
```

#### 197. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1319-L1322` → after: `L1205-L1208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1205-L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1205-L1208) · [Before (L1319-L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1319-L1322)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   :root {
-     --touch-hotbar-bag-only-spare: calc(min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(calc(var(--held-view-width, 100vw) - var(--hud-inset-left) - var(--hud-inset-right)) - 1.5rem) - calc(1.8 * var(--root-font-size)) - (calc(clamp(40px, 5.5rem, 52px) + 10px)) … [truncated]
-   }
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .SchematicImageContainer {
+   inset: 0;
+   position: absolute;
+   z-index: auto
```

#### 198. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1325-L1329` → after: `L1211-L1215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1211-L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1211-L1215) · [Before (L1325-L1329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1325-L1329)

```diff
- @keyframes shopKeyGlow {
-   50% {
-     filter: drop-shadow(0 0 .8rem #ffb914);
-     outline: 3px solid #fff
-   }
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage img {
+   display: block;
+   height: 100%;
+   object-fit: cover;
+   width: 100%
```

#### 199. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1332-L1341` → after: `L1218-L1220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1218-L1220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1218-L1220) · [Before (L1332-L1341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1332-L1341)

```diff
- @keyframes newItemSparkle {
- 
-   0%,
-   to {
-     transform: scale(1)
-   }
- 
-   50% {
-     transform: scale(1.3)
-   }
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .SchematicImageContainer,
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage img {
+   transition: transform .2s, filter .2s
```

#### 200. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1344-L1357` → after: `L1223-L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1223-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1223-L1240) · [Before (L1344-L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1344-L1357)

```diff
- .InvenItem {
-   align-items: center;
-   background-color: var(--InventoryItemColor);
-   border-bottom: .2rem solid color-mix(in oklab, var(--InventoryItemColor) 93%, #fff);
-   border-left: .2rem solid color-mix(in oklab, var(--InventoryItemColor) 80%, #000);
-   border-radius: 0;
-   border-right: .2rem solid color-mix(in oklab, var(--InventoryItemColor) 93%, #fff);
-   border-top: .2rem solid color-mix(in oklab, var(--InventoryItemColor) 80%, #000);
-   contain: strict;
-   display: flex;
-   height: var(--inven-item-dim, 4rem);
-   justify-content: center;
-   touch-action: manipulation;
-   width: var(--inven-item-dim, 4rem)
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardVoteLabel {
+   background: #ffb914;
+   color: #171d33;
+   font-weight: 900;
+   left: 50%;
+   letter-spacing: .05em;
+   max-width: calc(100% - .8em);
+   opacity: 0;
+   overflow: hidden;
+   padding: .2em .8em;
+   pointer-events: none;
+   position: absolute;
+   text-overflow: ellipsis;
+   text-transform: uppercase;
+   top: 50%;
+   transform: translate(-50%, -50%);
+ ... (2 more added lines; see GitHub link above)
```

#### 201. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1360-L1363` → after: `L1243-L1249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1243-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1243-L1249) · [Before (L1360-L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1360-L1363)

```diff
- @media(hover:hover) {
-   .InvenItem:not(.HoverDisabled, :where(html.PadHidesCursor) *):hover {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 90%, #fff)
-   }
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardMutation,
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardNew {
+   font-size: .75em;
+   font-weight: 900;
+   left: .4em;
+   padding: .05em .4em;
+   position: absolute
```

#### 202. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1366-L1367` → after: `L1252-L1254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1252-L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1252-L1254) · [Before (L1366-L1367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1366-L1367)

```diff
- .InvenItem:not(.HoverDisabled, :where(html.PadHidesCursor) *).pad-focused {
-   background-color: color-mix(in Oklab, var(--InventoryItemColor) 90%, #fff)
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardNew {
+   background: linear-gradient(125deg, #14924c, #1dd06d);
+   top: .4em
```

#### 203. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1370-L1373` → after: `L1257-L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1257-L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1257-L1262) · [Before (L1370-L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1370-L1373)

```diff
- @media(hover:none) {
-   .InvenItem:not(.HoverDisabled, :where(html.PadHidesCursor) *):active {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 90%, #fff)
-   }
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardMutation {
+   background: #ffb914;
+   bottom: .4em;
+   color: #171d33;
+   letter-spacing: .05em;
+   text-transform: uppercase
```

#### 204. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1376-L1377` → after: `L1265-L1274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1265-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1265-L1274) · [Before (L1376-L1377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1376-L1377)

```diff
- .InvenItem.Highlighted {
-   background-color: color-mix(in Oklab, var(--InventoryItemColor) 65%, #fff)
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardCheck {
+   background: #ffb914;
+   color: #171d33;
+   display: grid;
+   height: 1.6em;
+   place-items: center;
+   position: absolute;
+   right: .4em;
+   top: .4em;
+   width: 1.6em
```

#### 205. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L1380-L11856` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1277) · [Before (L1380-L11856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L1380-L11856)

```diff
- @media(hover:hover) {
-   .InvenItem.Highlighted:not(.HoverDisabled, :where(html.PadHidesCursor) *):hover {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 60%, #fff)
-   }
- }
- 
- .InvenItem.Highlighted:not(.HoverDisabled, :where(html.PadHidesCursor) *).pad-focused {
-   background-color: color-mix(in Oklab, var(--InventoryItemColor) 60%, #fff)
- }
- 
- @media(hover:none) {
-   .InvenItem.Highlighted:not(.HoverDisabled, :where(html.PadHidesCursor) *):active {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 60%, #fff)
-   }
- }
- 
- ... (10461 more removed lines; see GitHub link above)
+ .MapVoteStrip .MapVoteCard .MapVoteCardInfo {
```

#### 206. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L11860-L11868` → after: `L1280-L1281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1280-L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1280-L1281) · [Before (L11860-L11868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L11860-L11868)

```diff
-   flex-direction: row;
-   font-size: 11px;
-   gap: 8px
- }
- 
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis>span {
-   color: #adadad;
-   flex: 0 0 14px;
-   font-weight: 700
+   gap: .4em;
+   padding: .35em .5em .25em
```

#### 207. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L11871-L11877` → after: `L1284-L1285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1284-L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1284-L1285) · [Before (L11871-L11877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L11871-L11877)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input {
-   background: rgba(40, 51, 90, .85);
-   border: 1px solid #3c4b68;
-   color: #f6f6f6;
-   flex: 1 1;
-   font-size: 13px;
-   height: 30px;
+ .MapVoteStrip .MapVoteCard .MapVoteCardInfo .MapVoteCardName {
+   font-weight: 800;
```

#### 208. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12109-L12148` → after: `L1292-L1300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1292-L1300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1292-L1300) · [Before (L12109-L12148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12109-L12148)

```diff
- @media not all and (pointer:coarse) {
-   .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
-     font-size: .75rem;
-     min-width: 0;
-     padding: .125rem .5rem
-   }
- }
- 
- @media(max-height:720px), (max-width:1100px) {
-   .ReplayTimelineMoments {
-     --replay-moment-size: 12px;
-     --replay-moment-bottom: 0px
-   }
- 
-   .ReplayTimelineMoment {
-     font-size: 7px
- ... (24 more removed lines; see GitHub link above)
+ .MapVoteStrip .MapVoteCard .MapVoteCardInfo .MapVoteCardVotes {
+   font-feature-settings: "tnum";
+   align-items: center;
+   display: flex;
+   flex-shrink: 0;
+   font-variant-numeric: tabular-nums;
+   font-weight: 800;
+   gap: .3em;
+   margin-left: auto
```

#### 209. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12151-L12152` → after: `L1303-L1307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1303-L1307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1303-L1307) · [Before (L12151-L12152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12151-L12152)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap .JoystickZone {
-   pointer-events: auto
+ .MapVoteStrip .MapVoteCard .MapVoteCardBar {
+   background: #171d33;
+   height: .3em;
+   margin: 0 .5em;
+   position: relative
```

#### 210. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12155-L12156` → after: `L1310-L1316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1310-L1316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1310-L1316) · [Before (L12155-L12156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12155-L12156)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
-   --touch-unit: 1rem
+ .MapVoteStrip .MapVoteCard .MapVoteCardBar i {
+   background: #5899f1;
+   bottom: 0;
+   left: 0;
+   position: absolute;
+   top: 0;
+   transition: width .3s
```

#### 211. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12159-L12162` → after: `L1319-L1324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1319-L1324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1319-L1324) · [Before (L12159-L12162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12159-L12162)

```diff
- @supports(width:1cqw) {
-   .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
-     --touch-unit: clamp(1rem, 6cqw, 1.5rem)
-   }
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter {
+   align-items: center;
+   display: flex;
+   gap: .4em;
+   min-height: 1.6em;
+   padding: .25em .5em .35em
```

#### 212. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12165-L12166` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1327) · [Before (L12165-L12166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12165-L12166)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
-   bottom: 50vh;
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter .MapVoteCardHeads {
```

#### 213. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12168-L12173` → after: `L1329-L1331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1329-L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1329-L1331) · [Before (L12168-L12173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12168-L12173)

```diff
-   flex-direction: column;
-   gap: calc(var(--touch-unit)*.75);
-   pointer-events: none;
-   position: absolute;
-   right: calc(var(--touch-unit)*1.25);
-   transform: translateY(50%)
+   font-size: .9em;
+   gap: .15em;
+   min-width: 0
```

#### 214. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12176-L12190` → after: `L1334-L1335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1334-L1335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1334-L1335) · [Before (L12176-L12190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12176-L12190)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
-   align-items: center;
-   background-color: rgba(29, 37, 64, .6);
-   border: none;
-   display: flex;
-   height: calc(var(--touch-unit)*3.5);
-   justify-content: center;
-   padding: 0;
-   pointer-events: auto;
-   position: relative;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000;
-   touch-action: none;
-   -webkit-user-select: none;
-   user-select: none;
-   width: calc(var(--touch-unit)*3.5)
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter .MapVoteCardHeads .ProfilePicture {
+   transform: translateY(-.25em)
```

#### 215. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12193-L12195` → after: `L1338-L1344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1338-L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1338-L1344) · [Before (L12193-L12195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12193-L12195)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa,
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa {
-   paint-order: stroke fill
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter .MapVoteCardChance {
+   font-feature-settings: "tnum";
+   color: #d2d2d2;
+   flex-shrink: 0;
+   font-size: .8em;
+   font-variant-numeric: tabular-nums;
+   margin-left: auto
```

#### 216. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12198-L12203` → after: `L1347-L1357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1347-L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1347-L1357) · [Before (L12198-L12203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12198-L12203)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa path:only-of-type,
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa path:only-of-type {
-   stroke: #000;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .MapVoteChip {
+   align-items: center;
+   color: #fff;
+   cursor: pointer;
+   display: flex;
+   font-size: max(1rem, 10px);
+   gap: .6rem;
+   margin: 0 0 var(--over-keys-lift, 0);
+   padding: .35rem .8rem;
+   pointer-events: auto;
+   position: relative
```

#### 217. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12207` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1361) · [Before (L12207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12207)

```diff
-   .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:before {
+   .MapVoteChip:before {
```

#### 218. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12214-L12225` → after: `L1368-L1370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1368-L1370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1368-L1370) · [Before (L12214-L12225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12214-L12225)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:active {
-   background-color: rgba(29, 37, 64, .85)
- }
- 
- .TouchKeysRound .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
-   border-radius: 50%
- }
- 
- .ReplayFreecamTouchControls .ReplayFreecamVerticalIcon {
-   color: #fff;
-   font-size: calc(var(--touch-unit)*2);
-   pointer-events: none
+ .MapVoteChip .MapVoteChipLabel {
+   color: #d2d2d2;
+   font-weight: 700
```

#### 219. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12228-L12233` → after: `L1373-L1374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1373-L1374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1373-L1374) · [Before (L12228-L12233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12228-L12233)

```diff
- .SpectatorViewCatcher {
-   inset: 0;
-   pointer-events: auto;
-   position: absolute;
-   touch-action: none;
-   z-index: 0
+ .MapVoteChip .MapVoteChipVote {
+   font-weight: 800
```

#### 220. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12236` → after: `L1377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1377) · [Before (L12236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12236)

```diff
- .SpectatorBannerLayer {
+ .MapVoteChip .MapVoteChipShop {
```

#### 221. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12239-L12243` → after: `L1382-L1384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1382-L1384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1382-L1384) · [Before (L12239-L12243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12239-L12243)

```diff
-   flex-direction: column;
-   inset: 0;
-   pointer-events: none;
-   position: absolute;
-   z-index: 6
+   font-size: .85em;
+   gap: .4rem;
+   padding-left: .6rem
```

#### 222. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12246-L12249` → after: `L1387-L1390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1387-L1390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1387-L1390) · [Before (L12246-L12249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12246-L12249)

```diff
- .SpectatorRibbon {
-   background: linear-gradient(90deg, transparent, rgba(23, 29, 51, .6) 15%, rgba(23, 29, 51, .6) 85%, transparent);
-   margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem);
-   padding: .4rem 2.5rem
+ @media(hover:hover) {
+   .MapVoteChip:hover {
+     --boxBackground: #394980
+   }
```

#### 223. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12252-L12259` → after: `L1393-L1394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1393-L1394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1393-L1394) · [Before (L12252-L12259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12252-L12259)

```diff
- .SpectatorRibbon .SpectatorRibbonTitle {
-   align-items: center;
-   color: #ffb914;
-   display: flex;
-   font-size: 1.9rem;
-   gap: .5rem;
-   letter-spacing: .08em;
-   text-transform: uppercase
+ .MapVoteChip.pad-focused {
+   --boxBackground: #394980
```

#### 224. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12262-L12269` → after: `L1397-L1399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1397-L1399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1397-L1399) · [Before (L12262-L12269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12262-L12269)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .SpectatorRibbon {
-     margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + 15.25rem + 44px);
-     padding: .3rem 1.5rem
-   }
- 
-   .SpectatorRibbon .SpectatorRibbonTitle {
-     font-size: 1.4rem
+ @media(hover:none) {
+   .MapVoteChip:active {
+     --boxBackground: #394980
```

#### 225. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12272-L12281` → after: `L1403-L1407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1403-L1407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1403-L1407) · [Before (L12272-L12281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12272-L12281)

```diff
-   .SpectatorBannerLayer[data-spectator-view=chase] .SpectatorRibbon {
-     box-sizing: border-box;
-     left: 50%;
-     margin-top: 0;
-     max-width: 100%;
-     position: absolute;
-     top: 60%;
-     translate: -50% 0;
-     width: max-content
-   }
+ .ClientGameOverHotbar {
+   height: 0;
+   pointer-events: none;
+   position: relative;
+   width: 0
```

#### 226. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12284` → after: `L1410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1410) · [Before (L12284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12284)

```diff
- .SpectatorControlsBar {
+ .ClientGameCentreSlot {
```

#### 227. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12287-L12291` → after: `L1413-L1416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1413-L1416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1413-L1416) · [Before (L12287-L12291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12287-L12291)

```diff
-   flex-direction: row;
-   flex-wrap: wrap;
-   gap: max(12px, .75rem);
-   justify-content: center;
-   pointer-events: auto
+   flex-direction: column;
+   gap: .5rem;
+   pointer-events: none;
+   transform: translateX(-50%)
```

#### 228. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12294-L12296` → after: `L1419-L1422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1419-L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1419-L1422) · [Before (L12294-L12296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12294-L12296)

```diff
- html.TouchHotbar .SpectatorControlsBar {
-   left: calc(var(--hotbar-ends-offset, 0px)*-1);
-   position: relative
+ .ClientGameCentreSlot.OverHotbar {
+   bottom: 1rem;
+   left: 0;
+   position: absolute
```

#### 229. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12299-L12300` → after: `L1425-L1429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1425-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1425-L1429) · [Before (L12299-L12300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12299-L12300)

```diff
- .SpectatorControlsBar .SpectatorButton {
-   font-size: max(13px, .95rem)
+ .ClientGameCentreSlot.AboveCrosshair,
+ .ClientGameCentreSlot.BelowCrosshair {
+   left: 50%;
+   position: fixed;
+   z-index: 2
```

#### 230. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12303-L12308` → after: `L1432-L1433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1432-L1433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1432-L1433) · [Before (L12303-L12308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12303-L12308)

```diff
- @media(pointer:coarse) {
-   .SpectatorControlsBar .SpectatorButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) max(max(12px, .75rem)/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .ClientGameCentreSlot.Hidden {
+   visibility: hidden
```

#### 231. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12311-L12312` → after: `L1436-L1437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1436-L1437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1436-L1437) · [Before (L12311-L12312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12311-L12312)

```diff
- .SpectatorControlsBar .SpectatorButton .ButtonBody {
-   overflow: hidden
+ .ClientGameCentreSlot.AboveCrosshair {
+   bottom: calc(50% + max(1.5rem, 28px))
```

#### 232. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12315-L12321` → after: `L1440-L1441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1440-L1441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1440-L1441) · [Before (L12315-L12321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12315-L12321)

```diff
- .SpectatorControlsBar .SpectatorButtonInner {
-   align-items: center;
-   display: flex;
-   gap: .4rem;
-   justify-content: center;
-   min-height: max(34px, 2.2rem);
-   white-space: nowrap
+ .ClientGameCentreSlot.BelowCrosshair {
+   top: calc(50% + max(2rem, 28px))
```

#### 233. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12324-L12326` → after: `L1444-L1455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1444-L1455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1444-L1455) · [Before (L12324-L12326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12324-L12326)

```diff
- .SpectatorControlsBar .SpectatorButtonKey {
-   font-size: .75rem;
-   margin-bottom: 0
+ .MatchCountdownRing {
+   display: grid;
+   height: 4.4rem;
+   place-items: center;
+   position: relative;
+   width: 4.4rem
+ }
+ 
+ .MatchCountdownRing>svg {
+   inset: 0;
+   position: absolute;
+   transform: rotate(-90deg)
```

#### 234. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12329-L12330` → after: `L1458-L1460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1458-L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1458-L1460) · [Before (L12329-L12330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12329-L12330)

```diff
- .SpectatorControlsBar .SpectatorIconButton .ButtonBody {
-   padding: 0
+ .MatchCountdownRing circle {
+   fill: none;
+   stroke-width: 4
```

#### 235. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12333-L12335` → after: `L1463-L1465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1463-L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1463-L1465) · [Before (L12333-L12335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12333-L12335)

```diff
- .SpectatorControlsBar .SpectatorIconButton .SpectatorButtonInner {
-   min-height: max(30px, 1.9rem);
-   width: max(30px, 1.9rem)
+ .MatchCountdownRing .MatchCountdownRingTrack {
+   fill: #171d33;
+   stroke: hsla(0, 0%, 96%, .1)
```

#### 236. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12338-L12339` → after: `L1468-L1470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1468-L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1468-L1470) · [Before (L12338-L12339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12338-L12339)

```diff
- .SpectatorControlsBar .SpectatorPlayAgain {
-   font-size: max(15px, 1.15rem)
+ .MatchCountdownRing .MatchCountdownRingFill {
+   stroke: #fff;
+   transition: stroke-dashoffset 1s linear
```

#### 237. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12342-L12343` → after: `L1473-L1475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1473-L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1473-L1475) · [Before (L12342-L12343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12342-L12343)

```diff
- .SpectatorControlsBar .SpectatorPlayAgain .SpectatorButtonInner {
-   min-height: max(40px, 2.6rem)
+ .MatchCountdownRing b {
+   font-size: 1.8rem;
+   position: relative
```

#### 238. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12445` → after: `L1577-L1579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1577-L1579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1577-L1579) · [Before (L12445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12445)

```diff
- .LobbyLeaderboardPage {
+ .MatchDeathCard {
+   --team: #f39898;
+   --cardWidth: 36rem;
```

#### 239. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12449-L12543` → after: `L1582-L1585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1582-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1582-L1585) · [Before (L12449-L12543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12449-L12543)

```diff
-   min-height: 0
- }
- 
- .LobbyLeaderboard {
-   --headHeight: max(2.3rem, 20px);
-   --rowHeight: 2.7rem;
-   --cellPaddingX: 1rem;
-   --cellPaddingY: 0.3rem;
-   --sidewaysBar: min(1.5vmin, 12px);
-   background-color: #2e3a66;
-   font-size: 1.4rem
- }
- 
- @media(pointer:coarse) {
-   .LobbyLeaderboard {
-     --rowHeight: 44px
- ... (79 more removed lines; see GitHub link above)
+   font-size: 1rem;
+   gap: .6rem;
+   text-align: left;
+   width: min(var(--cardWidth), 90vw)
```

#### 240. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12546-L12566` → after: `L1588-L1590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1588-L1590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1588-L1590) · [Before (L12546-L12566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12546-L12566)

```diff
- .LobbyLeaderboard.FillsPage .LobbyLeaderboardTables {
-   box-sizing: border-box;
-   height: 100%;
-   padding-bottom: var(--footClear);
-   scroll-padding: var(--headHeight) 0 var(--footClear)
- }
- 
- @supports(width:1cqw) {
-   .LobbyLeaderboard.FillsPage .LobbyLeaderboardTables {
-     --barRoom: clamp(0px, (var(--tablesEms) * 12px - 100cqw) * 99, var(--sidewaysBar));
-     --rowShare: calc((100cqh - var(--footClear) - var(--headings)*var(--headHeight) - var(--barRoom))/var(--rows));
-     --rowHeight: clamp(max(1.85rem, 19px), var(--wholeRowShare, var(--rowShare)), 7rem);
-     --cellPaddingX: 0.5em;
-     --cellPaddingY: 0.1em;
-     font-size: min(clamp(max(1.3rem, 12px), .62*var(--rowHeight), 1.9rem), max(12px, 100cqw/var(--tablesEms)))
-   }
- ... (5 more removed lines; see GitHub link above)
+ @media(min-width:926px) {
+   .MatchDeathCard {
+     width: clamp(22rem, 100vw - 2*(300px + 2rem) - 2rem - 8px, var(--cardWidth))
```

#### 241. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12570-L12581` → after: `L1594-L1596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1594-L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1594-L1596) · [Before (L12570-L12581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12570-L12581)

```diff
- .LobbyLeaderboard.FillsPage td.LobbyLeaderboardNameColumn .LobbyLeaderboardValueText {
-   max-width: 32em
- }
- 
- .LobbyLeaderboard.FillsPage .TextFromServerGameIcon,
- .LobbyLeaderboard.FillsPage .TextFromServerIngameItem {
-   max-height: calc(var(--rowHeight)*.85);
-   max-width: calc(var(--rowHeight)*.85)
- }
- 
- .LobbyLeaderboard .LobbyLeaderboardTables {
-   align-items: start;
+ .MatchDeathCard .MatchDeathKiller {
+   grid-gap: .9em;
+   align-items: center;
```

#### 242. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12583-L12600` → after: `L1598-L1600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1598-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1598-L1600) · [Before (L12583-L12600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12583-L12600)

```diff
-   grid-auto-columns: 1fr;
-   grid-auto-flow: column;
-   overflow: auto
- }
- 
- .LobbyLeaderboard .LobbyLeaderboardTables::-webkit-scrollbar {
-   height: var(--sidewaysBar)
- }
- 
- .LobbyLeaderboard table {
-   border-collapse: separate;
-   border-spacing: 0;
-   min-width: 100%;
-   width: max-content
- }
- 
- ... (2 more removed lines; see GitHub link above)
+   gap: .9em;
+   grid-template-columns: auto minmax(0, 1fr) auto;
+   padding: .7em .9em
```

#### 243. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12603-L12604` → after: `L1603-L1605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1603-L1605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1603-L1605) · [Before (L12603-L12604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12603-L12604)

```diff
- .LobbyLeaderboard table:not(:only-child):not(:last-child) {
-   border-right: 1px solid #101010
+ .MatchDeathCard .MatchDeathKiller .MatchCountdownRing {
+   height: 4.4em;
+   width: 4.4em
```

#### 244. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12607-L12614` → after: `L1608-L1609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1608-L1609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1608-L1609) · [Before (L12607-L12614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12607-L12614)

```diff
- .LobbyLeaderboard table:not(:only-child) td.LobbyLeaderboardNameColumn {
-   max-width: 0;
-   width: 100%
- }
- 
- .LobbyLeaderboard table:not(:only-child) td.LobbyLeaderboardNameColumn .LobbyLeaderboardValueText {
-   max-width: none;
-   width: auto
+ .MatchDeathCard .MatchDeathKiller .MatchCountdownRing b {
+   font-size: 1.8em
```

#### 245. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12617-L12619` → after: `L1612-L1617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1612-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1612-L1617) · [Before (L12617-L12619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12617-L12619)

```diff
- .LobbyLeaderboard table:not(:only-child) td.LobbyLeaderboardNameColumn .PlayerPfpAndName>.TextFromServer {
-   align-items: center;
-   display: flex
+ .MatchDeathCard .MatchDeathHead {
+   display: grid;
+   font-size: 2.4em;
+   height: 1.5em;
+   place-items: center;
+   width: 1.5em
```

#### 246. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12622-L12623` → after: `L1620-L1625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1620-L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1620-L1625) · [Before (L12622-L12623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12622-L12623)

```diff
- .LobbyLeaderboard table:not(:only-child) td.LobbyLeaderboardNameColumn .PlayerPfpAndName>.TextFromServer>.IndividualText {
-   flex: none
+ .MatchDeathCard .MatchDeathHead.MatchDeathSkull {
+   background: #171d33;
+   color: #f39898;
+   font-size: 1.8em;
+   height: 2em;
+   width: 2em
```

#### 247. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12626` → after: `L1628-L1631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1628-L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1628-L1631) · [Before (L12626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12626)

```diff
- .LobbyLeaderboard table:not(:only-child) td.LobbyLeaderboardNameColumn .PlayerPfpAndName>.TextFromServer>.TextFromServerEntityNameWithTags {
+ .MatchDeathCard .MatchDeathWho {
+   display: flex;
+   flex-direction: column;
+   gap: .15em;
```

#### 248. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12630-L12709` → after: `L1635-L1639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1635-L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1635-L1639) · [Before (L12630-L12709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12630-L12709)

```diff
- .LobbyLeaderboard table thead th {
-   background-color: #394980;
-   color: #ffce5b;
-   height: var(--headHeight);
-   padding: 0 var(--cellPaddingX);
-   position: sticky;
-   top: 0;
-   z-index: 3
- }
- 
- .LobbyLeaderboard table thead th .LobbyLeaderboardHeaderText {
-   font-size: 1rem;
-   font-size: clamp(10px, .85em, 1rem);
-   font-weight: 700;
-   letter-spacing: .06em;
-   margin: 0 auto;
- ... (64 more removed lines; see GitHub link above)
+ .MatchDeathCard .MatchDeathWho .MatchDeathEyebrow {
+   color: #f39898;
+   font-size: .8em;
+   letter-spacing: .1em;
+   text-transform: uppercase
```

#### 249. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12712-L12714` → after: `L1642-L1647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1642-L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1642-L1647) · [Before (L12712-L12714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12712-L12714)

```diff
- .LobbyLeaderboard table td {
-   padding: var(--cellPaddingY) var(--cellPaddingX);
-   position: relative
+ .MatchDeathCard .MatchDeathWho .MatchDeathName {
+   color: var(--teamText, var(--team));
+   font-size: 1.7em;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 250. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12717` → after: `L1650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1650) · [Before (L12717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12717)

```diff
- .LobbyLeaderboard table td .PlayerPfpAndName {
+ .MatchDeathCard .MatchDeathWho .MatchDeathDetail {
```

#### 251. `bundles/bloxd.io/chunks/css/148.css` (Changed code · before: `L12720-L12796` → after: `L1654-L1655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5R1654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ec94bd5bc8a24acf16ac858be3c198e224163c1ca88e9448dbff06f1ba68d1a5) · [After (L1654-L1655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/148.css#L1654-L1655) · [Before (L12720-L12796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/148.css#L12720-L12796)

```diff
-   gap: .5em;
-   max-width: 100%;
-   width: -moz-fit-content;
-   width: fit-content
- }
- 
- .LobbyLeaderboard table td .PlayerPfpAndName .ProfilePicture {
-   flex: none;
-   font-size: min(1em, .55*var(--rowHeight));
-   transform: translateY(-.25em)
- }
- 
- .LobbyLeaderboard table td.LobbyLeaderboardNameColumn {
-   overflow: hidden
- }
- 
- ... (61 more removed lines; see GitHub link above)
+   font-size: .95em;
+   gap: .4em
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/149.css` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/css/149.css` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870)

#### 1. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1` → after: `L1-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L1-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L1-L39) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L1)

```diff
- .SchematicPage {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
+   display: flex;
+   flex-direction: column;
+   max-height: 90vh;
+   max-height: 90dvh;
+   overflow: hidden;
+   position: relative
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
+     box-sizing: border-box;
+     max-width: none;
+     width: calc(100vw - 2rem)
+   }
+ }
+ ... (23 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L5-L168` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L43-L44) · [Before (L5-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L5-L168)

```diff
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
- }
- 
- .SchematicPage .SchematicPageBody {
-   align-items: flex-start;
- ... (148 more removed lines; see GitHub link above)
+   gap: 4rem;
+   height: 100%;
```

#### 3. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L171` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L47) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L171)

```diff
-   pointer-events: none;
+   padding: 2rem 0;
```

#### 4. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L175-L185` → after: `L50-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L50-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L50-L57) · [Before (L175-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L175-L185)

```diff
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
+   width: 100%;
+   z-index: 10
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle {
+   align-items: center;
+   animation-delay: .2s;
+   background-color: rgba(179, 130, 14, .2);
```

#### 5. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L190-L195` → after: `L88-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L88-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L88-L169) · [Before (L190-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L190-L195)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayError {
-   background-color: rgba(0, 0, 0, .75);
-   pointer-events: all
- }
- 
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayError .svg-inline--fa {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .PopupHeader {
+   margin-bottom: 1.5rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody {
+   flex: 0 1 auto;
+   min-height: 0;
+   overflow-x: hidden;
+   overflow-y: auto;
+   scroll-padding-block: 1.5rem 2rem;
+   scrollbar-color: #3c4b68 #1d2540;
+   scrollbar-width: thin
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar {
+   height: 6px;
+ ... (66 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L197-L239` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L171-L172) · [Before (L197-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L197-L239)

```diff
-   font-size: 3rem
- }
- 
- .BloxdForm .SectionBodyWarning {
-   background-color: #ffb914;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   color: #000;
-   font-size: 1rem;
-   padding: .5rem 0 .5rem .5rem;
-   text-shadow: none
- }
- 
- .LabeledInput {
-   align-items: stretch;
-   display: flex;
- ... (27 more removed lines; see GitHub link above)
+   display: flex;
+   font-size: 1.25rem;
```

#### 7. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L241-L245` → after: `L174-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L174-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L174-L192) · [Before (L241-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L241-L245)

```diff
-   padding: .2rem .5rem
- }
- 
- .LabeledInput .Label.ClickableLabel {
-   cursor: pointer;
+   min-width: 0;
+   padding: 0 1rem;
+   text-align: left
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter {
+   align-items: center;
+   border-top: 2px solid hsla(0, 0%, 96%, .1);
+   display: flex;
+   flex: none;
+   flex-wrap: wrap;
+   gap: .5rem 1rem;
+   margin-top: 1rem;
+   min-width: 0;
+   padding-top: 1rem;
+   text-align: left
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L250` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L197) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L250)

```diff
-   .LabeledInput .Label.ClickableLabel:before {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyAdvancedToggle .ClickableOtherInput:before {
```

#### 9. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L257-L258` → after: `L204-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L204-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L204-L248) · [Before (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L257-L258)

```diff
- .LabeledInput .TextInput,
- .LabeledInput input[type=number] {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyError {
+   flex-basis: 100%
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyButton {
+   align-items: center;
+   display: inline-flex;
+   height: 3rem;
+   justify-content: center
+ }
+ 
+ @media(pointer:coarse) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+ ... (29 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L260-L262` → after: `L250-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L250-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L250-L493) · [Before (L260-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L260-L262)

```diff
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
+   padding: .5rem;
+   width: 100%
+ }
+ 
+ .SchematicListContainer.SchematicListContainerDisabled {
+   filter: brightness(.6);
+   pointer-events: none
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicListWindow {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   min-height: 0
+ }
+ 
+ ... (228 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L264-L307` → after: `L495-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L495-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L495-L511) · [Before (L264-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L264-L307)

```diff
-   padding: .5rem;
-   text-align: left
- }
- 
- .LabeledInput input[type=number] {
-   width: 7rem
- }
- 
- .LabeledInput .BloxdDropdownControl {
-   align-items: center;
-   background-color: #2e3a66;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   display: flex;
-   font-size: 1.2rem;
- ... (28 more removed lines; see GitHub link above)
+   text-align: center
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions.Active {
+   color: #fff
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadIcon {
+   opacity: 1
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadInstructions {
+   color: #fff
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload.Disabled {
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L311` → after: `L515-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L515-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L515-L622) · [Before (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L311)

```diff
- .PluginsGrid {
+ .PackPickButtons {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem;
+   justify-content: center
+ }
+ 
+ @keyframes rainbowShimmer {
+   0% {
+     transform: translateX(0)
+   }
+ 
+   to {
+     transform: translateX(88.88889%)
+   }
+ }
+ ... (92 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L316-L321` → after: `L627-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L627-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L627-L637) · [Before (L316-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L316-L321)

```diff
-   grid-template-columns: repeat(2, 1fr)
- }
- 
- .PluginCard {
-   --boxBackground: rgba(46, 58, 102, .5);
-   align-items: center;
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
```

#### 14. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L323-L355` → after: `L639-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L639-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L639-L693) · [Before (L323-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L323-L355)

```diff
-   display: flex;
-   gap: .75rem;
-   min-width: 0;
-   padding: .6rem .75rem;
-   transition: scale .15s, background-color .15s, border-color .15s
- }
- 
- @media(hover:hover) {
-   .PluginCard:hover {
-     scale: 1.03
-   }
- }
- 
- .PluginCard.pad-focused {
-   scale: 1.03
- }
- ... (17 more removed lines; see GitHub link above)
+   font: inherit;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   padding: 0;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit
+ }
+ 
+ .BloxdForm.GamemodeForm .SectionBody .MapType.Selected,
+ .BloxdForm.GamemodeForm .SectionBody .WorldGamemode.Selected,
+ .BloxdForm.MapTypeForm .SectionBody .MapType.Selected,
+ .BloxdForm.MapTypeForm .SectionBody .WorldGamemode.Selected {
+   border-color: #ffb914
+ }
+ ... (39 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L774-L1438` → after: `L697-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L697-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/149.css#L697-L738) · [Before (L774-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/149.css#L774-L1438)

```diff
-   width: 10rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessIcon .Confetti {
-   font-size: 4rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessIcon .Confetti .ConfettiParticle {
-   animation-delay: .2s
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessText {
-   animation-delay: .3s;
-   font-size: 1.8rem;
-   font-weight: 800
- }
- ... (649 more removed lines; see GitHub link above)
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
+ .BloxdForm.MapTypeForm .SectionBody {
+   grid-template-columns: repeat(auto-fill, minmax(14.4rem, 1fr))
+ ... (26 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/150.css` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/css/150.css` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776)

#### 1. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L1-L28` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/150.css#L1) · [Before (L1-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/150.css#L1-L28)

```diff
- .BloxdForm .SectionTitle {
-   color: #d2d2d2;
-   font-size: 1rem;
-   padding-bottom: .5rem;
-   text-align: left
- }
- 
- .BloxdForm .SectionBody {
-   --boxEdgeColour: #2e3a66;
-   align-items: center;
-   border-width: 2px;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem;
-   padding: .5rem;
-   position: relative
- ... (12 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicListWindow {
```

#### 2. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L34` → after: `L66-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L66-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/150.css#L66-L80) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/150.css#L34)

```diff
-   pointer-events: none;
+   top: 0;
+   width: 100%;
+   z-index: 1
+ }
+ 
+ .SchematicImageContainer .LogoLoaderOuter {
+   border-color: #a4a4a4 #f6f6f6 #f6f6f6
+ }
+ 
+ .SchematicImageContainer .SchematicImage {
+   background-position: 50%;
+   background-repeat: no-repeat;
+   background-size: cover;
+   height: 100%;
+   left: 0;
```

#### 3. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L38-L58` → after: `L83-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L83-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/150.css#L83-L490) · [Before (L38-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/150.css#L38-L58)

```diff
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
- 
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayError {
- ... (5 more removed lines; see GitHub link above)
+   width: 100%
+ }
+ 
+ .SchematicImageContainer .SchematicImage.SchematicImageFadeIn {
+   animation-duration: .3s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   isolation: isolate
+ }
+ 
+ .SchematicImageContainer .SchematicImageError {
+   color: #d2d2d2;
+   opacity: .4
+ }
+ 
+ ... (392 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L60-L63` → after: `L492-L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L492-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/150.css#L492-L521) · [Before (L60-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/150.css#L60-L63)

```diff
-   font-size: 3rem
- }
- 
- .BloxdForm .SectionBodyWarning {
+   font-size: 1rem;
+   font-weight: 700;
+   height: 1rem;
+   margin-top: .1rem;
+   text-shadow: none
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicCheckboxContainer {
+   align-items: center;
+   display: flex;
+   margin-left: 1px;
+   margin-top: 1.5rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicCheckboxContainer .SchematicPopupSubtitle {
+   font-size: 1.35rem;
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L68` → after: `L527-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L527-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/150.css#L527-L530) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/150.css#L68)

```diff
-   font-size: 1rem;
+   font-size: .75rem;
+   font-weight: 700;
+   margin-left: -5px;
+   margin-right: -5px;
```

#### 6. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L73-L251` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L535-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/150.css#L535-L536) · [Before (L73-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/150.css#L73-L251)

```diff
- .LabeledInput {
-   align-items: stretch;
-   display: flex;
-   min-height: 3rem;
-   transition: filter .2s
- }
- 
- .LabeledInput.DisabledLabelInput {
-   filter: brightness(.6);
-   pointer-events: none
- }
- 
- .LabeledInput.DisabledLabelInput .rc-checkbox-disabled {
-   filter: none
- }
- 
- ... (163 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicButtons {
+   align-items: center;
```

#### 7. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L257-L755` → after: `L552-L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L552-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/150.css#L552-L558) · [Before (L257-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/150.css#L257-L755)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons .NewButton {
-   font-size: 3rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .PopupHeader {
-   margin-bottom: 1.5rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody {
-   flex: 0 1 auto;
-   min-height: 0;
-   overflow-x: hidden;
-   overflow-y: auto;
-   scroll-padding-block: 1.5rem 2rem;
-   scrollbar-color: #3c4b68 #1d2540;
-   scrollbar-width: thin
- ... (483 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicButtons .NewButton .ButtonBody {
+   padding: .8rem
+ }
+ 
+ .GameUpdatePrompt .PopupHeader {
+   text-wrap: balance
+ }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/151.css` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/css/151.css` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015)

#### 1. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L1-L13` → after: `L1-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L1-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L1-L8) · [Before (L1-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L1-L13)

```diff
- .BloxdForm .SectionTitle {
-   color: #d2d2d2;
-   font-size: 1rem;
-   padding-bottom: .5rem;
-   text-align: left
- }
- 
- .BloxdForm .SectionBody {
-   --boxEdgeColour: #2e3a66;
-   align-items: center;
-   border-width: 2px;
-   display: flex;
-   flex-wrap: wrap;
+ .MemberCoresPage {
+   animation-duration: .3s;
+   animation-duration: .2s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   display: flex;
+   flex-direction: column;
```

#### 2. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L15-L33` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L10-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L10-L17) · [Before (L15-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L15-L33)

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

#### 3. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L36-L80` → after: `L20-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L20-L26) · [Before (L36-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L36-L80)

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

#### 4. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L576` → after: `L32-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L32-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L32-L75) · [Before (L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L576)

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

#### 5. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L580-L585` → after: `L79-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L79-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L79-L201) · [Before (L580-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L580-L585)

```diff
- .PluginCard .PluginCardBody {
-   display: flex;
-   flex: 1 1 auto;
-   flex-direction: column;
-   gap: .15rem;
-   min-width: 0;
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
+ ... (107 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L589-L729` → after: `L205-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L205-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L205-L236) · [Before (L589-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L589-L729)

```diff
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
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
-   color: #d2d2d2;
-   display: -webkit-box;
-   font-size: .75rem;
-   overflow-x: hidden;
- ... (125 more removed lines; see GitHub link above)
+ .MemberCoresPage .MemberCoresSection .MemberCoresList {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
+ }
+ 
+ .MemberCoresPage .MemberCoresSection .MemberCorePlansRetry {
+   align-self: flex-start
+ }
+ 
+ .MemberCoresPage .MemberCoresSection .MemberCorePlanActionLabel {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   line-height: 1.15;
+   max-width: 100%;
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L731-L738` → after: `L238-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L238-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L238-L242) · [Before (L731-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L731-L738)

```diff
-   gap: .5rem;
-   grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr))
- }
- 
- .BloxdForm.GamemodeForm .SectionBody .MapType,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
- .BloxdForm.MapTypeForm .SectionBody .MapType,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
+   gap: max(.6rem, 8px);
+   grid-template-columns: repeat(4, minmax(0, 1fr))
+ }
+ 
+ .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan {
```

#### 8. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L754-L757` → after: `L259-L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L259-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L259-L275) · [Before (L754-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L754-L757)

```diff
- .BloxdForm.GamemodeForm .SectionBody .MapType.Selected,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode.Selected,
- .BloxdForm.MapTypeForm .SectionBody .MapType.Selected,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode.Selected {
+ @media(hover:hover) {
+   .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan:not(:disabled):hover {
+     background-color: #394980
+   }
+ }
+ 
+ .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan:not(:disabled).pad-focused {
+   background-color: #394980
+ }
+ 
+ @media(hover:none) {
+   .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan:not(:disabled):active {
+     background-color: #394980
+   }
+ }
+ 
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L761-L764` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L279) · [Before (L761-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L761-L764)

```diff
- .BloxdForm.GamemodeForm .SectionBody .MapType.Off,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode.Off,
- .BloxdForm.MapTypeForm .SectionBody .MapType.Off,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode.Off {
+ .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan.Off {
```

#### 10. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L769-L772` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L284) · [Before (L769-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L769-L772)

```diff
- .BloxdForm.GamemodeForm .SectionBody .MapType:disabled,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode:disabled,
- .BloxdForm.MapTypeForm .SectionBody .MapType:disabled,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode:disabled {
+ .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan:disabled {
```

#### 11. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L777-L781` → after: `L289-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L289-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L289-L376) · [Before (L777-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L777-L781)

```diff
- 
-   .BloxdForm.GamemodeForm .SectionBody .MapType:before,
-   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode:before,
-   .BloxdForm.MapTypeForm .SectionBody .MapType:before,
-   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode:before {
+   .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
+ }
+ 
+ .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .2rem;
+   justify-content: center;
+   min-width: 0;
+   overflow-wrap: anywhere;
+   padding: .6rem .2rem;
+ ... (72 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L783` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L378-L380) · [Before (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L783)

```diff
-     inset: min(0px, (100% - 44px)/2) max(.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
+     inset: 0;
+     opacity: 0;
+     pointer-events: none;
```

#### 13. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L788-L793` → after: `L385-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L385-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L385-L525) · [Before (L788-L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L788-L793)

```diff
- .BloxdForm.GamemodeForm .SectionBody .MapType,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
- .BloxdForm.MapTypeForm .SectionBody .MapType,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
-   align-items: center;
-   background-image: linear-gradient(rgba(0, 0, 0, .5), rgba(0, 0, 0, .5)), var(--background-image);
+ .MemberCoresGameTiles .MemberCoresGameTileLink {
+   color: inherit;
+   display: flex;
+   flex-direction: column;
+   gap: .4rem;
+   min-width: 0;
+   text-decoration: none
+ }
+ 
+ @media(hover:hover) {
+   .MemberCoresGameTiles .MemberCoresGameTileLink:hover .MemberCoresGameTileImage {
+     border-color: #fff
+   }
+ 
+   .MemberCoresGameTiles .MemberCoresGameTileLink:hover .MemberCoresGameTileName {
+     color: #fff
+ ... (125 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L796-L800` → after: `L529-L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L529-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L529-L675) · [Before (L796-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L796-L800)

```diff
-   border-radius: 0;
-   display: flex;
-   height: 3rem;
-   justify-content: center;
-   padding: 1rem;
+   height: 100%;
+   left: 0;
+   position: absolute;
+   top: 0;
+   width: 100%
+ }
+ 
+ .SchematicImageContainer .SchematicImage.SchematicImageFadeIn {
+   animation-duration: .3s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   isolation: isolate
+ }
+ 
+ .SchematicImageContainer .SchematicImageError {
+ ... (131 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L802` → after: `L677-L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L677-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L677-L719) · [Before (L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L802)

```diff
-   transition: border-color .2s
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
+   .MemberCoreDelegation .MemberCoreDelegationImage {
+     width: max(8rem, 78.2222222222px)
+   }
+ }
+ 
+ .MemberCoreDelegation .MemberCoreDelegationText {
+ ... (27 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L806-L843` → after: `L723-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L723-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/css/151.css#L723-L752) · [Before (L806-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/css/151.css#L806-L843)

```diff
- 
-   .BloxdForm.GamemodeForm .SectionBody .MapType,
-   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
-   .BloxdForm.MapTypeForm .SectionBody .MapType,
-   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
-     font-size: 1.25rem;
-     padding: .5rem
-   }
- }
- 
- .BloxdForm.MapTypeForm .SectionBody {
-   grid-template-columns: repeat(auto-fill, minmax(14.4rem, 1fr))
- }
- 
- .BloxdForm.GamemodeForm.BasicOptions .SectionBody,
- .BloxdForm.MapTypeForm.BasicOptions .SectionBody {
- ... (22 more removed lines; see GitHub link above)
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
+ @media(pointer:coarse) {
+   .MemberCoreDelegation .MemberCoreDelegationActions .MemberCoreDelegationButton {
+     box-sizing: border-box;
+     min-height: 44px;
+ ... (14 more added lines; see GitHub link above)
```
