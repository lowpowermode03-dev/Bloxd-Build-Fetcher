# Changed — Bundle Modifications Report (Part 002 / 129)

- **Updated at**: `2026-12-27T20:02 JST`
- **Part**: `2 / 129` (**348** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 001](part-001.md) · [Part 003 →](part-003.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/182.css` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/css/182.css` (109 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a)

#### 29. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L1888-L1891` → after: `L159-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L159-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L159-L169) · [Before (L1888-L1891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L1888-L1891)

```diff
- .MatchReportScreen .PostMatchAdvancedTable .PostMatchAdvancedSection th {
-   background-color: rgba(57, 73, 128, .4);
-   padding: 0;
-   text-align: left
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

#### 30. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L1894` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L172) · [Before (L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L1894)

```diff
- .MatchReportScreen .PostMatchAdvancedTable .PostMatchAdvancedSectionToggle {
+ .MetaInventoryPage .MetaInventoryPageHeader {
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L1896-L1906` → after: `L174-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L174-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L174-L181) · [Before (L1896-L1906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L1896-L1906)

```diff
-   background: none;
-   border: none;
-   color: #fff;
-   cursor: pointer;
-   display: inline-flex;
-   font-size: 1.15rem;
-   gap: .5em;
-   left: 0;
-   padding: .4em .6em;
-   position: sticky;
-   text-transform: uppercase
+   display: flex;
+   padding: .6rem .75rem
+ }
+ 
+ .MetaInventoryPage .MetaInventoryPageHeader .BackButton {
+   font-size: 1.5rem;
+   padding-left: .3rem;
+   position: relative
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L1910` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L185) · [Before (L1910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L1910)

```diff
-   .MatchReportScreen .PostMatchAdvancedTable .PostMatchAdvancedSectionToggle:before {
+   .MetaInventoryPage .MetaInventoryPageHeader .BackButton:before {
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L1917-L1949` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L192-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L192-L193) · [Before (L1917-L1949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L1917-L1949)

```diff
- .MatchReportScreen .PostMatchAdvancedTable .PostMatchAdvancedSectionToggle .PostMatchAdvancedChevron {
-   transition: transform .15s
- }
- 
- .MatchReportScreen .PostMatchAdvancedTable .PostMatchAdvancedSectionToggle .PostMatchAdvancedChevron.Folded {
-   transform: rotate(-90deg)
- }
- 
- .MatchReportScreen .PostMatchTag {
-   background-color: #d2d2d2;
-   color: #171d33;
-   flex-shrink: 0;
-   font-size: .9rem;
-   font-weight: 900;
-   padding: .05em .4em;
-   text-shadow: none
- ... (17 more removed lines; see GitHub link above)
+ .MetaInventoryPage .MetaInventoryPageBody {
+   box-sizing: border-box;
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L1952` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L196-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L196-L198) · [Before (L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L1952)

```diff
-   gap: .9rem
+   gap: 1.5rem;
+   padding: 0 1.5rem 2rem;
+   width: 100%
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L1955-L1965` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L201-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L201-L203) · [Before (L1955-L1965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L1955-L1965)

```diff
- @media(max-width:480px) {
- 
-   .MatchReportScreen .PostMatchAdvancedTable td,
-   .MatchReportScreen .PostMatchAdvancedTable th {
-     padding-inline: .35em
-   }
- 
-   .MatchReportScreen .PostMatchAdvancedTable .PostMatchAdvancedStat {
-     max-width: 7.5rem;
-     min-width: 5.5rem;
-     white-space: normal
+ @media(orientation:portrait)and (max-width:600px) {
+   .MetaInventoryPage .MetaInventoryPageBody {
+     padding: 0 .75rem 1.5rem
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L1968-L1970` → after: `L207-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L207-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L207-L213) · [Before (L1968-L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L1968-L1970)

```diff
-   .MatchReportScreen .PostMatchAdvancedTable .PostMatchAdvancedPlayer {
-     max-width: 5.5rem
-   }
+ .MetaInventoryPage .MetaInventoryPageBody .MetaInventoryPageTitle {
+   align-items: center;
+   display: flex;
+   font-size: 2rem;
+   font-weight: inherit;
+   gap: .6rem;
+   margin: 0
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L1973` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L216) · [Before (L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L1973)

```diff
- .MatchReportScreen .MatchReportCentred {
+ .MetaInventoryPage .MetaInventoryPageMessage {
```

#### 38. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L1980` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L223-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L223-L224) · [Before (L1980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L1980)

```diff
-   min-height: 12rem
+   min-height: 50vh;
+   text-align: center
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L1983-L1989` → after: `L227-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L227-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L227-L229) · [Before (L1983-L1989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L1983-L1989)

```diff
- .MatchReportScreen .MatchReportHeader {
-   --resultColour: #ffb914;
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .6rem 1.5rem;
-   padding-right: 2.5rem
+ .MetaInventoryPage .MetaInventoryPageMessage .svg-inline--fa {
+   color: #ffb914;
+   font-size: 3rem
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L1992-L1993` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L232-L234) · [Before (L1992-L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L1992-L1993)

```diff
- .MatchReportScreen .MatchReportHeader.Result-defeat {
-   --resultColour: #ee6f6f
+ .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageEmptyIcon {
+   height: 6rem;
+   width: 6rem
```

#### 41. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L1996-L1998` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L237-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L237-L238) · [Before (L1996-L1998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L1996-L1998)

```diff
- .MatchReportScreen .MatchReportHeader.Result-draw,
- .MatchReportScreen .MatchReportHeader.Result-over {
-   --resultColour: #d2d2d2
+ .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageMessageText {
+   font-size: 1.25rem
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2001-L2002` → after: `L241-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L241-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L241-L244) · [Before (L2001-L2002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2001-L2002)

```diff
- .MatchReportScreen .MatchReportHeader.Result-coop {
-   --resultColour: #fff
+ .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageMessageNote {
+   color: #d2d2d2;
+   font-size: 1.1rem;
+   max-width: 30rem
```

#### 43. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2005` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L247) · [Before (L2005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2005)

```diff
- .MatchReportScreen .MatchReportTitle {
+ .MetaInventoryPage .MetaInventorySections {
```

#### 44. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2008-L2017` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L250) · [Before (L2008-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2008-L2017)

```diff
-   gap: .2rem;
-   min-width: 0
- }
- 
- .MatchReportScreen .MatchReportTitle .MatchReportResult {
-   color: var(--resultColour);
-   font-size: 3rem;
-   letter-spacing: .06em;
-   line-height: 1;
-   text-transform: uppercase
+   gap: 1.5rem
```

#### 45. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2020-L2022` → after: `L253-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L253-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L253-L256) · [Before (L2020-L2022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2020-L2022)

```diff
- .MatchReportScreen .MatchReportTitle .MatchReportInfo {
-   color: #d2d2d2;
-   font-size: 1rem
+ .MetaInventoryPage .MetaInventorySection {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
```

#### 46. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2025-L2027` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L259-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L259-L260) · [Before (L2025-L2027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2025-L2027)

```diff
- .MatchReportScreen .MatchReportTitle .MatchReportPotg {
-   align-items: center;
-   color: #d2d2d2;
+ .MetaInventoryPage .MetaInventorySection .MetaInventorySectionTitle {
+   align-items: baseline;
```

#### 47. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2029-L2030` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L262-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L262-L265) · [Before (L2029-L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2029-L2030)

```diff
-   font-size: 1rem;
-   gap: .35rem
+   flex-wrap: wrap;
+   font-size: 1.25rem;
+   gap: .25rem 1rem;
+   margin: 0
```

#### 48. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2033-L2034` → after: `L268-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L268-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L268-L270) · [Before (L2033-L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2033-L2034)

```diff
- .MatchReportScreen .MatchReportTitle .MatchReportPotg .MatchReportPotgIcon {
-   color: #ffce5b
+ .MetaInventoryPage .MetaInventorySection .MetaInventorySectionTitle .MetaInventorySectionNote {
+   color: #1dd06d;
+   font-size: 1rem
```

#### 49. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2037-L2042` → after: `L273-L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L273-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L273-L277) · [Before (L2037-L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2037-L2042)

```diff
- .MatchReportScreen .MatchReportTitle .MatchReportPotg .MatchReportPotgName {
-   color: #fff;
-   min-width: 0;
-   overflow: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .MetaInventoryPage .MetaInventorySection .MetaInventoryGrid {
+   grid-gap: 1rem;
+   display: grid;
+   gap: 1rem;
+   grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr))
```

#### 50. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2045` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L280-L283) · [Before (L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2045)

```diff
- .MatchReportScreen .MatchReportActions {
+ .MetaInventoryItem {
+   align-items: center;
+   background-color: #394980;
+   border: 2px solid #101010;
```

#### 51. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2047-L2053` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L285-L286) · [Before (L2047-L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2047-L2053)

```diff
-   flex-wrap: wrap;
-   gap: .5rem;
-   margin-left: auto
- }
- 
- .MatchReportScreen .MatchReportActions .MatchReportAction {
-   font-size: 1.15rem
+   gap: 1.2rem;
+   padding: 1rem
```

#### 52. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2056-L2060` → after: `L289-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L289-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L289-L291) · [Before (L2056-L2060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2056-L2060)

```diff
- @media(pointer:coarse) {
-   .MatchReportScreen .MatchReportActions .MatchReportAction {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
+ @media(orientation:portrait)and (max-width:600px) {
+   .MetaInventoryItem {
+     flex-wrap: wrap
```

#### 53. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2064-L2065` → after: `L295-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L295-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L295-L297) · [Before (L2064-L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2064-L2065)

```diff
- .MatchReportScreen .MatchReportActions .MatchReportAction .ButtonBody {
-   padding: .4rem 1rem
+ .MetaInventoryItem {
+   cursor: pointer;
+   position: relative
```

#### 54. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2068-L2070` → after: `L300-L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L300-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L300-L309) · [Before (L2068-L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2068-L2070)

```diff
- .MatchReportScreen .MatchReportActions .MatchReportAction.Expired {
-   filter: grayscale(1);
-   opacity: .55
+ .MetaInventoryItem .MetaInventoryItemNew {
+   background: linear-gradient(125deg, #14924c, #1dd06d);
+   font-size: .95rem;
+   font-weight: 700;
+   left: -.6rem;
+   padding: .05rem .5rem;
+   position: absolute;
+   top: -.6rem;
+   white-space: nowrap;
+   z-index: 1
```

#### 55. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2073-L2076` → after: `L312-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L312-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L312-L318) · [Before (L2073-L2076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2073-L2076)

```diff
- .MatchReportScreen .MatchReportExpiredNote {
-   color: #d2d2d2;
-   flex: 0 0 100%;
-   text-align: right
+ .MetaInventoryItem .MetaInventoryItemText {
+   display: flex;
+   flex: 1 1 8rem;
+   flex-direction: column;
+   gap: .2rem;
+   min-width: 0;
+   overflow-wrap: anywhere
```

#### 56. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2079-L2080` → after: `L321-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L321-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L321-L322) · [Before (L2079-L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2079-L2080)

```diff
- .MatchReportScreen .PostMatchBody {
-   min-width: 0
+ .MetaInventoryItem .MetaInventoryItemText .MetaInventoryItemTitle {
+   font-size: 1.4rem
```

#### 57. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2083-L2085` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L325-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L325-L327) · [Before (L2083-L2085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2083-L2085)

```diff
- .MatchReportScreen .PostMatchAdvancedTable,
- .MatchReportScreen .PostMatchTable {
-   font-size: 1.1rem
+ .MetaInventoryItem .MetaInventoryItemActionSlot {
+   display: flex;
+   flex-shrink: 0
```

#### 58. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2089-L2090` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L331-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L331-L332) · [Before (L2089-L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2089-L2090)

```diff
-   .MatchReportScreen .MatchReportHeader {
-     padding-right: 0
+   .MetaInventoryItem .MetaInventoryItemActionSlot {
+     margin-left: auto
```

#### 59. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2093-L2095` → after: `L336-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L336-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L336-L338) · [Before (L2093-L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2093-L2095)

```diff
-   .MatchReportScreen .MatchReportTitle {
-     padding-right: 2.5rem
-   }
+ .MetaInventoryItem .MetaInventoryItemAction {
+   font-size: 1.2rem
+ }
```

#### 60. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2097-L2099` → after: `L340-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L340-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L340-L343) · [Before (L2097-L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2097-L2099)

```diff
-   .MatchReportScreen .MatchReportActions {
-     margin-left: 0
-   }
+ .MetaInventoryItemDetail {
+   color: #d2d2d2;
+   font-size: 1.1rem
+ }
```

#### 61. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2101-L2103` → after: `L345-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L345-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L345-L350) · [Before (L2101-L2103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2101-L2103)

```diff
-   .MatchReportScreen .MatchReportExpiredNote {
-     text-align: left
-   }
+ .MetaInventoryProfileRow {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem;
+   max-width: 50rem
+ }
```

#### 62. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2105-L2107` → after: `L352-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L352-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L352-L358) · [Before (L2105-L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2105-L2107)

```diff
-   .MatchReportScreen .MatchReportTitle .MatchReportResult {
-     font-size: 2.4rem
-   }
+ .MetaInventoryProfileRow .MetaInventoryProfileRowTitle {
+   align-items: center;
+   display: flex;
+   font-size: 1.25rem;
+   gap: .5rem;
+   margin: 0
+ }
```

#### 63. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2109-L2111` → after: `L360-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L360-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L360-L392) · [Before (L2109-L2111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2109-L2111)

```diff
-   .MatchReportScreen .PostMatchScoreboard {
-     grid-template-columns: minmax(0, 1fr)
-   }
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
+ ... (17 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2113-L2114` → after: `L394-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L394-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L394-L396) · [Before (L2113-L2114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2113-L2114)

```diff
-   .MatchReportScreen .PostMatchTable th:not(.PostMatchTableName) {
-     white-space: normal
+ @media(hover:hover) {
+   .MetaInventoryProfileRow .MetaInventoryProfileRowLink:hover {
+     transform: scale(1.02)
```

#### 65. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2118-L2125` → after: `L400-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L400-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L400-L402) · [Before (L2118-L2125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2118-L2125)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .MatchReportScreen .MatchReportTitle .MatchReportResult {
-     font-size: 2.4rem
-   }
- 
-   .MatchReportScreen .PostMatchScoreboard {
-     grid-template-columns: minmax(0, 1fr)
-   }
+ .MetaInventoryProfileRow .MetaInventoryProfileRowLink.pad-focused {
+   transform: scale(1.02)
+ }
```

#### 66. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2127-L2129` → after: `L404-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L404-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L404-L406) · [Before (L2127-L2129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2127-L2129)

```diff
-   .MatchReportScreen .PostMatchAdvancedTable,
-   .MatchReportScreen .PostMatchTable {
-     font-size: 1.3rem
+ @media(hover:none) {
+   .MetaInventoryProfileRow .MetaInventoryProfileRowLink:active {
+     transform: scale(1.02)
```

#### 67. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2133-L2136` → after: `L410-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L410-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L410-L412) · [Before (L2133-L2136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2133-L2136)

```diff
- .SavedMatchRow {
-   align-items: stretch;
-   display: flex;
-   gap: .4rem
+ .MetaInventoryProfileRow .MetaInventoryProfileRowLink[data-pressing] {
+   transform: scale(.98);
+   transition: none
```

#### 68. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2139` → after: `L415-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L415-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L415-L417) · [Before (L2139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2139)

```diff
- .SavedMatchRow .MatchHistoryRow {
+ .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowItems {
+   box-sizing: content-box;
+   display: flex;
```

#### 69. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2141` → after: `L419-L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L419-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L419-L424) · [Before (L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2141)

```diff
-   min-width: 0
+   flex-wrap: wrap;
+   gap: .75rem;
+   height: 3.5rem;
+   min-width: 0;
+   overflow: hidden;
+   padding: 0 .4rem .4rem 0
```

#### 70. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2144-L2146` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L427-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L427-L430) · [Before (L2144-L2146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2144-L2146)

```diff
- .SavedMatchRow .SavedMatchRowPlay {
-   color: #ffce5b;
-   font-size: 1.1rem
+ .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowItems .MetaInventoryItemArt {
+   font-size: 2rem;
+   height: 3.5rem;
+   width: 3.5rem
```

#### 71. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2149-L2150` → after: `L433-L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L433-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L433-L438) · [Before (L2149-L2150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2149-L2150)

```diff
- .SavedMatchRow .SavedMatchRowRemove {
-   flex: none
+ .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowMore {
+   align-items: center;
+   display: flex;
+   flex-shrink: 0;
+   font-size: 1.1rem;
+   gap: .5rem
```

#### 72. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2153-L2158` → after: `L441-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L441-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L441-L446) · [Before (L2153-L2158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2153-L2158)

```diff
- @media(pointer:coarse) {
-   .SavedMatchRow .SavedMatchRowRemove {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowMore .MetaInventoryProfileRowNew {
+   background: linear-gradient(125deg, #14924c, #1dd06d);
+   font-size: .95rem;
+   font-weight: 700;
+   padding: .05rem .5rem;
+   white-space: nowrap
```

#### 73. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2161-L2180` → after: `L449-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L449-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L449-L457) · [Before (L2161-L2180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2161-L2180)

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
-   margin: 0;
-   padding: 0;
-   position: relative;
-   text-align: inherit;
-   -webkit-text-decoration: underline dotted;
- ... (4 more removed lines; see GitHub link above)
+ .MetaInventoryGiftPopup {
+   display: flex;
+   flex-direction: column;
+   font-size: 1.25rem;
+   gap: .75rem;
+   max-height: calc(100vh - 5rem - var(--browserNotchTop) - var(--browserNotchBottom));
+   max-height: calc(100dvh - 5rem - var(--browserNotchTop) - var(--browserNotchBottom));
+   min-width: min(80vw, 26rem);
+   white-space: normal
```

#### 74. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2183-L2188` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L460-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L460-L461) · [Before (L2183-L2188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2183-L2188)

```diff
- @media(pointer:coarse) {
-   .PotgTerm:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .MetaInventoryGiftPopup>* {
+   flex-shrink: 0
```

#### 75. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2191-L2193` → after: `L464-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L464-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L464-L469) · [Before (L2191-L2193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2191-L2193)

```diff
- .PotgTerm:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: 2px
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupFriends {
+   flex-shrink: 1;
+   margin: -.75rem 0 -.75rem -1.1rem;
+   min-height: 0;
+   overflow-y: auto;
+   width: auto
```

#### 76. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2196-L2202` → after: `L472-L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L472-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L472-L474) · [Before (L2196-L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2196-L2202)

```diff
- @keyframes rainbowShimmer {
-   0% {
-     transform: translateX(0)
-   }
- 
-   to {
-     transform: translateX(88.88889%)
+ @media(pointer:coarse) {
+   .MetaInventoryGiftPopup .MetaInventoryGiftPopupFriends {
+     margin-bottom: 0
```

#### 77. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2206-L2209` → after: `L478-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L478-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L478-L482) · [Before (L2206-L2209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2206-L2209)

```diff
- @keyframes rainbowShimmerPosition {
-   to {
-     background-position: -200% 0
-   }
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupFriends .PlayerRow {
+   box-sizing: border-box;
+   flex-shrink: 0;
+   overflow: hidden;
+   padding: 2.35rem 0 1.45rem 1.1rem
```

#### 78. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2212-L2219` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L485-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L485-L486) · [Before (L2212-L2219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2212-L2219)

```diff
- @keyframes fadeIn {
-   0% {
-     opacity: 0
-   }
- 
-   to {
-     opacity: 1
-   }
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupFriends .PlayerRow+.PlayerRow {
+   margin-top: -3.8rem
```

#### 79. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2222-L2235` → after: `L489-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L489-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L489-L493) · [Before (L2222-L2235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2222-L2235)

```diff
- @keyframes fadeInScaleUp {
-   0% {
-     opacity: 0;
-     transform: scale(.6)
-   }
- 
-   50% {
-     opacity: 1;
-     transform: scale(1.1)
-   }
- 
-   to {
-     opacity: 1;
-     transform: scale(1)
+ @media(pointer:coarse) {
+   .MetaInventoryGiftPopup .MetaInventoryGiftPopupFriends .PlayerRow .PlayerRowActions .NewButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
```

#### 80. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2239-L2248` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L497-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L497-L498) · [Before (L2239-L2248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2239-L2248)

```diff
- @keyframes fadeInScaleUpNoOversize {
-   0% {
-     opacity: 0;
-     transform: scale(.8)
-   }
- 
-   to {
-     opacity: 1;
-     transform: scale(1)
-   }
+ .MetaInventoryGiftPopup .PopupHeader {
+   margin-bottom: 0
```

#### 81. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2251-L2270` → after: `L501-L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L501-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L501-L504) · [Before (L2251-L2270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2251-L2270)

```diff
- @keyframes shake {
-   0% {
-     rotate: 3deg
-   }
- 
-   5% {
-     rotate: -2deg
-   }
- 
-   10% {
-     rotate: 2deg
-   }
- 
-   15% {
-     rotate: -3deg
-   }
- ... (4 more removed lines; see GitHub link above)
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupItem {
+   align-items: center;
+   display: flex;
+   gap: 1rem
```

#### 82. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2273-L2280` → after: `L507-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L507-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L507-L510) · [Before (L2273-L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2273-L2280)

```diff
- @keyframes loadingShimmer {
-   0% {
-     transform: translateX(-66.6666666667%)
-   }
- 
-   to {
-     transform: none
-   }
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupName {
+   align-items: center;
+   display: flex;
+   gap: .5rem
```

#### 83. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2283-L2292` → after: `L513-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L513-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L513-L515) · [Before (L2283-L2292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2283-L2292)

```diff
- @keyframes topRightStackIn {
-   0% {
-     opacity: 0;
-     transform: translateX(1.5rem)
-   }
- 
-   to {
-     opacity: 1;
-     transform: translateX(0)
-   }
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupName .MetaInventoryGiftPopupInput {
+   flex: 1 1;
+   min-width: 0
```

#### 84. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2295-L2305` → after: `L518-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L518-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L518-L523) · [Before (L2295-L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2295-L2305)

```diff
- .PlayerProfilePrivacyRow {
-   align-items: center;
-   box-sizing: border-box;
-   cursor: pointer;
-   display: flex;
-   gap: .85rem;
-   max-width: 50rem;
-   min-height: 3.9rem;
-   padding: 0 .85rem;
-   text-align: left;
-   width: 100%
+ @media(pointer:coarse) {
+   .MetaInventoryGiftPopup .MetaInventoryGiftPopupName>.NewButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 85. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2308-L2311` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L526-L527) · [Before (L2308-L2311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2308-L2311)

```diff
- @media(hover:hover) {
-   .PlayerProfilePrivacyRow:hover {
-     --boxBackground: #394980
-   }
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupName.MetaInventoryGiftPopupNamePicker {
+   align-items: flex-start
```

#### 86. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2314-L2315` → after: `L530-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L530-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L530-L532) · [Before (L2314-L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2314-L2315)

```diff
- .PlayerProfilePrivacyRow.pad-focused {
-   --boxBackground: #394980
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupName .MetaInventoryGiftPopupPicker {
+   flex: 1 1;
+   min-width: 0
```

#### 87. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2318-L2321` → after: `L535-L537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L535-L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L535-L537) · [Before (L2318-L2321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2318-L2321)

```diff
- @media(hover:none) {
-   .PlayerProfilePrivacyRow:active {
-     --boxBackground: #394980
-   }
+ .MetaInventoryGiftPopup .MetaInventoryGiftPopupError {
+   color: #f39898;
+   font-size: 1.1rem
```

#### 88. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2324-L2326` → after: `L540-L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L540-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L540-L548) · [Before (L2324-L2326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2324-L2326)

```diff
- .PlayerProfilePrivacyRow:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: -2px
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

#### 89. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2329` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L551-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L551-L552) · [Before (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2329)

```diff
- .PlayerProfilePrivacyRow .PlayerProfilePrivacyRowIcon {
+ .MetaInventoryAddedLine,
+ .MetaInventoryOwnedLine {
```

#### 90. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2331` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L554) · [Before (L2331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2331)

```diff
-   color: #ffb914;
+   color: #82b3f5;
```

#### 91. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2333-L2337` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L556-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L556-L557) · [Before (L2333-L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2333-L2337)

```diff
-   flex-shrink: 0;
-   font-size: 1.2rem;
-   height: 2.5rem;
-   justify-content: center;
-   width: 2.5rem
+   font-size: .9rem;
+   gap: .4rem
```

#### 92. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2340` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L560-L561) · [Before (L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2340)

```diff
- .PlayerProfilePrivacyRow .PlayerProfilePrivacyRowText {
+ .MetaInventoryTutorialText {
+   align-items: flex-start;
```

#### 93. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2342-L2345` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L563) · [Before (L2342-L2345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2342-L2345)

```diff
-   flex: 1 1;
-   flex-direction: column;
-   min-width: 0;
-   padding: .7rem 0
+   gap: .5rem
```

#### 94. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2348-L2350` → after: `L566-L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L566-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L566-L568) · [Before (L2348-L2350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2348-L2350)

```diff
- .PlayerProfilePrivacyRow .PlayerProfilePrivacyRowText .PlayerProfilePrivacyRowSubtitle {
-   color: #d2d2d2;
-   font-size: .85rem
+ .MetaInventoryTutorialText .ItemsIcon {
+   height: 1.5rem;
+   width: 1.5rem
```

#### 95. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2353-L2355` → after: `L571-L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L571-L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L571-L574) · [Before (L2353-L2355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2353-L2355)

```diff
- .PlayerProfilePrivacyRow .PlayerProfilePrivacyRowArrow {
-   color: #d2d2d2;
-   flex-shrink: 0
+ .MetaInventoryTutorialIcon {
+   height: 4rem;
+   margin: 0 auto;
+   width: 4rem
```

#### 96. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2358-L2359` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L577) · [Before (L2358-L2359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2358-L2359)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup {
-   align-items: stretch;
+ .tooltip-container.TutorialStep {
```

#### 97. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2362` → after: `L580-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L580-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L580-L583) · [Before (L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2362)

```diff
-   max-width: min(90vw, 40rem)
+   font-size: 1rem;
+   gap: .6rem;
+   max-width: 18rem;
+   padding: .6rem .75rem
```

#### 98. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2365-L2368` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L586-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L586-L587) · [Before (L2365-L2368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2365-L2368)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .PromptGenericPopup.PlayerProfilePrivacyPopup {
-     max-width: min(90vw, 52rem)
-   }
+ .tooltip-container.TutorialStep .TutorialStepText {
+   text-align: center
```

#### 99. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2371-L2375` → after: `L590-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L590-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L590-L601) · [Before (L2371-L2375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2371-L2375)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections {
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   padding-top: .5rem
+ .tooltip-container.TutorialStep .TutorialStepText .TutorialStepList {
+   margin: .4rem 0;
+   padding-left: 1.4rem;
+   text-align: left
+ }
+ 
+ .tooltip-container.TutorialStep .TutorialStepText p {
+   margin: 0 0 .4rem
+ }
+ 
+ .tooltip-container.TutorialStep .TutorialStepText p:last-child {
+   margin-bottom: 0
```

#### 100. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2378-L2379` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L604) · [Before (L2378-L2379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2378-L2379)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacyHeading {
-   border-top: 1px solid hsla(0, 0%, 96%, .1);
+ .tooltip-container.TutorialStep .TutorialStepButtons {
```

#### 101. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2381-L2384` → after: `L606-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L606-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L606-L607) · [Before (L2381-L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2381-L2384)

```diff
-   flex-direction: column;
-   gap: .2rem;
-   padding-top: 1rem;
-   text-align: start
+   gap: .5rem;
+   justify-content: center
```

#### 102. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2387-L2389` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L610-L611) · [Before (L2387-L2389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2387-L2389)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacyHeading .PlayerProfilePrivacyHeadingSubtitle {
-   color: #d2d2d2;
-   font-size: .85rem
+ .tooltip-container.TutorialStep .TutorialStepButtons .TutorialStepButton {
+   font-size: .9rem
```

#### 103. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2392-L2394` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L614-L615) · [Before (L2392-L2394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2392-L2394)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacySectionLabel {
-   font-size: 1.25rem;
-   text-align: start
+ .tooltip-container.TutorialStep .TutorialStepButtons .TutorialStepButton .ButtonBody {
+   padding: .35rem .8rem
```

#### 104. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2397-L2401` → after: `L618-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L618-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L618-L622) · [Before (L2397-L2401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2397-L2401)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacySectionNote {
-   color: #d2d2d2;
-   font-size: .85rem;
-   margin-top: -.3rem;
-   text-align: start
+ .TutorialCentreBackdrop,
+ .TutorialSpotlightBackdrop {
+   background-color: rgba(23, 29, 51, .6);
+   position: fixed;
+   z-index: 3999
```

#### 105. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2404-L2405` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L625-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L625-L626) · [Before (L2404-L2405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2404-L2405)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacySection {
-   align-items: stretch;
+ .TutorialCentreBackdrop {
+   align-items: center;
```

#### 106. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2407-L2408` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L628-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L628-L629) · [Before (L2407-L2408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2407-L2408)

```diff
-   flex-direction: column;
-   gap: .4rem
+   inset: 0;
+   justify-content: center
```

#### 107. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2411-L2416` → after: `L632-L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L632-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L632-L640) · [Before (L2411-L2416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2411-L2416)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacySection .SegmentedToggle {
-   display: grid;
-   font-size: 1.25rem;
-   grid-auto-columns: minmax(0, 1fr);
-   grid-auto-flow: column;
-   min-width: 0
+ .TutorialCentreBackdrop .tooltip-container.TutorialStep.TutorialCentreStep {
+   box-sizing: border-box;
+   font-size: 1.3rem;
+   gap: 1rem;
+   max-height: 90vh;
+   max-width: none;
+   overflow-y: auto;
+   padding: 1.25rem 1.5rem;
+   width: min(32rem, 90vw)
```

#### 108. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2419-L2422` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L643-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L643-L644) · [Before (L2419-L2422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2419-L2422)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacySection .SegmentedToggle .SegmentedToggleOption {
-   min-width: 0;
-   overflow-wrap: anywhere;
-   padding-inline: .4em
+ .TutorialCentreBackdrop .tooltip-container.TutorialStep.TutorialCentreStep .TutorialStepButtons .TutorialStepButton {
+   font-size: 1.1rem
```

#### 109. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L2425-L2430` → after: `L647-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L647-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/182.css#L647-L648) · [Before (L2425-L2430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/182.css#L2425-L2430)

```diff
- @media(max-width:480px) {
-   .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacySection.PlayerProfilePrivacySectionLongOptions .SegmentedToggle .SegmentedToggleOption {
-     font-size: 1rem;
-     min-height: 2.35rem;
-     padding-inline: .2em
-   }
+ .TutorialCentreBackdrop .tooltip-container.TutorialStep.TutorialCentreStep .TutorialStepButtons .TutorialStepButton .ButtonBody {
+   padding: .5rem 1.2rem
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/186.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/186.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215f)

#### 1. `bundles/preprod.bloxd.io/chunks/css/186.css` (Changed code · before: `L203` → after: `L100-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215fR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215f) · [After (L100-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/186.css#L100-L205) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/186.css#L203)

```diff
- .FriendsFeedFilter {
+ .PlayerProfileFriendsFeed {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem;
+   max-width: 50rem
+ }
+ 
+ .PlayerProfileFriendsFeed .PlayerProfileFriendsFeedMore {
+   align-self: flex-start
+ }
+ 
+ .PlayerProfileFriendsFeed .PlayerProfileFriendsFeedSeeAll {
+   align-self: flex-start;
+   color: #82b3f5;
+   font-size: .9rem;
+   margin-top: -.35rem;
+ ... (90 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/186.css` (Changed code · before: `L209` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215fR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215f) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/186.css#L216) · [Before (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/186.css#L209)

```diff
-   .FriendsFeedFilter:before {
+   .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowHead[href]:before {
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/186.css` (Changed code · before: `L211` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215fR218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215f) · [After (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/186.css#L218) · [Before (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/186.css#L211)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: max(-1*0.75rem, min(0px, (100% - 44px)/2)) max(.6rem/-2, min(0px, (100% - 44px)/2)) max(-1*0.75rem, min(min(0px, (100% - 44px)/2), 100% - 44px - max(-1 * .75rem, min(0px, (100% - 44px)/2))));
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/186.css` (Changed code · before: `L216-L232` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215fR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215f) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/186.css#L223) · [Before (L216-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/186.css#L216-L232)

```diff
- .FriendsFeedFilter .FriendsFeedFilterCaret {
-   margin-left: .5em
- }
- 
- .FriendsFeedFilter .FriendsFeedFilterMenu {
-   color: #fff;
-   display: flex;
-   flex-direction: column;
-   min-width: 15rem;
-   padding: .4rem 0;
-   position: absolute;
-   right: 0;
-   top: calc(100% + .5rem);
-   z-index: 2
- }
- 
- ... (1 more removed lines; see GitHub link above)
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/186.css` (Changed code · before: `L234-L236` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215fR225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215f) · [After (L225-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/186.css#L225-L226) · [Before (L234-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/186.css#L234-L236)

```diff
-   box-sizing: border-box;
-   cursor: pointer;
-   display: flex;
+   display: flex;
+   flex-shrink: 0;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/186.css` (Changed code · before: `L238-L312` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215fR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215f) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/186.css#L228) · [Before (L238-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/186.css#L238-L312)

```diff
-   gap: .75rem;
-   min-height: 2.75rem;
-   padding: .5rem 1rem;
-   white-space: nowrap
- }
- 
- @media(hover:hover) {
-   .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry:hover {
-     background-color: #3c4b68;
-     color: #ffb914
-   }
- }
- 
- .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry.pad-focused {
-   background-color: #3c4b68;
-   color: #ffb914
- ... (59 more removed lines; see GitHub link above)
+   height: 2.025rem;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/186.css` (Changed code · before: `L317` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215fR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215f) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/186.css#L233) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/186.css#L317)

```diff
- .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-played {
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-played {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/186.css` (Changed code · before: `L321` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215fR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215f) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/186.css#L237) · [Before (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/186.css#L321)

```diff
- .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-achievements {
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-achievements {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/186.css` (Changed code · before: `L325` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215fR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215f) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/186.css#L241) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/186.css#L325)

```diff
- .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-published {
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-published {
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/186.css` (Changed code · before: `L329` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215fR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215f) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/186.css#L245) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/186.css#L329)

```diff
- .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-streakMilestone {
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-streakMilestone {
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/186.css` (Changed code · before: `L333` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215fR249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-22dd0ecd6fc01786ba5b3c969a15287e22ac81c77f7021e4b396833629d2215f) · [After (L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/186.css#L249) · [Before (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/186.css#L333)

```diff
- .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-streakLost {
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-streakLost {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/187.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/187.css` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7)

#### 1. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L1-L100` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/187.css#L1) · [Before (L1-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/187.css#L1-L100)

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
- ... (84 more removed lines; see GitHub link above)
+ .ProfileMatchList {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L107-L111` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/187.css#L8-L12) · [Before (L107-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/187.css#L107-L111)

```diff
- .PlayerProfileFriendsFeed .PlayerProfileFriendsFeedMore {
-   align-self: flex-start
- }
- 
- .PlayerProfileFriendsFeed .PlayerProfileFriendsFeedSeeAll {
+ .ProfileMatchList .ProfileMatchListTitle {
+   font-size: 1.25rem
+ }
+ 
+ .ProfileMatchList .ProfileMatchListSeeMore {
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L312` → after: `L21-L847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L21-L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/187.css#L21-L847) · [Before (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/187.css#L312)

```diff
-   font-weight: 800;
+   font-size: .95rem;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   padding: 0;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit
+ }
+ 
+ @media(pointer:coarse) {
+   .ProfileMatchList .ProfileMatchListSeeMore {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
+ ... (811 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L319` → after: `L854-L855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L854-L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/187.css#L854-L855) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/187.css#L319)

```diff
-   text-decoration: underline;
+   -webkit-text-decoration: underline dotted;
+   text-decoration: underline dotted;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L321` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L857-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/187.css#L857-L858) · [Before (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/187.css#L321)

```diff
-   text-transform: inherit
+   text-transform: inherit;
+   text-underline-offset: .2em
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L325` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/187.css#L862) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/187.css#L325)

```diff
-   .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowText .PlayerProfileFriendsFeedAchievementMore:before {
+   .PotgTerm:before {
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L327` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/187.css#L864) · [Before (L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/187.css#L327)

```diff
-     inset: max(-1*0.75rem, min(0px, (100% - 44px)/2)) max(.5em/-2, min(0px, (100% - 44px)/2)) max(-1*0.75rem, min(min(0px, (100% - 44px)/2), 100% - 44px - max(-1 * .75rem, min(0px, (100% - 44px)/2))));
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L332-L368` → after: `L869-L979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L869-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/187.css#L869-L979) · [Before (L332-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/187.css#L332-L368)

```diff
- @media(hover:hover) {
-   .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowText .PlayerProfileFriendsFeedAchievementMore:hover {
-     color: #fff
-   }
- }
- 
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowText .PlayerProfileFriendsFeedAchievementMore.pad-focused {
-   color: #fff
- }
- 
- @media(hover:none) {
-   .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowText .PlayerProfileFriendsFeedAchievementMore:active {
-     color: #fff
-   }
- }
- 
- ... (21 more removed lines; see GitHub link above)
+ .PotgTerm:focus-visible {
+   outline: 2px solid #ffb914;
+   outline-offset: 2px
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
+ 
+ @keyframes rainbowShimmerPosition {
+ ... (95 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L371-L426` → after: `L982-L1017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L982-L1017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/187.css#L982-L1017) · [Before (L371-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/187.css#L371-L426)

```diff
-   list-style: none;
-   margin: 0;
-   padding: 0 0 .6rem 4.725rem
- }
- 
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementItem {
-   align-items: center;
-   display: flex;
-   gap: .6rem
- }
- 
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementItem .AchievementIcon {
-   flex-shrink: 0;
-   font-size: .8rem
- }
- 
- ... (40 more removed lines; see GitHub link above)
+   isolation: isolate;
+   min-height: 100%
+ }
+ 
+ .MatchListPage .MatchListPageBackground {
+   background-color: #1d2540;
+   inset: 0;
+   overflow: hidden;
+   pointer-events: none;
+   position: absolute;
+   z-index: -1
+ }
+ 
+ .MatchListPage .MatchListPageBackground .MatchListPageBackgroundTexture {
+   -ms-interpolation-mode: nearest-neighbor;
+   background-position: 50%;
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L430` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R1021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/187.css#L1021) · [Before (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/187.css#L430)

```diff
-   .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementMore .PlayerProfileFriendsFeedRowAchievementMoreButton:before {
+   .MatchListPage .MatchListPageHeader .BackButton:before {
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L432` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/187.css#L1023) · [Before (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/187.css#L432)

```diff
-     inset: max(-1*1rem, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2) max(-1*0.75rem, min(min(0px, (100% - 44px)/2), 100% - 44px - max(-1 * 1rem, min(0px, (100% - 44px)/2))));
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L437-L473` → after: `L1028-L1067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L1028-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/187.css#L1028-L1067) · [Before (L437-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/187.css#L437-L473)

```diff
- @media(hover:hover) {
-   .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementMore .PlayerProfileFriendsFeedRowAchievementMoreButton:hover {
-     color: #fff
-   }
- }
- 
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementMore .PlayerProfileFriendsFeedRowAchievementMoreButton.pad-focused {
-   color: #fff
- }
- 
- @media(hover:none) {
-   .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementMore .PlayerProfileFriendsFeedRowAchievementMoreButton:active {
-     color: #fff
-   }
- }
- 
- ... (21 more removed lines; see GitHub link above)
+ .MatchListPage .MatchListPageBody {
+   align-self: center;
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   gap: 1.5rem;
+   max-width: 50rem;
+   padding: 0 1.5rem 2rem;
+   width: 100%
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MatchListPage .MatchListPageBody {
+     padding: 0 .75rem 1.5rem
+   }
+ }
+ ... (24 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/195.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/195.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5)

#### 1. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L1-L3` → after: `L1-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L1-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/195.css#L1-L8) · [Before (L1-L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/195.css#L1-L3)

```diff
- .WorldCodeAiExternalLink {
-   text-decoration: underline;
-   white-space: nowrap
+ .AuthCallback {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   height: 100vh;
+   height: 100dvh;
+   justify-content: center;
+   width: 100vw
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/198.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/198.css` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751c)

#### 1. `bundles/preprod.bloxd.io/chunks/css/198.css` (Changed code · before: `L1-L2` → after: `L1-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751cR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751c) · [After (L1-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/198.css#L1-L15) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/198.css#L1-L2)

```diff
- .ShaderPackBrowse {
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

#### 2. `bundles/preprod.bloxd.io/chunks/css/198.css` (Changed code · before: `L5-L23` → after: `L99-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751cR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751c) · [After (L99-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/198.css#L99-L115) · [Before (L5-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/198.css#L5-L23)

```diff
-   gap: .5rem;
-   padding-bottom: 1rem;
-   width: 100%
- }
- 
- .ShaderPackBrowse .BackButton {
-   font-size: 2rem;
-   padding-left: .3rem
- }
- 
- .ShaderPackBrowse .ShaderPackBrowseHeader {
-   background-color: rgba(57, 73, 128, .4);
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   padding: .5rem .75rem
- ... (3 more removed lines; see GitHub link above)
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
+   white-space: pre-wrap
+ }
+ 
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/198.css` (Changed code · before: `L26-L27` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751cR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751c) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/198.css#L118) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/198.css#L26-L27)

```diff
-   flex-wrap: wrap;
-   font-size: 1.2rem;
+   font-size: 1.1rem;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/198.css` (Changed code · before: `L31-L378` → after: `L122-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751cR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751c) · [After (L122-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/198.css#L122-L131) · [Before (L31-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/198.css#L31-L378)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs {
-   display: flex;
-   gap: .5rem
- }
- 
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs .ShaderPackBrowseSort .BloxdDropdownControl {
-   align-items: center;
-   background-color: transparent;
-   background-image: none;
-   border: max(min(4px, .15em), 2px) solid #d2d2d2;
-   box-shadow: none;
-   color: #d2d2d2;
-   cursor: pointer;
-   display: flex;
-   font-weight: inherit;
-   gap: .3em;
- ... (332 more removed lines; see GitHub link above)
+ .ShaderPackCategory .ShaderPackSummary .ShaderPackStatus.Ready {
+   color: #1dd06d
+ }
+ 
+ .ShaderPackCategory .ShaderPackSummary .ShaderPackStatus.Failed {
+   color: #f39898
+ }
+ 
+ .ShaderPackCategory .ShaderPackSummary .ShaderPackStatus.NotEveryBrowser,
+ .ShaderPackCategory .ShaderPackSummary .ShaderPackStatus.OffInStrict {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/198.css` (Changed code · before: `L382-L439` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751cR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751c) · [After (L135-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/198.css#L135-L137) · [Before (L382-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/198.css#L382-L439)

```diff
- .ShaderPackCard .ShaderPackCardStats {
-   display: flex;
-   gap: .4rem;
-   pointer-events: none;
-   position: absolute;
-   right: 0;
-   top: 0
- }
- 
- .ShaderPackCard .ShaderPackCardStats .LikeButton {
-   pointer-events: auto
- }
- 
- .ShaderPackCard .ShaderPackCardStats .LikeButton,
- .ShaderPackCard .ShaderPackCardStats .ShaderPackCardUses {
-   box-sizing: border-box;
- ... (42 more removed lines; see GitHub link above)
+ .ShaderPackHelpLink {
+   color: #ffb914;
+   text-decoration: underline
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/198.css` (Changed code · before: `L541-L542` → after: `L239-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751cR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751c) · [After (L239-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/198.css#L239-L294) · [Before (L541-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/198.css#L541-L542)

```diff
- .ShaderPackViewPicker {
-   display: flex;
+ .ShaderPackDropZone {
+   border: 1px solid #ffb914;
+   box-sizing: border-box;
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
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/198.css` (Changed code · before: `L544-L579` → after: `L296-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751cR296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-739307d7a74f02804ba2c3b3aac0bf09ae06c053da884fca3bdb07f40eb3751c) · [After (L296-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/198.css#L296-L311) · [Before (L544-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/198.css#L544-L579)

```diff
-   min-width: 0;
-   overflow-x: auto
- }
- 
- .ShaderPackViewPicker .ShaderPackViewOption {
-   aspect-ratio: 16/9;
-   background-color: #394980;
-   border: .15rem solid transparent;
-   color: inherit;
-   cursor: pointer;
-   flex-shrink: 0;
-   font: inherit;
-   padding: 0;
-   position: relative;
-   width: 7rem
- }
- ... (20 more removed lines; see GitHub link above)
+   list-style: none;
+   margin: 0;
+   overflow-wrap: anywhere;
+   padding: 0
+ }
+ 
+ .ShaderPackDiagnostics .ShaderPackDiagnosticLocation {
+   color: #ffb914;
+   font-family: monospace;
+   margin-right: .5rem
+ }
+ 
+ .ShaderPackDiagnostics .ShaderPackDiagnosticVariants {
+   color: #adadad;
+   margin-left: .5rem
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/210.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/210.css` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56)

#### 1. `bundles/preprod.bloxd.io/chunks/css/210.css` (Changed code · before: `L1-L7` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/210.css#L1) · [Before (L1-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/210.css#L1-L7)

```diff
- .ControlsContainer {
-   margin-bottom: 2rem;
-   margin-top: 2rem
- }
- 
- .ControlsContainer,
- .ControlsContainer .ControlsSection {
+ .ShaderPackInformation {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/210.css` (Changed code · before: `L13-L19` → after: `L87-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56) · [After (L87-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/210.css#L87-L338) · [Before (L13-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/210.css#L13-L19)

```diff
- .ControlsContainer .ControlsSection .ControlsSectionHeader {
-   align-items: center;
-   cursor: pointer;
-   display: flex;
-   justify-content: space-between;
-   margin-top: 1rem;
-   padding: .4rem .2rem;
+ .ShaderPackInformation .ShaderPackInformationActions .ShaderPackInformationLike {
+   box-sizing: border-box;
+   height: 2.6rem;
+   padding: 0 .6rem
+ }
+ 
+ .ShaderPackInformation .ShaderPackInformationActions .ShaderPackUse {
+   align-items: flex-end;
+   display: flex;
+   flex-direction: column;
+   font-size: 1.2rem;
+   gap: .3rem
+ }
+ 
+ .ShaderPackInformation .ShaderPackInformationActions .ShaderPackUse .ShaderPackUseNote {
+   color: #adadad;
+ ... (236 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/210.css` (Changed code · before: `L24-L73` → after: `L343-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56) · [After (L343-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/210.css#L343-L371) · [Before (L24-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/210.css#L24-L73)

```diff
- @media(hover:hover) {
-   .ControlsContainer .ControlsSection .ControlsSectionHeader:hover .ControlsSectionTitle {
-     color: #ffb914
-   }
- }
- 
- .ControlsContainer .ControlsSection .ControlsSectionHeader.pad-focused .ControlsSectionTitle {
-   color: #ffb914
- }
- 
- @media(hover:none) {
-   .ControlsContainer .ControlsSection .ControlsSectionHeader:active .ControlsSectionTitle {
-     color: #ffb914
-   }
- }
- 
- ... (34 more removed lines; see GitHub link above)
+ .ShaderPackPreviews .ShaderPackCompare .ShaderPackCompareLine,
+ .ShaderPackPreviews .ShaderPackCompare .ShaderPackComparePack {
+   left: 0;
+   position: absolute;
+   top: 0
+ }
+ 
+ .ShaderPackPreviews .ShaderPackCompare .ShaderPackCompareLine {
+   background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 0 0/33.3333333333% 100% repeat-x;
+   clip-path: inset(0 calc(100% - var(--split) - var(--line)/2) 0 0);
+   height: 100%;
+   pointer-events: none;
+   width: 100%
+ }
+ 
+ .ShaderPackPreviews .ShaderPackCompare .ShaderPackCompareBaseline {
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/210.css` (Changed code · before: `L77-L338` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56) · [After (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/210.css#L375) · [Before (L77-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/210.css#L77-L338)

```diff
- .ControlsContainer .ControlRow .ControlRowInner .ControlName {
-   align-items: center;
-   display: flex;
-   justify-self: flex-start;
-   margin-top: .2rem;
-   padding-right: 2rem
- }
- 
- .ControlsContainer .ControlRow .ControlRowInner .ControlName .ControlPadGlyph {
-   color: #f6f6f6;
-   flex-shrink: 0;
-   margin-left: .5rem
- }
- 
- .ControlsContainer .ControlRow .ControlRowInner .ControlBindingsContainer {
-   align-items: flex-end;
- ... (246 more removed lines; see GitHub link above)
+ .ShaderPackPreviews .ShaderPackPreviewStage .ShaderPackStageButton {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/210.css` (Changed code · before: `L341` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56) · [After (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/210.css#L378) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/210.css#L341)

```diff
-   box-sizing: content-box;
+   bottom: 0;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/210.css` (Changed code · before: `L344-L493` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56) · [After (L463-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/210.css#L463-L464) · [Before (L344-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/210.css#L344-L493)

```diff
-   cursor: pointer;
-   display: flex;
-   flex: 1 1;
-   font: inherit;
-   font-size: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   min-height: 40px;
-   min-width: 0;
-   overflow-wrap: anywhere;
-   padding: 0;
-   text-align: inherit;
-   text-align: left;
-   text-shadow: inherit;
-   text-transform: inherit
- ... (134 more removed lines; see GitHub link above)
+   flex: none;
+   font-size: 4.5cqw;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/210.css` (Changed code · before: `L640-L686` → after: `L467-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56R467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56) · [After (L467-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/210.css#L467-L472) · [Before (L640-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/210.css#L640-L686)

```diff
-   pointer-events: none
- }
- 
- .HudEditorScroll .SettingBoxGroup {
-   display: flex;
-   flex-direction: column;
-   gap: 0
- }
- 
- .HudEditorScroll .SettingBoxGroup>.SettingBox {
-   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12)
- }
- 
- .HudEditorScroll .SettingBoxGroup>.SettingBox:first-of-type {
-   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12), inset 0 .15rem 0 0 hsla(0, 0%, 96%, .12)
- }
- ... (31 more removed lines; see GitHub link above)
+   padding: .2em .6em;
+   text-align: center;
+   text-transform: uppercase;
+   transform: rotate(var(--diagonal));
+   white-space: nowrap;
+   width: 150cqw
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/210.css` (Changed code · before: `L788-L789` → after: `L574-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56) · [After (L574-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/210.css#L574-L605) · [Before (L788-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/210.css#L788-L789)

```diff
- .HudPreviewBox {
-   display: flex;
+ .ShaderPackViewPicker {
+   display: flex;
+   gap: .4rem;
+   min-width: 0;
+   overflow-x: auto
+ }
+ 
+ .ShaderPackViewPicker .ShaderPackViewOption {
+   aspect-ratio: 16/9;
+   background-color: #394980;
+   border: .15rem solid transparent;
+   color: inherit;
+   cursor: pointer;
+   flex-shrink: 0;
+   font: inherit;
+   padding: 0;
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/210.css` (Changed code · before: `L823-L1120` → after: `L610-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-11ea0daf33018c5b8883d3b341f1c6cc77fce7fde6f45222cfe0450e8419af56) · [After (L610-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/210.css#L610-L612) · [Before (L823-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/210.css#L823-L1120)

```diff
- .HudPreviewBox .HudPreviewStage .HudPreviewOverlay .HudPreviewHandle {
-   cursor: grab;
-   position: absolute;
-   touch-action: none
- }
- 
- .HudPreviewBox .HudPreviewStage .HudPreviewOverlay .HudPreviewLockBadge {
-   align-items: center;
-   background: #ffb914;
-   color: #2e3a66;
-   display: flex;
-   font-size: 9px;
-   height: 16px;
-   justify-content: center;
-   pointer-events: none;
-   position: absolute;
- ... (282 more removed lines; see GitHub link above)
+ .ShaderPackViewPicker .ShaderPackViewOption.Selected {
+   border-color: #ffb914
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/211.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/211.css` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38)

#### 1. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L1` → after: `L1-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L1-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L1-L7) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L1)

```diff
- .PlayerProfileAchievements {
+ .ControlsContainer {
+   margin-bottom: 2rem;
+   margin-top: 2rem
+ }
+ 
+ .ControlsContainer,
+ .ControlsContainer .ControlsSection {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L5-L22` → after: `L293-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L293-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L293-L316) · [Before (L5-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L5-L22)

```diff
-   max-width: 32rem
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsTitle {
-   font-size: 1.25rem;
-   margin: 0
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsLoading {
-   background-color: rgba(57, 73, 128, .4);
-   height: 2.6rem
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsNote {
-   color: #d2d2d2
- }
- ... (2 more removed lines; see GitHub link above)
+   justify-content: space-between
+ }
+ 
+ .HudLayoutSettings .HudElementNote {
+   align-items: center;
+   color: #d2d2d2;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: 1rem;
+   gap: .5rem
+ }
+ 
+ .HudLayoutSettings .HudElementNote>span {
+   flex-basis: 100%
+ }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L25-L91` → after: `L319-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L319-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L319-L338) · [Before (L25-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L25-L91)

```diff
-   gap: .75rem
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .AchievementLevelChip {
-   align-self: flex-start
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsClaim {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem 1rem
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsClaim .PlayerProfileAchievementsClaimButton {
-   font-size: .9rem
- ... (51 more removed lines; see GitHub link above)
+   gap: .25rem;
+   padding: .25rem .5rem .25rem 1rem
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox.Child {
+   padding-left: 2.25rem
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox.Grandchild {
+   padding-left: 3.5rem
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox .HudElementRowHead {
+   align-items: center;
+   display: flex;
+   gap: .5rem
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L96` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L343) · [Before (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L96)

```diff
-   color: #d2d2d2;
+   color: #fff;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L99` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L348) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L99)

```diff
-   font-size: .9rem;
+   font-size: inherit;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L102` → after: `L351-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L351-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L351-L354) · [Before (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L102)

```diff
-   margin: -.35rem 0 0;
+   margin: 0;
+   min-height: 40px;
+   min-width: 0;
+   overflow-wrap: anywhere;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L110-L173` → after: `L362-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L362-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L362-L366) · [Before (L110-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L110-L173)

```diff
- @media(hover:hover) {
- 
-   .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsMore:hover,
-   .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsSeeAll:hover {
-     color: #fff;
-     text-decoration: underline
-   }
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsMore.pad-focused,
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsSeeAll.pad-focused {
-   color: #fff;
-   text-decoration: underline
- }
- 
- @media(hover:none) {
- ... (48 more removed lines; see GitHub link above)
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox .HudElementRowHead .HudElementRowName .HudElementRowLabel {
+   min-width: 0
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox .HudElementRowHead .HudElementRowName .HudElementRowSize {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L175-L179` → after: `L368-L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L368-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L368-L420) · [Before (L175-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L175-L179)

```diff
-   font-size: .85rem;
-   margin-right: .3rem
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsRecent .RecentAchievementButton {
+   font-weight: 600;
+   white-space: nowrap
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox .HudElementRowHead .HudElementRowName .HudElementRowChevron {
+   color: #ffce5b;
+   display: inline-block;
+   transform: rotate(-90deg);
+   transition: transform .2s
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox .HudElementRowHead .HudElementRowName[aria-expanded=true] .HudElementRowChevron {
+   transform: none
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox .HudElementRowHead .HudElementRowIcon {
+ ... (37 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L197-L203` → after: `L443-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L443-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L443-L460) · [Before (L197-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L197-L203)

```diff
-   .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsRecent .RecentAchievementButton:hover {
-     filter: brightness(1.15)
-   }
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsRecent .RecentAchievementButton.pad-focused {
-   filter: brightness(1.15)
+ 
+   .FeaturedSettingsEntry.SettingBox:hover .FeaturedSettingsEntryChevron,
+   .FeaturedSettingsEntry.SettingBox:hover .FeaturedSettingsEntryIcon,
+   .FeaturedSettingsEntry.SettingBox:hover .FeaturedSettingsEntryText .FeaturedSettingsEntryTitle,
+   .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox:hover .FeaturedSettingsEntryChevron,
+   .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox:hover .FeaturedSettingsEntryIcon,
+   .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox:hover .FeaturedSettingsEntryText .FeaturedSettingsEntryTitle {
+     color: #ffb914
+   }
+ }
+ 
+ .FeaturedSettingsEntry.SettingBox.pad-focused .FeaturedSettingsEntryChevron,
+ .FeaturedSettingsEntry.SettingBox.pad-focused .FeaturedSettingsEntryIcon,
+ .FeaturedSettingsEntry.SettingBox.pad-focused .FeaturedSettingsEntryText .FeaturedSettingsEntryTitle,
+ .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox.pad-focused .FeaturedSettingsEntryChevron,
+ .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox.pad-focused .FeaturedSettingsEntryIcon,
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L207-L264` → after: `L464-L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L464-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L464-L483) · [Before (L207-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L207-L264)

```diff
-   .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsRecent .RecentAchievementButton:active {
-     filter: brightness(1.15)
-   }
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsRecent .RecentAchievementButton:focus-visible {
-   outline: 2px solid #fff;
-   outline-offset: 2px
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsRecent .RecentAchievementButton {
-   align-items: center;
-   display: inline-flex;
-   justify-content: center
- }
- 
- ... (42 more removed lines; see GitHub link above)
+ 
+   .FeaturedSettingsEntry.SettingBox:active .FeaturedSettingsEntryChevron,
+   .FeaturedSettingsEntry.SettingBox:active .FeaturedSettingsEntryIcon,
+   .FeaturedSettingsEntry.SettingBox:active .FeaturedSettingsEntryText .FeaturedSettingsEntryTitle,
+   .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox:active .FeaturedSettingsEntryChevron,
+   .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox:active .FeaturedSettingsEntryIcon,
+   .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox:active .FeaturedSettingsEntryText .FeaturedSettingsEntryTitle {
+     color: #ffb914
+   }
+ }
+ 
+ .FeaturedSettingsEntry.SettingBox .FeaturedSettingsEntryIcon,
+ .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox .FeaturedSettingsEntryIcon {
+   color: #ffce5b;
+   flex-shrink: 0;
+   font-size: 1.5rem
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L268-L269` → after: `L487-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L487-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L487-L555) · [Before (L268-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L268-L269)

```diff
-   font-size: 1rem;
-   gap: .8rem;
+   gap: .2rem
+ }
+ 
+ .FeaturedSettingsEntry.SettingBox .FeaturedSettingsEntryText .FeaturedSettingsEntryTitle,
+ .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox .FeaturedSettingsEntryText .FeaturedSettingsEntryTitle {
+   color: #ffce5b;
+   font-size: 1.2rem;
+   font-weight: 700;
+   transition: color .15s
+ }
+ 
+ .FeaturedSettingsEntry.SettingBox .FeaturedSettingsEntryText .FeaturedSettingsEntrySub,
+ .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox .FeaturedSettingsEntryText .FeaturedSettingsEntrySub {
+   color: #d2d2d2;
+   font-size: .85em
+ }
+ ... (53 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L271-L290` → after: `L557-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L557-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L557-L567) · [Before (L271-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L271-L290)

```diff
-   white-space: normal
- }
- 
- .PlayerAchievementsCabinet .PlayerAchievementsCabinetLevel {
-   display: flex;
-   justify-content: center
- }
- 
- .PlayerAchievementsCabinet .PlayerAchievementsCabinetLoading {
-   background-color: rgba(57, 73, 128, .4);
-   flex: 1 1
- }
- 
- .PlayerAchievementsCabinet .PlayerAchievementsCabinetNote {
-   color: #d2d2d2
- }
- ... (4 more removed lines; see GitHub link above)
+   overflow-y: auto;
+   overscroll-behavior: contain;
+   padding: 0 6px calc(8px + var(--notchBottom, 0px))
+ }
+ 
+ .HudFullScreenEditor .HudEditorStage {
+   box-sizing: border-box;
+   display: flex;
+   flex: 1 1;
+   flex-direction: column;
+   justify-content: center;
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L292-L385` → after: `L569-L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L569-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L569-L681) · [Before (L292-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L292-L385)

```diff
-   overflow-x: auto;
-   overflow-y: hidden;
-   position: relative;
-   scrollbar-width: none
- }
- 
- .MenuBarTabs::-webkit-scrollbar {
-   display: none
- }
- 
- .MenuBarTabs .SegmentedToggle {
-   background: none;
-   border: none;
-   box-shadow: none;
-   gap: .4rem;
-   margin: 0 auto
- ... (78 more removed lines; see GitHub link above)
+   padding: max(8px, var(--notchTop)) max(8px, var(--notchRight)) max(8px, var(--notchBottom)) 8px
+ }
+ 
+ .HudFullScreenEditor.Upright {
+   flex-direction: column-reverse
+ }
+ 
+ .HudFullScreenEditor.Upright .HudEditorSide {
+   border-right: none;
+   border-top: 1px solid #101010;
+   flex: 1 1;
+   min-height: 0;
+   padding-left: 0;
+   width: auto
+ }
+ 
+ ... (97 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L387-L414` → after: `L683-L685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L683-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L683-L685) · [Before (L387-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L387-L414)

```diff
-   color: #ffb914;
-   display: flex;
-   font-weight: 800;
-   height: max(4rem, 48px);
-   padding: 0 2.6em 0 1em
- }
- 
- .MenuBarTabsDropdown .BloxdDropdownControl,
- .MenuBarTabsDropdown .BloxdDropdownControl:hover {
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), inset 0 -.3rem 0 #ffb914
- }
- 
- .MenuBarTabsDropdown .BloxdDropdownControl .Dropdown-placeholder {
-   min-width: 0;
-   width: auto
- }
- ... (12 more removed lines; see GitHub link above)
+   font-size: 16px;
+   min-height: 40px;
+   padding: 0 12px;
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L528-L534` → after: `L788-L1095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L788-L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L788-L1095) · [Before (L528-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L528-L534)

```diff
- .UnlockedAchievementIcon {
-   display: inline-flex
- }
- 
- .AchievementShowcaseBanner {
-   background: linear-gradient(#463bd9, #6d2895);
-   clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - .9rem), 0 100%);
+ .HudPreviewBox {
+   display: flex;
+   justify-content: center;
+   width: 100%
+ }
+ 
+ .HudPreviewBox .HudPreviewStage {
+   border: 1px solid #101010;
+   flex-shrink: 0;
+   overflow: hidden;
+   position: relative
+ }
+ 
+ .HudPreviewBox .HudPreviewStage .HudPreviewFrame {
+   border: 0;
+   left: 0;
+ ... (292 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L537-L546` → after: `L1098-L1105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L1098-L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L1098-L1105) · [Before (L537-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L537-L546)

```diff
-   justify-content: space-around;
-   padding: .8rem .8rem 1.6rem
- }
- 
- .AchievementShowcaseBanner .AchievementShowcaseSlot {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.4rem;
-   gap: .35rem;
+   overflow: visible;
+   padding: .5rem
+ }
+ 
+ .ControlsContainer.QuickChatPhrasesSection .QuickChatPhraseRow .QuickChatPhraseInput {
+   box-sizing: border-box;
+   flex-grow: 1;
+   min-height: 44px;
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/211.css` (Changed code · before: `L548-L626` → after: `L1107-L1120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38R1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0528fe9110851388e032423b861ff2317eb8360d21b24b69a33536169ff00a38) · [After (L1107-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/211.css#L1107-L1120) · [Before (L548-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/211.css#L548-L626)

```diff
-   width: 6.5rem
- }
- 
- .AchievementShowcaseBanner .AchievementShowcaseSlot .AchievementShowcaseSlotTitle {
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
-   display: -webkit-box;
-   font-size: .8rem;
-   font-weight: 800;
-   max-width: 100%;
-   overflow-x: hidden;
-   overflow-y: hidden;
-   text-align: center;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   white-space: normal
- ... (63 more removed lines; see GitHub link above)
+   padding: 0 .75rem;
+   text-align: left
+ }
+ 
+ .ControlsContainer.QuickChatPhrasesSection .QuickChatPhraseRow .QuickChatPhraseReset {
+   flex-shrink: 0;
+   font-size: 1.2rem;
+   min-height: 44px;
+   min-width: 44px
+ }
+ 
+ .ControlsContainer.QuickChatPhrasesSection .QuickChatPhrasesResetAll {
+   align-self: flex-end
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/265.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/265.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75)

#### 1. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L100-L104` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/265.css#L100) · [Before (L100-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/265.css#L100-L104)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.LobbyPromoPanel {
-   animation: lobbyPromoIn .28s cubic-bezier(.2, 1.4, .4, 1) both;
-   background: #171d33;
-   border: .3rem solid var(--lobbyPromoTier, #f38ab6);
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+ .MiddleScreenPopupBackground .MiddleScreenPopup.RankBenefitPopupPanel {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L106` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/265.css#L102) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/265.css#L106)

```diff
-   max-height: calc(100dvh - 2rem);
+   max-height: calc(100dvh - 5rem);
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L108-L113` → after: `L104-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L104-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/265.css#L104-L171) · [Before (L108-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/265.css#L108-L113)

```diff
-   overflow-y: auto;
-   padding: 0
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.LobbyPromoPanel {
+   overflow-y: auto
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   max-width: min(90vw, 34rem);
+   text-align: center
+ }
+ 
+ @media(max-height:500px) {
+   .PromptGenericPopup.RankBenefitPopup {
+     max-width: min(90vw, 48rem)
+   }
+ }
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L115-L178` → after: `L173-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L173-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/265.css#L173-L196) · [Before (L115-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/265.css#L115-L178)

```diff
-     max-width: none;
-     width: calc(100vw - 2rem)
-   }
- }
- 
- @keyframes lobbyPromoIn {
-   0% {
-     opacity: 0;
-     transform: scale(.85)
-   }
- }
- 
- @keyframes lobbyPromoFloat {
-   50% {
-     translate: 0 -.6rem
-   }
- ... (48 more removed lines; see GitHub link above)
+     min-height: 44px
+   }
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeCta {
+   margin-top: max(.6rem, 12px);
+   position: relative
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeChoices {
+   margin-top: max(.6rem, 12px)
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeChoices>.StoreSubscribeCta {
+   margin-top: 0
+ }
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L181` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L199-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/265.css#L199-L202) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/265.css#L181)

```diff
-   top: .5rem;
+   text-shadow: none;
+   top: 0;
+   transform: translateY(-55%);
+   white-space: nowrap;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L185-L190` → after: `L206-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L206-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/265.css#L206-L242) · [Before (L185-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/265.css#L185-L190)

```diff
- .LobbyPromo .LobbyPromoArt {
-   align-items: flex-end;
-   background: radial-gradient(ellipse 70% 55% at 50% 100%, rgba(255, 146, 43, .75) 0, rgba(231, 49, 49, .45) 45%, transparent 75%), radial-gradient(circle at 50% 40%, #450f0f 0, #111626 75%);
-   contain: layout paint;
-   display: flex;
-   flex: 0 0 45%;
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeCta .GoldButton {
+   font-size: max(1.75rem, 18px);
+   min-height: max(3.5rem, 52px)
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeCta .GoldButton:not(.DisabledNewButton) {
+   box-shadow: 0 0 1rem rgba(255, 185, 20, .45), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour)
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeCta .GoldButton:not(.DisabledNewButton) .ButtonClip {
+   background-image: linear-gradient(180deg, #ffd572, #ffb914 45%, #ff922b)
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeCta .GoldButton.GemSalientB:not(.DisabledNewButton) {
+   --boxArt: linear-gradient(180deg, #fcd373, #ffb914 45%, #ff922b);
+   --boxArtOrigin: padding-box;
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L192-L280` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L244-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/265.css#L244-L247) · [Before (L192-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/265.css#L192-L280)

```diff
-   min-height: 22rem;
-   overflow: hidden;
-   position: relative
- }
- 
- @keyframes spinningRays {
-   to {
-     rotate: 1turn
-   }
- }
- 
- .LobbyPromo .LobbyPromoGlow {
-   aspect-ratio: 1;
-   background: var(--spinningRays) center/100% 100%;
-   left: 50%;
-   position: absolute;
- ... (73 more removed lines; see GitHub link above)
+   margin-top: .75rem
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .RankBenefitPopupBuy {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L284-L306` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L251-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/265.css#L251-L255) · [Before (L284-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/265.css#L284-L306)

```diff
- .LobbyPromo .LobbyPromoBuy .GoldButton {
-   font-size: max(1.9rem, 18px);
-   min-height: max(3.75rem, 52px)
- }
- 
- .LobbyPromo .LobbyPromoBuy .GoldButton .ButtonClip {
-   overflow: hidden;
-   position: relative
- }
- 
- @media(prefers-reduced-motion:no-preference) {
-   .LobbyPromo .LobbyPromoBuy .GoldButton .ButtonClip:after {
-     animation: lobbyPromoGlint 3s ease-in-out infinite;
-     background: linear-gradient(100deg, transparent, rgba(255, 248, 232, .6) 50%, transparent);
-     content: "";
-     inset: 0;
- ... (7 more removed lines; see GitHub link above)
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .RankBenefitPopupBuy .NewButton {
+   font-size: max(1.25rem, 14px)
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .RankBenefitPopupBuy .ButtonBody {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L309` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/265.css#L258) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/265.css#L309)

```diff
-   gap: .75rem;
+   gap: .5rem;
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L314` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/265.css#L263) · [Before (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/265.css#L314)

```diff
- .LobbyPromo .LobbyPromoOwned {
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .RankBenefitPopupBuy .StoreCtaPrice {
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L316-L385` → after: `L265-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L265-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/265.css#L265-L335) · [Before (L316-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/265.css#L316-L385)

```diff
-   color: #4ad98a;
-   display: inline-flex;
-   font-size: 1.6rem;
-   font-weight: 800;
-   gap: .5rem;
-   margin-top: .5rem
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .LobbyPromo {
-     flex-direction: column;
-     text-align: center;
-     width: 100%
-   }
- 
-   .LobbyPromo .LobbyPromoArt {
- ... (54 more removed lines; see GitHub link above)
+   display: flex;
+   gap: .5rem
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .PromptGenericPopupBody {
+   align-self: stretch
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupDetails {
+   color: #adadad;
+   flex-shrink: 0;
+   font-size: 1.25rem;
+   list-style: none;
+   margin: 0;
+   padding: 0
+ }
+ ... (55 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/276.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/276.css` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f)

#### 1. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L1` → after: `L1-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L1-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/276.css#L1-L100) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/276.css#L1)

```diff
- .CharCustomisationBody {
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

#### 2. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L4-L131` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L103-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/276.css#L103-L104) · [Before (L4-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/276.css#L4-L131)

```diff
-   height: 100%;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner {
-   --charItemsWidth: min(46rem, 60%);
-   align-items: stretch;
-   display: flex;
-   flex-grow: 1;
-   min-height: 0;
-   overflow: hidden;
-   position: relative;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper {
- ... (112 more removed lines; see GitHub link above)
+   max-height: 90vh;
+   max-height: 90dvh;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L136-L137` → after: `L109-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L109-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/276.css#L109-L211) · [Before (L136-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/276.css#L136-L137)

```diff
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationGroup .CharCustomisationGroupLabel {
-   color: #ffb914;
+ @media(orientation:portrait)and (max-width:600px) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup {
+     box-sizing: border-box;
+     max-width: none;
+     width: calc(100vw - 2rem)
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup:has(.OnboardingShort) {
+   box-sizing: border-box;
+   max-height: 100%;
+   padding-bottom: .75rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding {
+   display: flex;
+ ... (87 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L139-L144` → after: `L213-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L213-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/276.css#L213-L233) · [Before (L139-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/276.css#L139-L144)

```diff
-   font-weight: 800;
-   padding: .4rem .75rem
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems {
-   grid-gap: .5rem;
+   text-align: left
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingNameField .OnboardingNameNote.OnboardingNameError {
+   color: #f39898
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingPresets {
+   grid-gap: .75rem;
+   display: grid;
+   gap: .75rem;
+   grid-template-columns: repeat(8, 1fr)
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingPresets {
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L146-L159` → after: `L235-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L235-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/276.css#L235-L245) · [Before (L146-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/276.css#L146-L159)

```diff
-   display: grid;
-   gap: .5rem;
-   grid-template-columns: repeat(6, minmax(0, 1fr))
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems.CharCustomisationSectionItemsWide {
-   grid-template-columns: repeat(2, minmax(0, 1fr))
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems+.CharCustomisationSectionItems {
-   margin-top: .5rem
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems .CharCustomPartWrapper {
+   background: none;
+   background-color: #3c4b68;
+   border: .2rem solid transparent;
+   box-sizing: content-box;
+   color: inherit;
+   cursor: pointer;
+   display: flex;
+   font: inherit;
+   justify-content: center;
+   letter-spacing: inherit;
+   line-height: inherit;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L161-L191` → after: `L247-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L247-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/276.css#L247-L271) · [Before (L161-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/276.css#L161-L191)

```diff
-   width: auto
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems .CharCustomPartWrapper.CharCustomPartWrapperProfileEffect {
-   box-sizing: border-box;
-   height: 4rem;
-   padding: .3rem
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems .CharCustomPartWrapper.EmoteCustomPartWrapper {
-   align-items: center;
-   background-color: rgba(179, 130, 14, .2);
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   height: 100%;
- ... (15 more removed lines; see GitHub link above)
+   min-height: 44px;
+   padding: .5rem;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit;
+   transition: transform .15s, border-color .15s, background-color .15s
+ }
+ 
+ @media(hover:hover) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingPresets .OnboardingPreset:hover {
+     transform: scale(1.05)
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingPresets .OnboardingPreset.pad-focused {
+   transform: scale(1.05)
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L198-L544` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/276.css#L278) · [Before (L198-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/276.css#L198-L544)

```diff
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPart .EmoteCustomPartLabel {
-   color: #ffce5b;
-   font-size: 1rem;
-   text-align: center
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPartToggleContainer {
-   align-items: stretch;
-   display: flex;
-   height: 2.5rem;
-   justify-content: center;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPartToggleContainer .EmoteCustomPartSlotBadge {
-   align-items: center;
- ... (331 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMoreOptions {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L558-L560` → after: `L289-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L289-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/276.css#L289-L385) · [Before (L558-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/276.css#L558-L560)

```diff
-   padding: .4rem .65rem;
-   position: absolute;
-   right: .4rem;
+   padding: 0;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit
+ }
+ 
+ @media(hover:hover) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMoreOptions:hover {
+     color: #fff
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMoreOptions.pad-focused {
+   color: #fff
+ }
+ 
+ ... (81 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L564-L580` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/276.css#L389) · [Before (L564-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/276.css#L564-L580)

```diff
-   z-index: 1
- }
- 
- @media(hover:hover) {
-   .SavedOutfits .SavedOutfitDeleteButton:hover {
-     color: #f39898
-   }
- }
- 
- .SavedOutfits .SavedOutfitDeleteButton.pad-focused {
-   color: #f39898
- }
- 
- @media(hover:none) {
-   .SavedOutfits .SavedOutfitDeleteButton:active {
-     color: #f39898
- ... (1 more removed lines; see GitHub link above)
+   width: 3.2rem
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L584-L648` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/276.css#L393) · [Before (L584-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/276.css#L584-L648)

```diff
-   .SavedOutfits .SavedOutfitDeleteButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) max(1.2rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
- }
- 
- @media(orientation:portrait)and (max-width:1200px) {
-   .SavedOutfits.CharCustomisationGroup .CharacterPresetsGrid.SavedOutfitsGrid {
-     padding-top: .5rem
-   }
- 
-   .SavedOutfits .SavedOutfitSlot.SavedOutfitSlotFilled {
-     padding-right: 2rem
-   }
- 
- ... (49 more removed lines; see GitHub link above)
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch {
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L655-L670` → after: `L400-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L400-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/276.css#L400-L426) · [Before (L655-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/276.css#L655-L670)

```diff
- @media(orientation:portrait)and (max-width:1200px) {
-   .SavedOutfits .SavedOutfitCard.SavedOutfitCardEmpty {
-     min-height: 0;
-     padding: .5rem
-   }
- }
- 
- @media(orientation:portrait)and (max-width:1200px)and (pointer:coarse) {
-   .SavedOutfits .SavedOutfitCard.SavedOutfitCardEmpty {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
- }
- 
- .RankLockedCosmeticPopup .RankLockedCosmeticPicture {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch {
+   box-sizing: border-box;
+   cursor: pointer;
+   transition: transform .15s
+ }
+ 
+ @media(hover:hover) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch:hover {
+     transform: scale(1.1)
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch.pad-focused {
+   transform: scale(1.1)
+ }
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L674-L789` → after: `L430-L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L430-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/276.css#L430-L502) · [Before (L674-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/276.css#L674-L789)

```diff
-   height: 8rem;
-   justify-content: center;
-   margin: 1rem auto;
-   width: 8rem
- }
- 
- .RankLockedCosmeticPopup .RankLockedCosmeticPicture .CharCustomPart {
-   height: 85%;
-   width: 85%
- }
- 
- @keyframes rainbowShimmer {
-   0% {
-     transform: translateX(0)
-   }
- 
- ... (100 more removed lines; see GitHub link above)
+   flex: none;
+   font-size: 1.5rem;
+   gap: 1rem;
+   padding: .75rem 1rem;
+   text-align: left
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn.OnboardingSignInHeld {
+   visibility: hidden
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn .OnboardingSignInIcon {
+   color: #d2d2d2;
+   flex: none
+ }
+ 
+ ... (57 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L791-L854` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L504-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/276.css#L504-L505) · [Before (L791-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/276.css#L791-L854)

```diff
-   padding: .5rem
- }
- 
- .CharCustomisationPiecePanel .CharCustomisationPiecePanelIcon {
-   color: #ffb914;
-   flex-shrink: 0;
-   font-size: 1.6rem
- }
- 
- .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours {
-   display: flex;
-   flex-direction: column;
-   gap: .4rem;
-   min-height: 0;
-   overflow-y: auto;
-   padding: .2rem;
- ... (48 more removed lines; see GitHub link above)
+   overflow: hidden
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/277.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/277.css` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1)

#### 1. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L1` → after: `L1-L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L1-L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L1-L3) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L1)

```diff
- .SeasonPassRewardPreviewCharacter {
+ .CharCustomisationBody {
+   display: flex;
+   flex-direction: column;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L6-L22` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L8-L9) · [Before (L6-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L6-L22)

```diff
- .SeasonPassRewardPreviewCharacter .CharCustomisationPreview {
-   height: 100%;
-   outline: none;
-   width: 100%
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview {
-   --previewStageWidth: min(80vw, 22rem);
-   --previewStageHeight: min(50vh, 24rem);
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   gap: .75rem;
-   max-width: min(90vw, 36rem)
- }
- 
- ... (1 more removed lines; see GitHub link above)
+ .CharCustomisationBody .CharCustomisationBodyInner {
+   --charItemsWidth: min(46rem, 60%);
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L25-L76` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L12-L13) · [Before (L25-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L25-L76)

```diff
-   flex-wrap: wrap;
-   gap: .5rem;
-   justify-content: center
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader>span {
-   align-items: center;
-   border: 1px solid #101010;
-   display: flex;
-   font-size: .9rem;
-   gap: .4rem;
-   padding: .3rem .7rem
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewTier {
-   background-color: #ffb914;
- ... (36 more removed lines; see GitHub link above)
+   flex-grow: 1;
+   min-height: 0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L79-L88` → after: `L16-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L16-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L16-L219) · [Before (L79-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L79-L88)

```diff
-   width: var(--previewStageWidth)
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewStage:before {
-   aspect-ratio: 1;
-   background: repeating-conic-gradient(rgba(255, 206, 91, .18) 0 9deg, transparent 9deg 22deg);
-   content: "";
-   left: 50%;
-   -webkit-mask: radial-gradient(circle closest-side, #000 20%, transparent);
-   mask: radial-gradient(circle closest-side, #000 20%, transparent);
+   width: 100%
+ }
+ 
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper {
+   background: rgba(23, 29, 51, .6);
+   box-sizing: border-box;
+   flex-shrink: 0;
+   height: 100%;
+   isolation: isolate;
+   overflow-y: auto;
+   padding-bottom: calc(1rem + var(--notchBottom));
+   position: relative;
+   scroll-padding-bottom: var(--notchBottom);
+   scrollbar-gutter: stable;
+   width: var(--charItemsWidth)
+ }
+ ... (188 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L92-L281` → after: `L308-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L308-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L308-L312) · [Before (L92-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L92-L281)

```diff
-   transform: translate(-50%, -50%);
-   width: 150%;
-   z-index: -1
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview.SeasonPassRewardPreview-hyper .SeasonPassRewardPreviewStage {
-   background: linear-gradient(165deg, #6b62e1, #312998 55%, #171d33);
-   border: 2px solid #b3820e
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview.SeasonPassRewardPreviewFinal .SeasonPassRewardPreviewStage {
-   border: 2px solid #ffce5b;
-   box-shadow: 0 0 0 3px #ffb914, 0 0 0 5px #101010, inset 0 .3rem 0 hsla(0, 0%, 96%, .1), .2rem .25rem 0 rgba(0, 0, 0, .32)
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview.SeasonPassRewardPreviewFinal .SeasonPassRewardPreviewStage:before {
- ... (174 more removed lines; see GitHub link above)
+   transform: translate(50%, -50%)
+ }
+ 
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .LockedCosmeticIcon .svg-inline--fa,
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .LockedCosmeticIcon.svg-inline--fa {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L285-L287` → after: `L316-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L316-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L316-L318) · [Before (L285-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L285-L287)

```diff
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle .svg-inline--fa path:only-of-type,
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle.svg-inline--fa path:only-of-type {
-   stroke: #101010;
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .LockedCosmeticIcon .svg-inline--fa path:only-of-type,
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .LockedCosmeticIcon.svg-inline--fa path:only-of-type {
+   stroke: #2e3a66;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L293-L301` → after: `L324-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L324-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L324-L374) · [Before (L293-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L293-L301)

```diff
- .SeasonGifting .SeasonGiftingRoad {
-   --prize-card-height: 5rem
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadHeader {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .4rem .9rem
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .CharCustomPartColoursIcon {
+   bottom: .3rem;
+   color: #fff;
+   font-size: 1.1rem;
+   position: absolute;
+   right: .3rem;
+   text-shadow: -1px -1px 0 #2e3a66, -1px 0 0 #2e3a66, -1px 1px 0 #2e3a66, 0 -1px 0 #2e3a66, 0 0 0 #2e3a66, 0 1px 0 #2e3a66, 1px -1px 0 #2e3a66, 1px 0 0 #2e3a66, 1px 1px 0 #2e3a66
+ }
+ 
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .CharCustomPartColoursIcon .svg-inline--fa,
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .CharCustomPartColoursIcon.svg-inline--fa {
+   paint-order: stroke fill
+ }
+ 
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .CharCustomPartColoursIcon .svg-inline--fa path:only-of-type,
+ .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .CharCustomPartColoursIcon.svg-inline--fa path:only-of-type {
+ ... (35 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L305-L339` → after: `L378-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L378-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L378-L536) · [Before (L305-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L305-L339)

```diff
-   .SeasonGifting .SeasonGiftingRoad:hover .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
-     visibility: visible
-   }
- }
- 
- .SeasonGifting .SeasonGiftingRoad.pad-focused .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
-   visibility: visible
- }
- 
- @media(hover:none) {
-   .SeasonGifting .SeasonGiftingRoad:active .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
-     visibility: visible
-   }
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadStatus {
- ... (19 more removed lines; see GitHub link above)
+   .CharCustomisationBody .CharCustomisationBodyInner .CharacterPresetsGrid .CharacterPresetCard:hover {
+     transform: scale(1.05)
+   }
+ }
+ 
+ .CharCustomisationBody .CharCustomisationBodyInner .CharacterPresetsGrid .CharacterPresetCard.pad-focused {
+   transform: scale(1.05)
+ }
+ 
+ .CharCustomisationBody .CharCustomisationBodyInner .CharacterPresetsGrid .CharacterPresetCard.CharacterPresetCardActive {
+   background-color: rgba(255, 185, 20, .15);
+   border-color: #ffb914
+ }
+ 
+ .CharCustomisationBody .CharCustomisationBodyInner .CharacterPresetsGrid .CharacterPresetCard.CharacterPresetCardTryingOn {
+   background-color: rgba(255, 185, 20, .15);
+ ... (143 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L343-L384` → after: `L540-L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L540-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L540-L544) · [Before (L343-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L343-L384)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadFill {
-   background-color: #ffb914;
-   box-shadow: inset 0 .2rem 0 #ffce5b;
-   height: 100%
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
-   font-size: .95rem;
-   left: calc(var(--gifting-fill)*100%);
-   padding: .25rem .55rem;
-   position: absolute;
-   top: calc(100% + .45rem + 2px);
-   transform: translateX(calc(var(--gifting-fill)*-100%));
-   visibility: hidden;
-   z-index: 1
- }
- ... (26 more removed lines; see GitHub link above)
+ .SavedOutfits.CharCustomisationGroup .CharacterPresetsGrid.SavedOutfitsGrid {
+   padding-top: 1.75rem
+ }
+ 
+ .SavedOutfits .SavedOutfitDeleteButton {
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L394` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L553) · [Before (L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L394)

```diff
-   gap: .15rem;
+   font-size: 1.2rem;
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L398` → after: `L558-L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L558-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L558-L560) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L398)

```diff
-   padding: 0;
+   padding: .4rem .65rem;
+   position: absolute;
+   right: .4rem;
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L402` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L564) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L402)

```diff
-   width: 8.5rem
+   z-index: 1
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L406-L412` → after: `L568-L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L568-L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L568-L574) · [Before (L406-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L406-L412)

```diff
-   .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize:hover .SeasonGiftingRoadCard {
-     background-color: #394980
-   }
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize.pad-focused .SeasonGiftingRoadCard {
-   background-color: #394980
+   .SavedOutfits .SavedOutfitDeleteButton:hover {
+     color: #f39898
+   }
+ }
+ 
+ .SavedOutfits .SavedOutfitDeleteButton.pad-focused {
+   color: #f39898
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L416-L422` → after: `L578-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L578-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L578-L671) · [Before (L416-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L416-L422)

```diff
-   .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize:active .SeasonGiftingRoadCard {
-     background-color: #394980
-   }
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadCard {
-   align-items: flex-end;
+   .SavedOutfits .SavedOutfitDeleteButton:active {
+     color: #f39898
+   }
+ }
+ 
+ @media(pointer:coarse) {
+   .SavedOutfits .SavedOutfitDeleteButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) max(1.2rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
+ }
+ 
+ @media(orientation:portrait)and (max-width:1200px) {
+   .SavedOutfits.CharCustomisationGroup .CharacterPresetsGrid.SavedOutfitsGrid {
+     padding-top: .5rem
+ ... (78 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L424-L523` → after: `L673-L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L673-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L673-L682) · [Before (L424-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L424-L523)

```diff
-   border: 2px solid #101010;
-   box-sizing: border-box;
-   display: flex;
-   height: var(--prize-card-height);
-   justify-content: center;
-   margin-bottom: .15rem;
-   position: relative;
-   width: 5.5rem
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadCard img {
-   height: 100%;
-   image-rendering: pixelated;
-   object-fit: contain;
-   object-position: bottom;
-   width: 100%
- ... (84 more removed lines; see GitHub link above)
+   display: flex;
+   height: 8rem;
+   justify-content: center;
+   margin: 1rem auto;
+   width: 8rem
+ }
+ 
+ .RankLockedCosmeticPopup .RankLockedCosmeticPicture .CharCustomPart {
+   height: 85%;
+   width: 85%
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L625-L699` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L784-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L784-L785) · [Before (L625-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L625-L699)

```diff
- .SeasonPassHyperUpsell {
-   align-items: center;
-   display: flex;
-   gap: .75rem;
-   min-width: 0
- }
- 
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellText {
-   color: #ffd572;
-   font-size: .85rem;
-   font-weight: 800;
-   max-width: 12rem;
-   text-align: right
- }
- 
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonWrapper {
- ... (59 more removed lines; see GitHub link above)
+ .CharCustomisationPiecePanel {
+   align-items: center;
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L701-L789` → after: `L787-L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L787-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L787-L794) · [Before (L701-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L701-L789)

```diff
-   color: #fff;
-   display: flex;
-   font-size: .8rem;
-   font-weight: 900;
-   height: 1.5rem;
-   justify-content: center;
-   min-width: 1.5rem;
-   padding: 0 .25rem;
-   pointer-events: none;
-   position: absolute;
-   right: -.6rem;
-   top: -.6rem;
-   z-index: 3
- }
- 
- .SeasonGifting .SeasonGiftingLeaderboard {
- ... (73 more removed lines; see GitHub link above)
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   max-height: 100%;
+   padding: .5rem
+ }
+ 
+ .CharCustomisationPiecePanel .CharCustomisationPiecePanelIcon {
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L792-L800` → after: `L797-L827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L797-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L797-L827) · [Before (L792-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L792-L800)

```diff
-   font-size: 1.1rem
- }
- 
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize {
-   align-items: center;
-   background: none;
-   border: none;
-   border-radius: 0;
-   color: #fff;
+   font-size: 1.6rem
+ }
+ 
+ .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours {
+   display: flex;
+   flex-direction: column;
+   gap: .4rem;
+   min-height: 0;
+   overflow-y: auto;
+   padding: .2rem;
+   scrollbar-color: #3c4b68 transparent;
+   scrollbar-width: thin
+ }
+ 
+ .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours::-webkit-scrollbar {
+   height: 6px;
+ ... (15 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/277.css` (Changed code · before: `L804-L888` → after: `L830-L854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1R830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bfeceadbd242726134ae3d56b5ddfd5a47905a8628042d4b7033768d799dadf1) · [After (L830-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/277.css#L830-L854) · [Before (L804-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/277.css#L804-L888)

```diff
-   font-size: 1rem;
-   justify-content: center;
-   margin: 0;
-   min-height: 1.6rem;
-   min-width: 1.6rem;
-   padding: 0
- }
- 
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize.SeasonGiftingRowCrown {
-   color: #ffb914;
-   font-size: 1.1rem
- }
- 
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize:focus-visible,
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize:hover {
-   background-color: hsla(0, 0%, 100%, .12)
- ... (69 more removed lines; see GitHub link above)
+   height: 2.6rem;
+   padding: 0;
+   transition: transform .15s;
+   width: 2.6rem
+ }
+ 
+ @media(hover:hover) {
+   .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours .CosmeticColorOption:hover {
+     transform: scale(1.1)
+   }
+ }
+ 
+ .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours .CosmeticColorOption.pad-focused {
+   transform: scale(1.1)
+ }
+ 
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/278.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/278.css` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8)

#### 1. `bundles/preprod.bloxd.io/chunks/css/278.css` (Changed code · before: `L100-L107` → after: `L625-L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8) · [After (L625-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/278.css#L625-L700) · [Before (L100-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/278.css#L100-L107)

```diff
- .GameBackgroundScreen.GemsBoughtScreen {
-   z-index: 22
- }
- 
- .GemsBought {
-   --rays: url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-100 -100 200 200%27><defs><radialGradient id=%27f1%27 gradientUnits=%27userSpaceOnUse%27 cx=%270%27 cy=%270%27 r=%27100%27><stop offset=%270.15%27 stop-color=%27rgb%28147,141,233%29%27  … [truncated]
-   --pileGlow: rgba(243, 138, 182, .18);
-   --ring: #6b62e1;
+ .SeasonPassHyperUpsell {
+   align-items: center;
+   display: flex;
+   gap: .75rem;
+   min-width: 0
+ }
+ 
+ .SeasonPassHyperUpsell .SeasonPassHyperUpsellText {
+   color: #ffd572;
+   font-size: .85rem;
+   font-weight: 800;
+   max-width: 12rem;
+   text-align: right
+ }
+ 
+ .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonWrapper {
+ ... (60 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/278.css` (Changed code · before: `L109-L140` → after: `L702-L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8R702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8) · [After (L702-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/278.css#L702-L708) · [Before (L109-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/278.css#L109-L140)

```diff
-   inset: 0;
-   overflow: hidden;
-   position: fixed;
-   text-align: center;
-   -webkit-user-select: none;
-   user-select: none
- }
- 
- .GemsBought.GemsBought_tier2,
- .GemsBought.GemsBought_tier3 {
-   --rays: url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-100 -100 200 200%27><defs><radialGradient id=%27f1%27 gradientUnits=%27userSpaceOnUse%27 cx=%270%27 cy=%270%27 r=%27100%27><stop offset=%270.15%27 stop-color=%27rgb%28164,158,236%29%27  … [truncated]
-   --pileGlow: rgba(243, 138, 182, .28)
- }
- 
- .GemsBought.GemsBought_tier4,
- .GemsBought.GemsBought_tier5 {
- ... (16 more removed lines; see GitHub link above)
+   display: flex;
+   font-size: .8rem;
+   font-weight: 900;
+   height: 1.5rem;
+   justify-content: center;
+   min-width: 1.5rem;
+   padding: 0 .25rem;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/278.css` (Changed code · before: `L143-L233` → after: `L711-L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8R711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8) · [After (L711-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/278.css#L711-L770) · [Before (L143-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/278.css#L143-L233)

```diff
-   top: 40%;
-   translate: -50% -50%;
-   width: min(46vmin, 17rem)
- }
- 
- .GemsBought .GemsBoughtRays {
-   background: var(--rays) center/100% 100%;
-   height: 260%;
-   left: 50%;
-   opacity: 0;
-   position: absolute;
-   top: 50%;
-   translate: -50% -50%;
-   width: 260%
- }
- 
- ... (75 more removed lines; see GitHub link above)
+   right: -.6rem;
+   top: -.6rem;
+   z-index: 3
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard {
+   flex-grow: 1
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingLeaderboardEmpty {
+   color: #d2d2d2;
+   font-weight: 800;
+   margin: auto 0;
+   padding: 1rem 0;
+   text-align: center
+ }
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/278.css` (Changed code · before: `L235-L331` → after: `L772-L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8R772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8) · [After (L772-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/278.css#L772-L796) · [Before (L235-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/278.css#L235-L331)

```diff
-   gap: .6rem;
-   isolation: isolate;
-   line-height: 1;
-   margin-top: .2rem;
-   position: relative;
-   text-shadow: -2px -2px 0 #b3820e, -2px -1px 0 #b3820e, -2px 0 0 #b3820e, -2px 1px 0 #b3820e, -2px 2px 0 #b3820e, -1px -2px 0 #b3820e, -1px -1px 0 #b3820e, -1px 0 0 #b3820e, -1px 1px 0 #b3820e, -1px 2px 0 #b3820e, 0 -2px 0 #b3820e, 0 -1px 0 #b3820e, 0 0 0 #b3820e, 0 1px 0 #b3820 … [truncated]
- }
- 
- .GemsBought .GemsBoughtAmount .svg-inline--fa,
- .GemsBought .GemsBoughtAmount.svg-inline--fa {
-   paint-order: stroke fill
- }
- 
- .GemsBought .GemsBoughtAmount .svg-inline--fa path:only-of-type,
- .GemsBought .GemsBoughtAmount.svg-inline--fa path:only-of-type {
-   stroke: #b3820e;
- ... (81 more removed lines; see GitHub link above)
+   min-width: 1.6rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingPlayer {
+   flex: 1 1;
+   font-weight: 800;
+   min-width: 0
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingPlayer .ProfilePreview {
+   font-size: .8rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingPlayer .ProfilePreview .ProfilePreviewLeft {
+   transform: none
+ }
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/278.css` (Changed code · before: `L335-L623` → after: `L802-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8R802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8) · [After (L802-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/278.css#L802-L888) · [Before (L335-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/278.css#L335-L623)

```diff
-   inset: 0;
-   position: absolute
- }
- 
- .GemsBought.GemsBought_exit .GemsBoughtRays,
- .GemsBought.GemsBought_fly .GemsBoughtRays,
- .GemsBought.GemsBought_load .GemsBoughtRays,
- .GemsBought.GemsBought_show .GemsBoughtRays {
-   animation: gemsBoughtRaysTurn 2.4s cubic-bezier(.2, .9, .3, 1) both;
-   opacity: 1
- }
- 
- .GemsBought.GemsBought_exit .GemsBoughtRing,
- .GemsBought.GemsBought_fly .GemsBoughtRing,
- .GemsBought.GemsBought_load .GemsBoughtRing,
- .GemsBought.GemsBought_show .GemsBoughtRing {
- ... (273 more removed lines; see GitHub link above)
+   display: inline-flex;
+   flex-shrink: 0;
+   font-size: 1rem;
+   justify-content: center;
+   margin: 0;
+   min-height: 1.6rem;
+   min-width: 1.6rem;
+   padding: 0
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize.SeasonGiftingRowCrown {
+   color: #ffb914;
+   font-size: 1.1rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize:focus-visible,
+ ... (71 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/281.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/281.css` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a)

#### 1. `bundles/preprod.bloxd.io/chunks/css/281.css` (Changed code · before: `L1-L39` → after: `L1-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78aR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a) · [After (L1-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/281.css#L1-L93) · [Before (L1-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/281.css#L1-L39)

```diff
- .TeamRaceTeam-sun {
-   --team: #b3820e;
-   --team-light: #ffd572
- }
- 
- .TeamRaceTeam-moon {
-   --team: #463bd9;
-   --team-light: #d2d2d2
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.TeamRacePopup:not(.TeamRacePopupWide) .PremiumCurrencyPurchase {
-   width: 46rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.TeamRacePopupWide .PremiumCurrencyPurchase {
-   width: 56rem
- ... (23 more removed lines; see GitHub link above)
+ .GameBackgroundScreen.GiftOpeningScreen {
+   z-index: 17
+ }
+ 
+ .GiftOpening {
+   color: #fff;
+   inset: 0;
+   overflow: hidden;
+   position: fixed
+ }
+ 
+ .GiftOpening .GiftOpeningBackdrop {
+   animation: fadeIn .3s ease-out;
+   background: radial-gradient(circle at 50% 58%, color-mix(in srgb, var(--gift-tier) 28%, #0d1030) 0, #070818 55%, #020208 100%);
+   inset: 0;
+   position: absolute
+ ... (77 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/281.css` (Changed code · before: `L42-L102` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78aR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a) · [After (L98-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/281.css#L98-L99) · [Before (L42-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/281.css#L42-L102)

```diff
-   flex-wrap: wrap;
-   gap: .4rem 1rem;
-   justify-content: center
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .PremiumCurrencyPurchase.TeamRace .TeamRaceHead {
-     flex-direction: column
-   }
- }
- 
- .PremiumCurrencyPurchase.TeamRace .TeamRaceClock {
-   --boxBackground: #171d33;
-   align-items: center;
-   display: inline-flex;
-   font-size: 1.2rem;
- ... (45 more removed lines; see GitHub link above)
+   font-size: 1.6rem;
+   height: 3.2rem;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/281.css` (Changed code · before: `L104-L136` → after: `L101-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78aR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a) · [After (L101-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/281.css#L101-L199) · [Before (L104-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/281.css#L104-L136)

```diff
-   text-align: center
- }
- 
- .PremiumCurrencyPurchase.TeamRace .TeamRaceHyperLine.HyperRankOneOff {
-   gap: 0
- }
- 
- .PremiumCurrencyPurchase.TeamRace .TeamRaceMostWins {
-   align-items: center;
-   display: flex;
-   justify-content: center;
-   margin-top: -.4rem
- }
- 
- .PremiumCurrencyPurchase.TeamRace .TeamRaceLostBadge {
-   align-items: center;
- ... (17 more removed lines; see GitHub link above)
+   position: absolute;
+   right: 8%;
+   top: 12%;
+   width: 3.2rem
+ }
+ 
+ .GiftOpening .GiftOpeningBadge img,
+ .GiftOpening .GiftOpeningBadge svg {
+   height: 2rem;
+   width: 2rem
+ }
+ 
+ .GiftOpening .GiftOpeningBox {
+   bottom: 2%;
+   font-size: min(20vmin, 8rem);
+   left: 50%;
+ ... (83 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/281.css` (Changed code · before: `L140-L1131` → after: `L203-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78aR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a) · [After (L203-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/281.css#L203-L233) · [Before (L140-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/281.css#L140-L1131)

```diff
-   .PremiumCurrencyPurchase.TeamRace .TeamRaceReveal .TeamRaceRevealEmblem {
-     animation: none
-   }
- }
- 
- .PremiumCurrencyPurchase.TeamRace .TeamRaceReveal .PremiumCurrencyPurchaseTitle {
-   animation: newPlayerDealRise .35s cubic-bezier(.2, .9, .3, 1) .45s backwards
- }
- 
- @media(prefers-reduced-motion:reduce) {
-   .PremiumCurrencyPurchase.TeamRace .TeamRaceReveal .PremiumCurrencyPurchaseTitle {
-     animation: none
-   }
- }
- 
- @media(orientation:landscape)and (max-height:500px) {
- ... (976 more removed lines; see GitHub link above)
+ 
+   .GiftOpening .GiftOpeningBox .GiftBoxBody,
+   .GiftOpening .GiftOpeningBox .GiftBoxSeam,
+   .GiftOpening .GiftOpeningRays,
+   .GiftOpening .GiftOpeningRays:after {
+     animation: none !important
+   }
+ }
+ 
+ @keyframes giftOpeningBob {
+   50% {
+     transform: translateY(-3px)
+   }
+ }
+ 
+ @keyframes giftOpeningSeamBreathe {
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/281.css` (Changed code · before: `L1233-L1239` → after: `L335-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78aR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a) · [After (L335-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/281.css#L335-L488) · [Before (L1233-L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/281.css#L1233-L1239)

```diff
- .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem
- }
- 
- .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceVersusTeams {
+ .GiftOpening .GiftOpeningTitle {
+   animation: giftOpeningSlideIn .35s ease-out both;
+   font-size: 1.5rem;
+   left: 50%;
+   position: absolute;
+   text-align: center;
+   top: max(6vh, 2.5rem);
+   transform: translateX(-50%);
+   width: min(90vw, 30rem)
+ }
+ 
+ .GiftOpening .GiftOpeningTitle .GiftOpeningIntroMessage {
+   font-size: 1.2rem;
+   margin-top: .5rem
+ }
+ 
+ ... (138 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/281.css` (Changed code · before: `L1242-L1309` → after: `L491-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78aR491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a) · [After (L491-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/281.css#L491-L508) · [Before (L1242-L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/281.css#L1242-L1309)

```diff
-   gap: .6rem
- }
- 
- .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceVs {
-   color: #d2d2d2;
-   flex: none;
-   font-size: 1.6rem;
-   font-style: italic;
-   font-weight: 900
- }
- 
- .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceCrest {
-   align-items: center;
-   background: linear-gradient(90deg, color-mix(in srgb, var(--team) 45%, #1d2540), #1d2540);
-   border: 1px solid #101010;
-   box-shadow: inset 0 .2rem 0 hsla(0, 0%, 96%, .1), .2rem .25rem 0 rgba(0, 0, 0, .32);
- ... (52 more removed lines; see GitHub link above)
+   inset: 0;
+   justify-content: center;
+   perspective: 9em;
+   position: absolute;
+   transform-origin: 50% 85%
+ }
+ 
+ .GiftBox .GiftBoxCube {
+   height: 1em;
+   position: relative;
+   transform: rotateX(-22deg) rotateY(-38deg);
+   transform-style: preserve-3d;
+   width: 1em
+ }
+ 
+ .GiftBox .GiftBoxFace {
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/281.css` (Changed code · before: `L1311-L1337` → after: `L510-L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78aR510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a) · [After (L510-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/281.css#L510-L514) · [Before (L1311-L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/281.css#L1311-L1337)

```diff
-   position: relative
- }
- 
- .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceTugBar .TeamRaceTugEdge,
- .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceTugBar .TeamRaceTugFill {
-   inset: 0;
-   position: absolute;
-   transition-duration: .9s;
-   transition-property: transform;
-   transition-timing-function: cubic-bezier(.2, .9, .3, 1)
- }
- 
- @media(prefers-reduced-motion:reduce) {
- 
-   .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceTugBar .TeamRaceTugEdge,
-   .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceTugBar .TeamRaceTugFill {
- ... (11 more removed lines; see GitHub link above)
+   position: absolute
+ }
+ 
+ .GiftBox .GiftBoxFace:after {
+   background: var(--gift-ribbon);
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/281.css` (Changed code · before: `L1339` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78aR516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a) · [After (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/281.css#L516) · [Before (L1339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/281.css#L1339)

```diff
-   box-shadow: 0 0 .6rem .2rem color-mix(in srgb, #fff 70%, transparent);
+   box-shadow: 0 0 .03em rgba(0, 0, 0, .35);
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/281.css` (Changed code · before: `L1341` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78aR518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a) · [After (L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/281.css#L518) · [Before (L1341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/281.css#L1341)

```diff
-   left: -.15rem;
+   left: 50%;
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/281.css` (Changed code · before: `L1344-L1345` → after: `L521-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78aR521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a) · [After (L521-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/281.css#L521-L691) · [Before (L1344-L1345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/281.css#L1344-L1345)

```diff
-   width: .3rem
- }
+   transform: translateX(-50%);
+   width: .16em
+ }
+ 
+ .GiftBox .GiftBoxFront,
+ .GiftBox .GiftBoxSide {
+   height: .8em;
+   left: 0;
+   top: .2em;
+   width: 1em
+ }
+ 
+ .GiftBox .GiftBoxFront {
+   transform: translateZ(.5em)
+ }
+ 
+ ... (155 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/292.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/292.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3923759b561a4eec763dc71d26e6cde4f518996c43a12accceba1785f9b6c6a)

#### 1. `bundles/preprod.bloxd.io/chunks/css/292.css` (Changed code · before: `L1-L666` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3923759b561a4eec763dc71d26e6cde4f518996c43a12accceba1785f9b6c6aR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3923759b561a4eec763dc71d26e6cde4f518996c43a12accceba1785f9b6c6a) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/292.css#L1) · [Before (L1-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/292.css#L1-L666)

```diff
- @keyframes newPlayerDealRise {
-   0% {
-     opacity: 0;
-     translate: 0 .8rem
-   }
- }
- 
- @keyframes newPlayerDealDrop {
-   0% {
-     opacity: 0;
-     translate: 0 -.6rem
-   }
- }
- 
- @keyframes newPlayerDealPop {
-   0% {
- ... (650 more removed lines; see GitHub link above)
+ .MobPreview {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/292.css` (Changed code · before: `L670-L684` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3923759b561a4eec763dc71d26e6cde4f518996c43a12accceba1785f9b6c6aR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3923759b561a4eec763dc71d26e6cde4f518996c43a12accceba1785f9b6c6a) · [After (L5-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/292.css#L5-L8) · [Before (L670-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/292.css#L670-L684)

```diff
- .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt img {
-   max-height: 100%;
-   max-width: 100%;
-   object-fit: contain
- }
- 
- .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt .NewPlayerDealTag {
-   --boxBackground: #ffb914;
-   color: #171d33;
-   font-size: 1rem;
-   font-weight: 900;
-   left: -.6rem;
-   letter-spacing: .02em;
-   line-height: 1.15;
-   padding: .1rem .55rem;
+ .MobPreview .MobPreviewCanvas {
+   height: 100%;
+   inset: 0;
+   outline: none;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/295.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/295.css` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830f)

#### 1. `bundles/preprod.bloxd.io/chunks/css/295.css` (Changed code · before: `L1-L74` → after: `L1-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830fR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830f) · [After (L1-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/295.css#L1-L11) · [Before (L1-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/295.css#L1-L74)

```diff
- @media(orientation:portrait) {
-   .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft:has(~.GameAchievementsPanel) .GameInformationTopLeftBody:after {
-     min-height: 0
-   }
- }
- 
- .GameAchievementsPanel {
-   align-self: stretch;
-   flex: 0 1 24rem;
-   margin: 1rem 1rem 3rem 0;
-   min-width: 15rem;
-   position: relative;
-   z-index: 3
- }
- 
- @media(orientation:portrait) {
- ... (58 more removed lines; see GitHub link above)
+ .ProfileCardAchievements {
+   align-items: center;
+   background-color: rgba(57, 73, 128, .4);
+   display: flex;
+   gap: .5rem;
+   margin: .4rem .9rem 0;
+   min-width: 0;
+   padding: .3rem .5rem
+ }
+ 
+ .ProfileCardAchievements .ProfileCardAchievementsLevel {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/295.css` (Changed code · before: `L78` → after: `L15-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830fR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830f) · [After (L15-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/295.css#L15-L30) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/295.css#L78)

```diff
-   font-size: 1.2rem;
+   font-size: .85rem;
+   gap: .3rem
+ }
+ 
+ .ProfileCardAchievements .AchievementShowcaseBanner {
+   margin-left: auto
+ }
+ 
+ .UnlockedAchievementIcon {
+   display: inline-flex
+ }
+ 
+ .AchievementShowcaseBanner {
+   background: linear-gradient(#463bd9, #6d2895);
+   clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - .9rem), 0 100%);
+   display: flex;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/295.css` (Changed code · before: `L80-L96` → after: `L32-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830fR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830f) · [After (L32-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/295.css#L32-L37) · [Before (L80-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/295.css#L80-L96)

```diff
-   margin: 0
- }
- 
- .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelHeader .GameAchievementsPanelTitle .svg-inline--fa {
-   color: #ffb914
- }
- 
- .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelHeader .AchievementProgress {
-   flex: 1 1 auto
- }
- 
- .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelHeader .GameAchievementsPanelCount {
-   color: #d2d2d2;
-   font-size: .9rem
- }
- 
- ... (1 more removed lines; see GitHub link above)
+   justify-content: space-around;
+   padding: .8rem .8rem 1.6rem
+ }
+ 
+ .AchievementShowcaseBanner .AchievementShowcaseSlot {
+   align-items: center;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/295.css` (Changed code · before: `L99-L205` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830fR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830f) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/295.css#L40-L41) · [Before (L99-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/295.css#L99-L205)

```diff
-   gap: .35rem
- }
- 
- .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelList .AchievementRow {
-   gap: .6rem;
-   padding: .45rem .6rem
- }
- 
- .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelList .AchievementRow .AchievementRowIcon {
-   font-size: 1.1rem
- }
- 
- .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelList .AchievementRow .AchievementRowBody {
-   gap: .15rem;
-   overflow-wrap: break-word
- }
- ... (91 more removed lines; see GitHub link above)
+   font-size: 1.4rem;
+   gap: .35rem;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/295.css` (Changed code · before: `L207-L277` → after: `L43-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830fR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830f) · [After (L43-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/295.css#L43-L49) · [Before (L207-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/295.css#L207-L277)

```diff
-   overflow-wrap: anywhere
- }
- 
- .AchievementRow .AchievementRowBody .AchievementRowHeading {
-   align-items: center;
-   display: flex;
-   gap: .8rem
- }
- 
- .AchievementRow .AchievementRowBody .AchievementRowHeading .AchievementRowTitle {
-   flex: 1 1 auto;
-   font-size: 1.2rem;
-   font-weight: 800;
-   min-width: 0
- }
- 
- ... (55 more removed lines; see GitHub link above)
+   width: 6.5rem
+ }
+ 
+ .AchievementShowcaseBanner .AchievementShowcaseSlot .AchievementShowcaseSlotTitle {
+   -webkit-line-clamp: 2;
+   -webkit-box-orient: vertical;
+   display: -webkit-box;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/295.css` (Changed code · before: `L280-L287` → after: `L52-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830fR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830f) · [After (L52-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/295.css#L52-L120) · [Before (L280-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/295.css#L280-L287)

```diff
-   padding: 0 .4rem
- }
- 
- @media(max-height:500px) {
-   .AchievementRow {
-     gap: .7rem;
-     padding: .5rem .7rem
-   }
+   max-width: 100%;
+   overflow-x: hidden;
+   overflow-y: hidden;
+   text-align: center;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   white-space: normal
+ }
+ 
+ .AchievementShowcaseBanner .AchievementShowcaseSlot.Pickable {
+   background: none;
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   cursor: pointer;
+   font: inherit;
+ ... (53 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/296.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/296.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-106472dd86f9caaab344e59c6042f42eb52b17016abccf1592b89fe800b637ce)

#### 1. `bundles/preprod.bloxd.io/chunks/css/296.css` (Changed code · before: `L1-L67` → after: `L1-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-106472dd86f9caaab344e59c6042f42eb52b17016abccf1592b89fe800b637ceR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-106472dd86f9caaab344e59c6042f42eb52b17016abccf1592b89fe800b637ce) · [After (L1-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/296.css#L1-L181) · [Before (L1-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/296.css#L1-L67)

```diff
- .NotificationToast.AchievementNotificationToast {
-   border-left-color: var(--achievement-colour);
-   border-left-width: .25rem
- }
- 
- .NotificationToast.AchievementNotificationToast .NotificationToastIcon .AchievementNotificationToastIcon {
-   font-size: max(1.1rem, 11px)
- }
- 
- .NotificationToast.AchievementNotificationToast .NotificationToastStatus .AchievementDifficultyPips,
- .NotificationToast.AchievementNotificationToast .NotificationToastStatus .AchievementUnverifiedBadge {
-   margin-right: .4rem;
-   vertical-align: .1em
- }
- 
- .NotificationToast.AchievementNotificationToast .NotificationToastStatus .AchievementUnverifiedBadge {
- ... (51 more removed lines; see GitHub link above)
+ @media(orientation:portrait) {
+   .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft:has(~.GameAchievementsPanel) .GameInformationTopLeftBody:after {
+     min-height: 0
+   }
+ }
+ 
+ .GameAchievementsPanel {
+   align-self: stretch;
+   flex: 0 1 24rem;
+   margin: 1rem 1rem 3rem 0;
+   min-width: 15rem;
+   position: relative;
+   z-index: 3
+ }
+ 
+ @media(orientation:portrait) {
+ ... (165 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/328.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/328.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-499080bd919873df8ce32811dbbecc1daf16357c68d9e0f48a198e4599229885)

#### 1. `bundles/preprod.bloxd.io/chunks/css/328.css` (Changed code · before: `L133-L136` → after: `L135-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-499080bd919873df8ce32811dbbecc1daf16357c68d9e0f48a198e4599229885R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-499080bd919873df8ce32811dbbecc1daf16357c68d9e0f48a198e4599229885) · [After (L135-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/328.css#L135-L148) · [Before (L133-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/328.css#L133-L136)

```diff
-   padding: 0 1rem
- }
- 
- .SleepingOverlay .SleepingOverlayBody,
+   gap: 1.5rem;
+   justify-content: center;
+   min-width: auto;
+   padding: 0 1rem;
+   width: 100%
+ }
+ 
+ .SleepingOverlay .SleepingOverlayBody .SleepingOverlayChoosePerk {
+   color: #fff;
+   font-size: 1.5rem;
+   font-weight: 800;
+   text-align: center
+ }
+ 
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/350.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/350.css` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364)

#### 1. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L1` → after: `L1-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L1-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/350.css#L1-L137) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/350.css#L1)

```diff
- .AchievementCabinetView {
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
+ ... (121 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L5` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L141-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/350.css#L141-L142) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/350.css#L5)

```diff
-   gap: .8rem;
+   gap: 1rem;
+   max-width: max(72rem, 1000px);
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L35-L37` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/350.css#L145) · [Before (L35-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/350.css#L35-L37)

```diff
-   padding-bottom: calc(var(--achievementsMenuEnd, 0px) + var(--notchBottom));
-   padding-right: .4rem;
-   scroll-padding-bottom: var(--notchBottom);
+   padding: 1.5rem 2rem 0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L39-L42` → after: `L147-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L147-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/350.css#L147-L151) · [Before (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/350.css#L39-L42)

```diff
-   scrollbar-width: thin
- }
- 
- .AchievementCabinetView .AchievementCabinetShelves::-webkit-scrollbar {
+   scrollbar-width: thin;
+   width: 100%
+ }
+ 
+ .AchievementsMenu .AchievementsMenuInner::-webkit-scrollbar {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L47` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/350.css#L156) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/350.css#L47)

```diff
- .AchievementCabinetView .AchievementCabinetShelves::-webkit-scrollbar-track {
+ .AchievementsMenu .AchievementsMenuInner::-webkit-scrollbar-track {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L51` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/350.css#L160) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/350.css#L51)

```diff
- .AchievementCabinetView .AchievementCabinetShelves::-webkit-scrollbar-thumb {
+ .AchievementsMenu .AchievementsMenuInner::-webkit-scrollbar-thumb {
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L56-L122` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/350.css#L165) · [Before (L56-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/350.css#L56-L122)

```diff
- .AchievementCabinetView .AchievementCabinetSheetSpace {
-   display: none
- }
- 
- .AchievementCabinetView .AchievementCabinetShowcase {
-   align-items: center;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.4rem;
-   gap: .6rem
- }
- 
- .AchievementCabinetView .AchievementCabinetShowcase .AchievementCabinetShowcaseSlot {
-   -webkit-touch-callout: none;
-   align-items: center;
-   background: none;
- ... (51 more removed lines; see GitHub link above)
+ .AchievementsMenu .AchievementsMenuInner .AchievementsMenuHeader {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L126-L392` → after: `L169-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L169-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/350.css#L169-L178) · [Before (L126-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/350.css#L126-L392)

```diff
-   font-size: max(1.1rem, 13px);
-   font-weight: 800;
-   gap: .3rem .5rem;
-   padding-right: .6rem
- }
- 
- .AchievementCabinetView .AchievementCabinetShelf .AchievementCabinetShelfLabel .AchievementCabinetShelfCount {
-   color: #d2d2d2;
-   font-size: .85em;
-   margin-left: auto
- }
- 
- .AchievementCabinetView .AchievementCabinetShelf .AchievementCabinetShelfLabel .AchievementCabinetShelfCount.Mastered {
-   color: #1dd06d
- }
- 
- ... (251 more removed lines; see GitHub link above)
+   gap: .6rem 1rem
+ }
+ 
+ .AchievementsMenu .AchievementsMenuInner .AchievementsMenuHeader:empty {
+   display: none
+ }
+ 
+ .AchievementsMenu .AchievementsMenuInner .AchievementsMenuHeader .AchievementsMenuClaimAll {
+   font-size: max(1rem, 12px);
+   overflow: visible
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L396` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/350.css#L182) · [Before (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/350.css#L396)

```diff
-   .AchievementCabinetDetail .AchievementCabinetDetailCountsIn:before {
+   .AchievementsMenu .AchievementsMenuInner .AchievementsMenuHeader .AchievementsMenuClaimAll:before {
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L403` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/350.css#L189) · [Before (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/350.css#L403)

```diff
- .AchievementCabinetDetail .AchievementCabinetDetailCountsIn {
+ .AchievementsMenu .AchievementsMenuInner .AchievementsMenuHeader .AchievementsMenuNotice {
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L405-L422` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/350.css#L191) · [Before (L405-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/350.css#L405-L422)

```diff
-   cursor: help;
-   font-size: .9em;
-   margin-left: .35rem;
-   position: relative
- }
- 
- .AchievementCabinetDetail .AchievementCabinetDetailCountsIn:focus-visible,
- .AchievementCabinetDetail .AchievementCabinetDetailCountsIn:hover {
-   color: #f6f6f6
- }
- 
- .AchievementCabinetDetail .AchievementProgress {
-   align-self: stretch
- }
- 
- .AchievementCabinetDetail .AchievementCabinetDetailDate,
- ... (2 more removed lines; see GitHub link above)
+   flex: 1 1 12rem;
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L574-L1506` → after: `L196-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L196-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/350.css#L196-L209) · [Before (L574-L1506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/350.css#L574-L1506)

```diff
-   .AchievementCabinetDetail {
-     --cabinetDetailPadding: 0.7rem;
-     flex-basis: max(17rem, 220px);
-     gap: .5rem
-   }
- 
-   .AchievementCabinetDetail .AchievementCabinetDetailHead .AchievementCabinetDetailIcon {
-     font-size: max(1.4rem, 18px)
-   }
- 
-   .AchievementCabinetDetail .AchievementCabinetDetailHead .AchievementCabinetDetailTitle {
-     font-size: max(1.3rem, 15px)
-   }
- 
-   .AchievementCabinetDetail .AchievementCabinetDetailHead .AchievementCabinetDetailSub {
-     font-size: max(.9rem, 11px)
- ... (917 more removed lines; see GitHub link above)
+   .AchievementsMenu .AchievementsMenuInner {
+     --achievementsMenuEnd: 0.6rem;
+     gap: .6rem;
+     padding: .8rem 1.2rem 0
+   }
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .AchievementsMenu .AchievementsMenuInner {
+     --achievementsMenuEnd: 0.6rem;
+     gap: .8rem;
+     padding: .9rem .75rem 0
+   }
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/351.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/351.css` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71)

#### 1. `bundles/preprod.bloxd.io/chunks/css/351.css` (Changed code · before: `L1-L8` → after: `L1-L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71) · [After (L1-L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/351.css#L1-L4) · [Before (L1-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/351.css#L1-L8)

```diff
- @keyframes rainbowShimmer {
-   0% {
-     transform: translateX(0)
-   }
- 
-   to {
-     transform: translateX(88.88889%)
-   }
+ .BloxdInformation {
+   display: flex;
+   flex-direction: column;
+   gap: 2rem
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/351.css` (Changed code · before: `L11-L104` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/351.css#L7) · [Before (L11-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/351.css#L11-L104)

```diff
- @keyframes rainbowShimmerPosition {
-   to {
-     background-position: -200% 0
-   }
- }
- 
- @keyframes fadeIn {
-   0% {
-     opacity: 0
-   }
- 
-   to {
-     opacity: 1
-   }
- }
- 
- ... (78 more removed lines; see GitHub link above)
+ .BloxdInformation .BloxdInformationSectionList {
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/351.css` (Changed code · before: `L106-L147` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/351.css#L9-L10) · [Before (L106-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/351.css#L106-L147)

```diff
-   flex-shrink: 0;
-   font-size: .8rem;
-   font-weight: 800;
-   height: 1.15rem;
-   justify-content: center;
-   line-height: 1;
-   min-width: 1.15rem;
-   padding: 0 .2rem;
-   text-shadow: -1px -1px 0 #2e3a66, -1px 0 0 #2e3a66, -1px 1px 0 #2e3a66, 0 -1px 0 #2e3a66, 0 0 0 #2e3a66, 0 1px 0 #2e3a66, 1px -1px 0 #2e3a66, 1px 0 0 #2e3a66, 1px 1px 0 #2e3a66
- }
- 
- .AchievementsTabCount .svg-inline--fa,
- .AchievementsTabCount.svg-inline--fa {
-   paint-order: stroke fill
- }
- 
- ... (26 more removed lines; see GitHub link above)
+   flex-wrap: wrap;
+   gap: .5rem;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/351.css` (Changed code · before: `L151-L153` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71) · [After (L14-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/351.css#L14-L21) · [Before (L151-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/351.css#L151-L153)

```diff
- .AchievementsMenu .AchievementsMenuInner::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ .BloxdInformation .BloxdInformationContentWrapper {
+   text-align: justify;
+   text-justify: inter-word;
+   user-select: text;
+   -moz-user-select: text;
+   -webkit-user-select: text;
+   -ms-user-select: text;
+   white-space: pre-line
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/351.css` (Changed code · before: `L156-L157` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71) · [After (L24-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/351.css#L24-L28) · [Before (L156-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/351.css#L156-L157)

```diff
- .AchievementsMenu .AchievementsMenuInner::-webkit-scrollbar-track {
-   background-color: #1d2540
+ .BloxdInformation .BloxdInformationText {
+   border-top: 1px solid #a4a4a4;
+   color: #adadad;
+   font-size: 1rem;
+   padding-top: 1rem
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/351.css` (Changed code · before: `L160-L162` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71) · [After (L31-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/351.css#L31-L33) · [Before (L160-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/351.css#L160-L162)

```diff
- .AchievementsMenu .AchievementsMenuInner::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
+ .BloxdInformation .BloxdInformationHeader {
+   font-size: 3rem;
+   padding-bottom: 1rem
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/351.css` (Changed code · before: `L165-L169` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6f57d4e649db126a59d028ddfe0dfed7fc715934688f398e364ea7b6e37c5a71) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/351.css#L36-L37) · [Before (L165-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/351.css#L165-L169)

```diff
- .AchievementsMenu .AchievementsMenuInner .AchievementsMenuHeader {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .6rem 1rem
+ .BloxdInformation .PrivacyPolicyLink {
+   color: #82b3f5
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/clientGame-buildAFactory2-buildAFactory2Client.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/clientGame-buildAFactory2-buildAFactory2Client.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-df38f59527938f5932ad9aa64a8624c47ec40c2caeb25ba00dd88bb97a419121)

#### 1. `bundles/preprod.bloxd.io/chunks/css/clientGame-buildAFactory2-buildAFactory2Client.css` (Changed code · before: `L6918` → after: `L6918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-df38f59527938f5932ad9aa64a8624c47ec40c2caeb25ba00dd88bb97a419121R6918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-df38f59527938f5932ad9aa64a8624c47ec40c2caeb25ba00dd88bb97a419121) · [After (L6918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/clientGame-buildAFactory2-buildAFactory2Client.css#L6918) · [Before (L6918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/clientGame-buildAFactory2-buildAFactory2Client.css#L6918)

```diff
-   align-items: safe center;
+   align-items: flex-start;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03)

#### 1. `bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css` (Changed code · before: `L2267-L2268` → after: `L2271-L2276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03R2271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03) · [After (L2271-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css#L2271-L2276) · [Before (L2267-L2268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css#L2267-L2268)

```diff
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour);
-   max-width: min(34rem, 46vw)
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour)
+ }
+ 
+ body.SecretSantaMode:not(.SecretSantaHudShown) .InGameUi .RightInfoDivContainer .RightInfoDiv[data-scrolls] {
+   outline: 1px solid #101010;
+   outline-offset: -1px
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/100.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/100.js` (173 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L4)

```diff
-   10140: (ii, ui, Ui) => {
+   10385: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6)

```diff
-       e: () => ei
+       d: () => aZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L529) · [Before (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L529)

```diff
-   9997: (ii, ui, Ui) => {
+   10260: (ZZ, fZ, QZ) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L532-L534` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L534) · [Before (L532-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L532-L534)

```diff
-       i: () => Ai,
-       l: () => bi,
-       p: () => Ji
+       h: () => RZ
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L536-L543` → after: `L536-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L536-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L536-L543) · [Before (L536-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L536-L543)

```diff
-     var ei = Ui(171),
-       Ri = Ui(10042),
-       Wi = Ui(10086),
-       mi = Ui(10003),
-       li = Ui(10127),
-       Gi = Ui(10024),
-       Ii = Ui(451),
-       vi = Ui(10140);
+     var aZ = QZ(167),
+       sZ = QZ(10310),
+       GZ = QZ(10337),
+       pZ = QZ(10264),
+       yZ = QZ(10375),
+       rZ = QZ(10285),
+       NZ = QZ(467),
+       gZ = QZ(10385);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L555` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L555) · [Before (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L555)

```diff
-         [`${ii}|meta|charging2`]: {
+         [`${ZZ}|meta|charging2`]: {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L557) · [Before (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L557)

```diff
-           textureInfo: `${ui.textureName}_charging_2`
+           textureInfo: `${fZ.textureName}_charging_2`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L559) · [Before (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L559)

```diff
-         [`${ii}|meta|charging3`]: {
+         [`${ZZ}|meta|charging3`]: {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L561) · [Before (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L561)

```diff
-           textureInfo: `${ui.textureName}_charging_3`
+           textureInfo: `${fZ.textureName}_charging_3`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L563) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L563)

```diff
-         [`${ii}|meta|charging4`]: {
+         [`${ZZ}|meta|charging4`]: {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L565) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L565)

```diff
-           textureInfo: `${ui.textureName}_charging_4`
+           textureInfo: `${fZ.textureName}_charging_4`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L576-L577` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L576-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L576-L577) · [Before (L576-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L576-L577)

```diff
-           heldItemGlb: `${ui}_${Pi}`,
-           textureInfo: `${ui}_${Pi}`
+           heldItemGlb: `${fZ}_${CZ}`,
+           textureInfo: `${fZ}_${CZ}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L580) · [Before (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L580)

```diff
-       for (const Ri of Di) ei[`${ii}|meta|${Ri}`] = {
+       for (const sZ of KZ) aZ[`${ZZ}|meta|${sZ}`] = {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L582-L583` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L582-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L582-L583) · [Before (L582-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L582-L583)

```diff
-         heldItemGlb: `${ui}_${Ri}`,
-         textureInfo: `${ui}_${Ri}`
+         heldItemGlb: `${fZ}_${sZ}`,
+         textureInfo: `${fZ}_${sZ}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L588` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L588) · [Before (L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L588)

```diff
-       Sheep: Ii.p.Sheep,
+       Sheep: NZ.m.Sheep,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L604` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L604) · [Before (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L604)

```diff
-         ...vi.e[ii]
+         ...gZ.d[ZZ]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L608) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L608)

```diff
-         [`${ii}|RequiresAmmo`]: {
+         [`${ZZ}|RequiresAmmo`]: {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L611) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L611)

```diff
-           heldItemGlb: null !== (Ui = ei.heldItemGlb) && void 0 !== Ui ? Ui : ii
+           heldItemGlb: null !== (QZ = aZ.heldItemGlb) && void 0 !== QZ ? QZ : ZZ
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L615-L616` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L615-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L615-L616) · [Before (L615-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L615-L616)

```diff
-     var zi = Ui(442),
-       Yi = Ui(179);
+     var zZ = QZ(461),
+       hZ = QZ(169);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L620) · [Before (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L620)

```diff
-       return "" === ui ? ii : `${ii} ${ui}`
+       return "" === fZ ? ZZ : `${ZZ} ${fZ}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L624) · [Before (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L624)

```diff
-       const Wi = ii.replace((0, ei.Cd)(ui.material), (0, ei.Cd)(Ui));
+       const GZ = ZZ.replace((0, aZ.xd)(fZ.material), (0, aZ.xd)(QZ));
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L626-L628` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L626-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L626-L628) · [Before (L626-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L626-L628)

```diff
-       const mi = (0, ei.Cd)(ui.kind);
-       if (!Wi.includes(mi)) throw new Error(`Cannot name assets for "${si(Ui,Ri)}": "${Wi}" has no "${mi}" to replace`);
-       return Wi.replace(mi, (0, ei.Cd)(Ri))
+       const pZ = (0, aZ.xd)(fZ.kind);
+       if (!GZ.includes(pZ)) throw new Error(`Cannot name assets for "${nZ(QZ,sZ)}": "${GZ}" has no "${pZ}" to replace`);
+       return GZ.replace(pZ, (0, aZ.xd)(sZ))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L632-L633` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L632-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L632-L633) · [Before (L632-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L632-L633)

```diff
-       materials: Yi.r,
-       kinds: Yi.o.map((ii => ii.trimStart())),
+       materials: hZ.m,
+       kinds: hZ.k.map((ZZ => ZZ.trimStart())),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L649` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L649) · [Before (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L649)

```diff
-         translationKey: `item:${(0,ei.Bd)(ii)}`
+         translationKey: `item:${(0,aZ.td)(ZZ)}`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L654) · [Before (L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L654)

```diff
-         materials: Yi.h,
+         materials: hZ.f,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L680) · [Before (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L680)

```diff
-         materials: Yi.u,
+         materials: hZ.p,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L686) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L686)

```diff
-             kind: null !== (ui = ri[ii]) && void 0 !== ui ? ui : ii
+             kind: null !== (fZ = SZ[ZZ]) && void 0 !== fZ ? fZ : ZZ
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L697-L699` → after: `L697-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L697-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L697-L699) · [Before (L697-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L697-L699)

```diff
-     var ji = Ui(10146),
-       ni = Ui(10152),
-       Vi = Ui(10168);
+     var eZ = QZ(10389),
+       MZ = QZ(10391),
+       XZ = QZ(10402);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1228` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L1228) · [Before (L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L1228)

```diff
-           ZH: [15, 15, 15],
+           UH: [15, 15, 15],
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1247` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L1247) · [Before (L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L1247)

```diff
-           ZH: [15, 14, 11],
+           UH: [15, 14, 11],
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2635-L2637` → after: `L2635-L2637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2635-L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L2635-L2637) · [Before (L2635-L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L2635-L2637)

```diff
-           const Ri = `Partially Full ${ii}`,
-             Wi = `Half Full ${ii}`,
-             mi = `Nearly Full ${ii}`,
+           const sZ = `Partially Full ${ZZ}`,
+             GZ = `Half Full ${ZZ}`,
+             pZ = `Nearly Full ${ZZ}`,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2644` → after: `L2644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L2644) · [Before (L2644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L2644)

```diff
-               rootMetaDesc: `${Ri}|meta|charging1`
+               rootMetaDesc: `${sZ}|meta|charging1`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2650` → after: `L2650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L2650) · [Before (L2650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L2650)

```diff
-               rootMetaDesc: `${Wi}|meta|charging1`
+               rootMetaDesc: `${GZ}|meta|charging1`
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2656` → after: `L2656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L2656) · [Before (L2656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L2656)

```diff
-               rootMetaDesc: `${mi}|meta|charging1`
+               rootMetaDesc: `${pZ}|meta|charging1`
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2662` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L2662) · [Before (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L2662)

```diff
-               rootMetaDesc: `${li}|meta|charging1`
+               rootMetaDesc: `${yZ}|meta|charging1`
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2717` → after: `L2717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L2717) · [Before (L2717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L2717)

```diff
-           ZH: [4, 11, 11],
+           UH: [4, 11, 11],
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2792` → after: `L2792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L2792) · [Before (L2792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L2792)

```diff
-           ZH: [12, 7, 2]
+           UH: [12, 7, 2]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2949` → after: `L2949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L2949) · [Before (L2949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L2949)

```diff
-         ...(0, Gi.J)((ii => `${ii} Kart`), {
+         ...(0, rZ.R)((ZZ => `${ZZ} Kart`), {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2951` → after: `L2951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L2951) · [Before (L2951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L2951)

```diff
-             translationKey: `item:${(0,ei.Bd)(ii)}Kart`
+             translationKey: `item:${(0,aZ.td)(ZZ)}Kart`
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2953-L2954` → after: `L2953-L2954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2953-L2954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L2953-L2954) · [Before (L2953-L2954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L2953-L2954)

```diff
-           textureInfo: ii => `${(0,ei.Cd)(ii)}_kart`,
-           heldItemGlb: ii => `${ii} Kart Item`,
+           textureInfo: ZZ => `${(0,aZ.xd)(ZZ)}_kart`,
+           heldItemGlb: ZZ => `${ZZ} Kart Item`,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2960-L2962` → after: `L2960-L2962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2960-L2962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L2960-L2962) · [Before (L2960-L2962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L2960-L2962)

```diff
-         ...(0, Gi.J)((ii => `INTERNAL_MESH_${ii} Kart`), {
-           textureInfo: ii => `${(0,ei.Cd)(ii)}_kart`,
-           heldItemGlb: ii => `${ii} Kart`,
+         ...(0, rZ.R)((ZZ => `INTERNAL_MESH_${ZZ} Kart`), {
+           textureInfo: ZZ => `${(0,aZ.xd)(ZZ)}_kart`,
+           heldItemGlb: ZZ => `${ZZ} Kart`,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3671` → after: `L3671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3671) · [Before (L3671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3671)

```diff
-             [`${ii}|meta|dir2`]: {
+             [`${ZZ}|meta|dir2`]: {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3674` → after: `L3674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3674) · [Before (L3674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3674)

```diff
-               textureInfo: `${ui.textureName}_dir_2`
+               textureInfo: `${fZ.textureName}_dir_2`
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3676` → after: `L3676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3676) · [Before (L3676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3676)

```diff
-             [`${ii}|meta|dir3`]: {
+             [`${ZZ}|meta|dir3`]: {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3679` → after: `L3679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3679) · [Before (L3679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3679)

```diff
-               textureInfo: `${ui.textureName}_dir_3`
+               textureInfo: `${fZ.textureName}_dir_3`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3681` → after: `L3681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3681) · [Before (L3681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3681)

```diff
-             [`${ii}|meta|dir4`]: {
+             [`${ZZ}|meta|dir4`]: {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3684` → after: `L3684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3684) · [Before (L3684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3684)

```diff
-               textureInfo: `${ui.textureName}_dir_4`
+               textureInfo: `${fZ.textureName}_dir_4`
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3686` → after: `L3686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3686) · [Before (L3686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3686)

```diff
-             [`${ii}|meta|dir5`]: {
+             [`${ZZ}|meta|dir5`]: {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3689` → after: `L3689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3689) · [Before (L3689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3689)

```diff
-               textureInfo: `${ui.textureName}_dir_5`
+               textureInfo: `${fZ.textureName}_dir_5`
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3691` → after: `L3691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3691) · [Before (L3691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3691)

```diff
-             [`${ii}|meta|dir6`]: {
+             [`${ZZ}|meta|dir6`]: {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3694` → after: `L3694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3694) · [Before (L3694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3694)

```diff
-               textureInfo: `${ui.textureName}_dir_6`
+               textureInfo: `${fZ.textureName}_dir_6`
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3696` → after: `L3696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3696) · [Before (L3696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3696)

```diff
-             [`${ii}|meta|dir7`]: {
+             [`${ZZ}|meta|dir7`]: {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3699` → after: `L3699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3699) · [Before (L3699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3699)

```diff
-               textureInfo: `${ui.textureName}_dir_7`
+               textureInfo: `${fZ.textureName}_dir_7`
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3701` → after: `L3701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3701) · [Before (L3701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3701)

```diff
-             [`${ii}|meta|dir8`]: {
+             [`${ZZ}|meta|dir8`]: {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3704` → after: `L3704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3704) · [Before (L3704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3704)

```diff
-               textureInfo: `${ui.textureName}_dir_8`
+               textureInfo: `${fZ.textureName}_dir_8`
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3706` → after: `L3706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3706) · [Before (L3706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3706)

```diff
-             [`${ii}|meta|dir9`]: {
+             [`${ZZ}|meta|dir9`]: {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3709` → after: `L3709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3709) · [Before (L3709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3709)

```diff
-               textureInfo: `${ui.textureName}_dir_9`
+               textureInfo: `${fZ.textureName}_dir_9`
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3711` → after: `L3711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3711) · [Before (L3711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3711)

```diff
-             [`${ii}|meta|dir10`]: {
+             [`${ZZ}|meta|dir10`]: {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3714` → after: `L3714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3714) · [Before (L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3714)

```diff
-               textureInfo: `${ui.textureName}_dir_10`
+               textureInfo: `${fZ.textureName}_dir_10`
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3716` → after: `L3716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3716) · [Before (L3716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3716)

```diff
-             [`${ii}|meta|dir11`]: {
+             [`${ZZ}|meta|dir11`]: {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3719` → after: `L3719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3719) · [Before (L3719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3719)

```diff
-               textureInfo: `${ui.textureName}_dir_11`
+               textureInfo: `${fZ.textureName}_dir_11`
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3721` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3721) · [Before (L3721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3721)

```diff
-             [`${ii}|meta|dir12`]: {
+             [`${ZZ}|meta|dir12`]: {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3724` → after: `L3724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L3724) · [Before (L3724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L3724)

```diff
-               textureInfo: `${ui.textureName}_dir_12`
+               textureInfo: `${fZ.textureName}_dir_12`
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6134` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6134) · [Before (L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6134)

```diff
-         ...(0, Gi.J)((ii => `${ii} Balloon`), {
+         ...(0, rZ.R)((ZZ => `${ZZ} Balloon`), {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6136` → after: `L6136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6136) · [Before (L6136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6136)

```diff
-             translationKey: `item:${(0,ei.Bd)(ii)}Balloon`
+             translationKey: `item:${(0,aZ.td)(ZZ)}Balloon`
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6138-L6139` → after: `L6138-L6139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6138-L6139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6138-L6139) · [Before (L6138-L6139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6138-L6139)

```diff
-           textureInfo: ii => `${(0,ei.Cd)(ii)}_balloon`,
-           heldItemGlb: ii => `${ii} Balloon Item`,
+           textureInfo: ZZ => `${(0,aZ.xd)(ZZ)}_balloon`,
+           heldItemGlb: ZZ => `${ZZ} Balloon Item`,
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6148-L6150` → after: `L6148-L6150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6148-L6150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6148-L6150) · [Before (L6148-L6150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6148-L6150)

```diff
-         ...(0, Gi.J)((ii => `INTERNAL_MESH_${ii} Balloon`), {
-           textureInfo: ii => `${(0,ei.Cd)(ii)}_balloon`,
-           heldItemGlb: ii => `${ii} Balloon`,
+         ...(0, rZ.R)((ZZ => `INTERNAL_MESH_${ZZ} Balloon`), {
+           textureInfo: ZZ => `${(0,aZ.xd)(ZZ)}_balloon`,
+           heldItemGlb: ZZ => `${ZZ} Balloon`,
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6156` → after: `L6156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6156) · [Before (L6156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6156)

```diff
-         ...(0, Gi.J)((ii => `${ii} Popup Tower`), {
+         ...(0, rZ.R)((ZZ => `${ZZ} Popup Tower`), {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6158` → after: `L6158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6158) · [Before (L6158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6158)

```diff
-             translationKey: `item:${(0,ei.Bd)(ii)}PopupTower`
+             translationKey: `item:${(0,aZ.td)(ZZ)}PopupTower`
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6160` → after: `L6160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6160) · [Before (L6160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6160)

```diff
-           textureInfo: ii => `${(0,ei.Cd)(ii)}_popup_tower`,
+           textureInfo: ZZ => `${(0,aZ.xd)(ZZ)}_popup_tower`,
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6169` → after: `L6169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6169) · [Before (L6169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6169)

```diff
-         ...(0, Gi.J)((ii => `${ii} Paintball Gun`), {
+         ...(0, rZ.R)((ZZ => `${ZZ} Paintball Gun`), {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6171` → after: `L6171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6171) · [Before (L6171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6171)

```diff
-             translationKey: `item:${(0,ei.Bd)(ii)}PaintballGun`
+             translationKey: `item:${(0,aZ.td)(ZZ)}PaintballGun`
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6173` → after: `L6173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6173) · [Before (L6173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6173)

```diff
-           textureInfo: ii => `${(0,ei.Cd)(ii)}_paintball_gun`,
+           textureInfo: ZZ => `${(0,aZ.xd)(ZZ)}_paintball_gun`,
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6186` → after: `L6186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6186) · [Before (L6186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6186)

```diff
-         ...(0, Gi.J)((ii => `${ii} Paintball`), {
+         ...(0, rZ.R)((ZZ => `${ZZ} Paintball`), {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6188` → after: `L6188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6188) · [Before (L6188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6188)

```diff
-             translationKey: `item:${(0,ei.Bd)(ii)}Paintball`
+             translationKey: `item:${(0,aZ.td)(ZZ)}Paintball`
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6190` → after: `L6190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6190) · [Before (L6190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6190)

```diff
-           textureInfo: ii => `${(0,ei.Cd)(ii)}_paintball`,
+           textureInfo: ZZ => `${(0,aZ.xd)(ZZ)}_paintball`,
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6199` → after: `L6199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6199) · [Before (L6199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6199)

```diff
-         ...(0, Gi.J)((ii => `${ii} Heavy Paintball Gun`), {
+         ...(0, rZ.R)((ZZ => `${ZZ} Heavy Paintball Gun`), {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6201` → after: `L6201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6201) · [Before (L6201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6201)

```diff
-             translationKey: `item:${(0,ei.Bd)(ii)}HeavyPaintballGun`
+             translationKey: `item:${(0,aZ.td)(ZZ)}HeavyPaintballGun`
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6203` → after: `L6203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6203) · [Before (L6203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6203)

```diff
-           textureInfo: ii => `${(0,ei.Cd)(ii)}_heavy_paintball_gun`,
+           textureInfo: ZZ => `${(0,aZ.xd)(ZZ)}_heavy_paintball_gun`,
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6216` → after: `L6216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6216) · [Before (L6216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6216)

```diff
-         ...(0, Gi.J)((ii => `${ii} Paintball Explosive Item`), {
+         ...(0, rZ.R)((ZZ => `${ZZ} Paintball Explosive Item`), {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6218` → after: `L6218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6218) · [Before (L6218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6218)

```diff
-             translationKey: `item:${(0,ei.Bd)(ii)}PaintballExplosive`
+             translationKey: `item:${(0,aZ.td)(ZZ)}PaintballExplosive`
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6220` → after: `L6220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6220) · [Before (L6220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6220)

```diff
-           textureInfo: ii => `explosive_paint_${(0,ei.Cd)(ii)}`,
+           textureInfo: ZZ => `explosive_paint_${(0,aZ.xd)(ZZ)}`,
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6229` → after: `L6229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6229) · [Before (L6229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6229)

```diff
-         ...(0, Gi.J)((ii => `${ii} Sticky Paintball Explosive Item`), {
+         ...(0, rZ.R)((ZZ => `${ZZ} Sticky Paintball Explosive Item`), {
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6231` → after: `L6231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6231) · [Before (L6231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6231)

```diff
-             translationKey: `item:${(0,ei.Bd)(ii)}StickyPaintballExplosive`
+             translationKey: `item:${(0,aZ.td)(ZZ)}StickyPaintballExplosive`
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6233` → after: `L6233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6233) · [Before (L6233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6233)

```diff
-           textureInfo: ii => `explosive_paint_sticky_${(0,ei.Cd)(ii)}`,
+           textureInfo: ZZ => `explosive_paint_sticky_${(0,aZ.xd)(ZZ)}`,
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6242` → after: `L6242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6242) · [Before (L6242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6242)

```diff
-         ...(0, Gi.J)((ii => `${ii} Seeking Paintball Explosive Item`), {
+         ...(0, rZ.R)((ZZ => `${ZZ} Seeking Paintball Explosive Item`), {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6244` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6244) · [Before (L6244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6244)

```diff
-             translationKey: `item:${(0,ei.Bd)(ii)}SeekingPaintballExplosive`
+             translationKey: `item:${(0,aZ.td)(ZZ)}SeekingPaintballExplosive`
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6246` → after: `L6246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6246) · [Before (L6246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6246)

```diff
-           textureInfo: ii => `explosive_paint_seeking_${(0,ei.Cd)(ii)}`,
+           textureInfo: ZZ => `explosive_paint_seeking_${(0,aZ.xd)(ZZ)}`,
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6255` → after: `L6255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6255) · [Before (L6255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6255)

```diff
-         ...(0, Gi.J)((ii => `${ii} Quick Paintball Explosive Item`), {
+         ...(0, rZ.R)((ZZ => `${ZZ} Quick Paintball Explosive Item`), {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6257` → after: `L6257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6257) · [Before (L6257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6257)

```diff
-             translationKey: `item:${(0,ei.Bd)(ii)}QuickPaintballExplosive`
+             translationKey: `item:${(0,aZ.td)(ZZ)}QuickPaintballExplosive`
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6259` → after: `L6259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6259) · [Before (L6259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6259)

```diff
-           textureInfo: ii => `explosive_paint_quick_${(0,ei.Cd)(ii)}`,
+           textureInfo: ZZ => `explosive_paint_quick_${(0,aZ.xd)(ZZ)}`,
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6270` → after: `L6270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6270) · [Before (L6270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6270)

```diff
-             ei = (0, Gi.J)(ii, ui);
+             aZ = (0, rZ.R)(ZZ, fZ);
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6273` → after: `L6273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6273) · [Before (L6273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6273)

```diff
-         }((ii => `${ii} Paint Bow`), {
+         }((ZZ => `${ZZ} Paint Bow`), {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6275` → after: `L6275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6275) · [Before (L6275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6275)

```diff
-             translationKey: `item:${(0,ei.Bd)(ii)}PaintBow`
+             translationKey: `item:${(0,aZ.td)(ZZ)}PaintBow`
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6277-L6278` → after: `L6277-L6278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6277-L6278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6277-L6278) · [Before (L6277-L6278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6277-L6278)

```diff
-           textureName: ii => `${(0,ei.Cd)(ii)}_paint_bow`,
-           rootMetaDesc: ii => `${ii} Paint Bow|meta|charging1`,
+           textureName: ZZ => `${(0,aZ.xd)(ZZ)}_paint_bow`,
+           rootMetaDesc: ZZ => `${ZZ} Paint Bow|meta|charging1`,
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6291-L6293` → after: `L6291-L6293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6291-L6293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6291-L6293) · [Before (L6291-L6293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6291-L6293)

```diff
-         ...Object.fromEntries(Ii.s.map((ii => {
-           const ui = (0, ei.Bd)(ii),
-             Ui = (0, ei.Cd)(ii);
+         ...Object.fromEntries(NZ.o.map((ZZ => {
+           const fZ = (0, aZ.td)(ZZ),
+             QZ = (0, aZ.xd)(ZZ);
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6296` → after: `L6296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6296) · [Before (L6296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6296)

```diff
-               translationKey: `item:${ui}SpawnOrb`
+               translationKey: `item:${fZ}SpawnOrb`
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6299` → after: `L6299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6299) · [Before (L6299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6299)

```diff
-             textureInfo: `${Ui}_spawn_orb`,
+             textureInfo: `${QZ}_spawn_orb`,
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6304` → after: `L6304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6304) · [Before (L6304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6304)

```diff
-               translationKey: `item:${ui}SpawnOrbDescription`,
+               translationKey: `item:${fZ}SpawnOrbDescription`,
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6324-L6326` → after: `L6324-L6326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6324-L6326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6324-L6326) · [Before (L6324-L6326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6324-L6326)

```diff
-         ...Object.fromEntries(Ii.l.flatMap((ii => {
-           const ui = (0, ei.Cd)(ii);
-           return Ii.p[ii].map((Ui => {
+         ...Object.fromEntries(NZ.i.flatMap((ZZ => {
+           const fZ = (0, aZ.xd)(ZZ);
+           return NZ.m[ZZ].map((QZ => {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6330` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6330) · [Before (L6330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6330)

```diff
-                 heldItemGlb: (0, ei.Bb)(ii, "default")
+                 heldItemGlb: (0, aZ.Db)(ZZ, "default")
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6332` → after: `L6332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6332) · [Before (L6332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6332)

```diff
-             return [(0, ei.Bb)(ii, Ui), {
+             return [(0, aZ.Db)(ZZ, QZ), {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6334` → after: `L6334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6334) · [Before (L6334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6334)

```diff
-               textureInfo: `caught_${ui}_${Wi?"default":Ui}`,
+               textureInfo: `caught_${fZ}_${GZ?"default":QZ}`,
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6512` → after: `L6512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6512) · [Before (L6512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6512)

```diff
-         ...(0, Gi.J)((ii => `${ii} Firecracker`), {
+         ...(0, rZ.R)((ZZ => `${ZZ} Firecracker`), {
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6514` → after: `L6514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6514) · [Before (L6514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6514)

```diff
-             translationKey: `item:${(0,ei.Bd)(ii)}Firecracker`
+             translationKey: `item:${(0,aZ.td)(ZZ)}Firecracker`
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6516` → after: `L6516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6516) · [Before (L6516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6516)

```diff
-           textureInfo: ii => `firecracker_${(0,ei.Cd)(ii)}`,
+           textureInfo: ZZ => `firecracker_${(0,aZ.xd)(ZZ)}`,
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6554` → after: `L6554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6554) · [Before (L6554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6554)

```diff
-         ...(0, Gi.J)((ii => `${ii} Firecracker Pebble`), {
+         ...(0, rZ.R)((ZZ => `${ZZ} Firecracker Pebble`), {
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6556` → after: `L6556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6556) · [Before (L6556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6556)

```diff
-             translationKey: `item:${(0,ei.Bd)(ii)}FirecrackerPebble`
+             translationKey: `item:${(0,aZ.td)(ZZ)}FirecrackerPebble`
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6558` → after: `L6558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L6558) · [Before (L6558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L6558)

```diff
-           textureInfo: ii => `firecracker_pebble_${(0,ei.Cd)(ii)}`,
+           textureInfo: ZZ => `firecracker_pebble_${(0,aZ.xd)(ZZ)}`,
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L9511` → after: `L9511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R9511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L9511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L9511) · [Before (L9511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L9511)

```diff
-           ZH: [12, 7, 2]
+           UH: [12, 7, 2]
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L9520` → after: `L9520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R9520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L9520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L9520) · [Before (L9520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L9520)

```diff
-           if (Ei[Ri]) throw new Error(`Item family "${wi.name}" would overwrite the existing item "${Ri}"`);
+           if (EZ[sZ]) throw new Error(`Item family "${mZ.name}" would overwrite the existing item "${sZ}"`);
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L9522` → after: `L9522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R9522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L9522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L9522) · [Before (L9522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L9522)

```diff
-               displayName: null !== (Ni = null === (yi = wi.displayName) || void 0 === yi ? void 0 : yi.call(wi, Ri)) && void 0 !== Ni ? Ni : Ri
+               displayName: null !== (iZ = null === (HZ = mZ.displayName) || void 0 === HZ ? void 0 : HZ.call(mZ, sZ)) && void 0 !== iZ ? iZ : sZ
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L9526-L9527` → after: `L9526-L9527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R9526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L9526-L9527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L9526-L9527) · [Before (L9526-L9527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L9526-L9527)

```diff
-             if (!wi.metadata) throw new Error(`Item family "${wi.name}" declares neither inheritsFrom nor metadata`);
-             const ii = (0, ei.Cd)(Ri);
+             if (!mZ.metadata) throw new Error(`Item family "${mZ.name}" declares neither inheritsFrom nor metadata`);
+             const ZZ = (0, aZ.xd)(sZ);
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L9537` → after: `L9537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R9537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L9537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L9537) · [Before (L9537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L9537)

```diff
-           if (!Ei[li]) throw new Error(`Item family "${wi.name}" inherits "${Ri}" from "${li}", which is not registered`);
+           if (!EZ[yZ]) throw new Error(`Item family "${mZ.name}" inherits "${sZ}" from "${yZ}", which is not registered`);
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L9539` → after: `L9539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R9539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L9539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L9539) · [Before (L9539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L9539)

```diff
-             const mi = Ei[`${li}${ei}`];
+             const pZ = EZ[`${yZ}${aZ}`];
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L9548` → after: `L9548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R9548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L9548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L9548) · [Before (L9548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L9548)

```diff
-             mi.rootMetaDesc && (Ii.rootMetaDesc = mi.rootMetaDesc.replace(li, Ri)), Ei[`${Ri}${ei}`] = Ii
+             pZ.rootMetaDesc && (NZ.rootMetaDesc = pZ.rootMetaDesc.replace(yZ, sZ)), EZ[`${sZ}${aZ}`] = NZ
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L9566` → after: `L9566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R9566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L9566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L9566) · [Before (L9566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L9566)

```diff
-         translationKey: `item:${Bi}`
+         translationKey: `item:${lZ}`
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L9569` → after: `L9569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R9569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L9569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L9569) · [Before (L9569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L9569)

```diff
-         translationKey: `item:${Bi}Description`
+         translationKey: `item:${lZ}Description`
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L9572` → after: `L9572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R9572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L9572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L9572) · [Before (L9572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L9572)

```diff
-       textureInfo: (0, ei.Cd)(wi),
+       textureInfo: (0, aZ.xd)(mZ),
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L9582` → after: `L9582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R9582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L9582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L9582) · [Before (L9582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L9582)

```diff
-         translationKey: `item:${Bi}`
+         translationKey: `item:${lZ}`
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L9585` → after: `L9585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R9585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L9585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/100.js#L9585) · [Before (L9585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/100.js#L9585)

```diff
-         translationKey: `item:${Bi}Description`
+         translationKey: `item:${lZ}Description`
```
